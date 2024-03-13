const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { body, param, query, validationResult } = require('express-validator');

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Calculate shipping cost (simple logic - can be enhanced)
const calculateShipping = (subtotal) => {
  if (subtotal >= 50) return 0; // Free shipping over €50
  return 4.99;
};

// Calculate tax (19% VAT for Germany)
const calculateTax = (subtotal) => {
  return subtotal * 0.19;
};

// Create order (checkout)
router.post('/checkout', [
  body('customer.firstName').trim().notEmpty(),
  body('customer.lastName').trim().notEmpty(),
  body('customer.email').isEmail().normalizeEmail(),
  body('customer.phone').optional().trim(),
  body('customer.address.street').trim().notEmpty(),
  body('customer.address.city').trim().notEmpty(),
  body('customer.address.postalCode').trim().notEmpty(),
  body('notes').optional().trim(),
  validate,
], async (req, res) => {
  try {
    const sessionId = req.sessionID;
    const { customer, notes } = req.body;
    
    // Get cart
    const cart = await Cart.findOne({ sessionId }).populate('items.product');
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }
    
    // Check stock availability for all items
    for (const item of cart.items) {
      if (item.product.stock < item.quantity) {
        return res.status(400).json({ 
          error: `Insufficient stock for ${item.product.name}` 
        });
      }
    }
    
    // Calculate pricing
    const subtotal = cart.subtotal;
    const discount = cart.discount;
    const shipping = calculateShipping(subtotal - discount);
    const tax = calculateTax(subtotal - discount);
    const total = subtotal - discount + shipping + tax;
    
    // Create order
    const order = new Order({
      sessionId,
      items: cart.items.map(item => ({
        product: item.product._id,
        productName: item.product.name,
        quantity: item.quantity,
        price: item.price,
      })),
      customer,
      pricing: {
        subtotal,
        discount,
        shipping,
        tax,
        total,
      },
      appliedCoupon: cart.appliedCoupon,
      notes,
    });
    
    await order.save();
    
    // Update product stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(
        item.product._id,
        { $inc: { stock: -item.quantity } }
      );
    }
    
    // Clear cart
    cart.items = [];
    cart.appliedCoupon = undefined;
    await cart.save();
    
    res.status(201).json({
      message: 'Order placed successfully',
      order: {
        orderNumber: order.orderNumber,
        total: order.pricing.total,
        status: order.status,
      },
    });
  } catch (error) {
    console.error('Checkout error:', error);
    res.status(500).json({ error: 'Failed to process order' });
  }
});

// Get order by order number
router.get('/:orderNumber', [
  param('orderNumber').trim().notEmpty(),
  validate,
], async (req, res) => {
  try {
    const order = await Order.findOne({ 
      orderNumber: req.params.orderNumber 
    }).populate('items.product');
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

// Get orders by session (order history for guest users)
router.get('/session/history', async (req, res) => {
  try {
    const sessionId = req.sessionID;
    
    const orders = await Order.find({ sessionId })
      .sort('-createdAt')
      .select('-__v');
    
    res.json(orders);
  } catch (error) {
    console.error('Error fetching order history:', error);
    res.status(500).json({ error: 'Failed to fetch order history' });
  }
});

// Update order status (admin endpoint - add auth in production)
router.patch('/:orderNumber/status', [
  param('orderNumber').trim().notEmpty(),
  body('status').isIn(['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
  validate,
], async (req, res) => {
  try {
    const { status } = req.body;
    
    const order = await Order.findOneAndUpdate(
      { orderNumber: req.params.orderNumber },
      { status },
      { new: true }
    );
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json({
      message: 'Order status updated',
      order,
    });
  } catch (error) {
    console.error('Error updating order status:', error);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

// Get all orders (admin endpoint - add auth and pagination in production)
router.get('/', [
  query('status').optional().isString(),
  query('page').optional().isInt({ min: 1 }),
  query('limit').optional().isInt({ min: 1, max: 100 }),
  validate,
], async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    
    const query = {};
    if (status) {
      query.status = status;
    }
    
    const skip = (parseInt(page) - 1) * parseInt(limit);
    const orders = await Order.find(query)
      .sort('-createdAt')
      .skip(skip)
      .limit(parseInt(limit))
      .select('-__v');
    
    const total = await Order.countDocuments(query);
    
    res.json({
      orders,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

module.exports = router;
