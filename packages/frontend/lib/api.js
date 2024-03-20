// API configuration
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

// Helper function for API calls with error handling
const fetchAPI = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      credentials: 'include', // Important for session cookies
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Products API
export const productsAPI = {
  getAll: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/api/products${queryString ? `?${queryString}` : ''}`);
  },

  getById: (id) => fetchAPI(`/api/products/${id}`),

  getByCategory: (category) => fetchAPI(`/api/products/category/${category}`),

  search: (searchTerm) => fetchAPI(`/api/products?search=${encodeURIComponent(searchTerm)}`),
};

// Cart API
export const cartAPI = {
  get: () => fetchAPI('/api/cart'),

  add: (productId, quantity = 1) =>
    fetchAPI('/api/cart/add', {
      method: 'POST',
      body: JSON.stringify({ productId, quantity }),
    }),

  update: (itemId, quantity) =>
    fetchAPI('/api/cart/update', {
      method: 'PUT',
      body: JSON.stringify({ itemId, quantity }),
    }),

  remove: (itemId) =>
    fetchAPI('/api/cart/remove', {
      method: 'DELETE',
      body: JSON.stringify({ itemId }),
    }),

  clear: () =>
    fetchAPI('/api/cart/clear', {
      method: 'DELETE',
    }),

  applyCoupon: (code) =>
    fetchAPI('/api/cart/coupon', {
      method: 'POST',
      body: JSON.stringify({ code }),
    }),

  removeCoupon: () =>
    fetchAPI('/api/cart/coupon', {
      method: 'DELETE',
    }),
};

// Orders API
export const ordersAPI = {
  checkout: (customerData) =>
    fetchAPI('/api/orders/checkout', {
      method: 'POST',
      body: JSON.stringify(customerData),
    }),

  getByOrderNumber: (orderNumber) => fetchAPI(`/api/orders/${orderNumber}`),

  getHistory: () => fetchAPI('/api/orders/session/history'),
};

export default {
  products: productsAPI,
  cart: cartAPI,
  orders: ordersAPI,
};
