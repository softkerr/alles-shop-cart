const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const { body, param, validationResult } = require('express-validator');

// Validation middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Get or create cart for session
const getOrCreateCart = async (sessionId) => {
  let cart = await Cart.findOne({ sessionId }).populate('items.product');
  
  if (!cart) {
    cart = new Cart({ sessionId, items: [] });
    await cart.save();
  }
  
  return cart;
};

// Get cart
router.get('/', async (req, res) => {
  try {
    const sessionId = req.sessionID;
    const cart = await getOrCreateCart(sessionId);
    
    res.json({
      items: cart.items,
      subtotal: cart.subtotal,
      discount: cart.discount,
      total: cart.total,
      itemCount: cart.itemCount,
      appliedCoupon: cart.appliedCoupon,
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// Add item to cart
router.post('/add', [
  body('productId').isMongoId(),
  body('quantity').optional().isInt({ min: 1 }),
  validate,
], async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const sessionId = req.sessionID;
    
    // Check if product exists and is in stock
    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({ error: 'Product not found' });
    }
    
    if (product.stock < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }
    
    // Get or create cart
    const cart = await getOrCreateCart(sessionId);
    
    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.product._id.toString() === productId
    );
    
    if (existingItemIndex > -1) {
      // Update quantity
      const newQuantity = cart.items[existingItemIndex].quantity + quantity;
      
      if (product.stock < newQuantity) {
        return res.status(400).json({ error: 'Insufficient stock' });
      }
      
      cart.items[existingItemIndex].quantity = newQuantity;
    } else {
      // Add new item
      cart.items.push({
        product: productId,
        quantity,
        price: product.finalPrice,
      });
    }
    
    await cart.save();
    await cart.populate('items.product');
    
    res.json({
      items: cart.items,
      subtotal: cart.subtotal,
      discount: cart.discount,
      total: cart.total,
      itemCount: cart.itemCount,
      message: 'Item added to cart',
    });
  } catch (error) {
    console.error('Add to cart error:', error);
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
});

// Update item quantity
router.put('/update', [
  body('itemId').isMongoId(),
  body('quantity').isInt({ min: 1 }),
  validate,
], async (req, res) => {
  try {
    const { itemId, quantity } = req.body;
    const sessionId = req.sessionID;
    
    const cart = await Cart.findOne({ sessionId }).populate('items.product');
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    const item = cart.items.id(itemId);
    
    if (!item) {
      return res.status(404).json({ error: 'Item not found in cart' });
    }
    
    // Check stock
    if (item.product.stock < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }
    
    item.quantity = quantity;
    
    await cart.save();
    
    res.json({
      items: cart.items,
      subtotal: cart.subtotal,
      discount: cart.discount,
      total: cart.total,
      itemCount: cart.itemCount,
      message: 'Cart updated',
    });
  } catch (error) {
    console.error('Update cart error:', error);
    res.status(500).json({ error: 'Failed to update cart item' });
  }
});

// Remove item from cart
router.delete('/remove', [
  body('itemId').isMongoId(),
  validate,
], async (req, res) => {
  try {
    const { itemId } = req.body;
    const sessionId = req.sessionID;
    
    const cart = await Cart.findOne({ sessionId });
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    cart.items.pull(itemId);
    await cart.save();
    await cart.populate('items.product');
    
    res.json({
      items: cart.items,
      subtotal: cart.subtotal,
      discount: cart.discount,
      total: cart.total,
      itemCount: cart.itemCount,
      message: 'Item removed from cart',
    });
  } catch (error) {
    console.error('Remove from cart error:', error);
    res.status(500).json({ error: 'Failed to remove item from cart' });
  }
});

// Clear cart
router.delete('/clear', async (req, res) => {
  try {
    const sessionId = req.sessionID;
    
    const cart = await Cart.findOne({ sessionId });
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    cart.items = [];
    cart.appliedCoupon = undefined;
    await cart.save();
    
    res.json({
      items: [],
      subtotal: 0,
      discount: 0,
      total: 0,
      itemCount: 0,
      message: 'Cart cleared',
    });
  } catch (error) {
    console.error('Clear cart error:', error);
    res.status(500).json({ error: 'Failed to clear cart' });
  }
});

// Apply coupon code
router.post('/coupon', [
  body('code').trim().notEmpty(),
  validate,
], async (req, res) => {
  try {
    const { code } = req.body;
    const sessionId = req.sessionID;
    
    // Simple coupon validation (in production, use a Coupon model)
    const validCoupons = {
      'ALLESGUT10': 10,
      'ALLESGUT20': 20,
      'WELCOME15': 15,
    };
    
    if (!validCoupons[code.toUpperCase()]) {
      return res.status(400).json({ error: 'Invalid coupon code' });
    }
    
    const cart = await Cart.findOne({ sessionId }).populate('items.product');
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }
    
    cart.appliedCoupon = {
      code: code.toUpperCase(),
      discountPercentage: validCoupons[code.toUpperCase()],
    };
    
    await cart.save();
    
    res.json({
      items: cart.items,
      subtotal: cart.subtotal,
      discount: cart.discount,
      total: cart.total,
      itemCount: cart.itemCount,
      appliedCoupon: cart.appliedCoupon,
      message: `Coupon ${code.toUpperCase()} applied successfully`,
    });
  } catch (error) {
    console.error('Apply coupon error:', error);
    res.status(500).json({ error: 'Failed to apply coupon' });
  }
});

// Remove coupon
router.delete('/coupon', async (req, res) => {
  try {
    const sessionId = req.sessionID;
    
    const cart = await Cart.findOne({ sessionId }).populate('items.product');
    
    if (!cart) {
      return res.status(404).json({ error: 'Cart not found' });
    }
    
    cart.appliedCoupon = undefined;
    await cart.save();
    
    res.json({
      items: cart.items,
      subtotal: cart.subtotal,
      discount: cart.discount,
      total: cart.total,
      itemCount: cart.itemCount,
      message: 'Coupon removed',
    });
  } catch (error) {
    console.error('Remove coupon error:', error);
    res.status(500).json({ error: 'Failed to remove coupon' });
  }
});

module.exports = router;
