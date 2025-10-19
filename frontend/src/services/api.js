import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api/firebase';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const message = error.response?.data?.message || 'Có lỗi xảy ra';
    return Promise.reject(new Error(message));
  }
);

// Product API
export const productAPI = {
  // Get all products with filters
  getProducts: (params = {}) => {
    return api.get('/products', { params });
  },

  // Get product categories
  getCategories: () => {
    return api.get('/products/categories');
  },

  // Get single product
  getProduct: (id) => {
    return api.get(`/products/${id}`);
  },

  // Create product (Admin only)
  createProduct: (productData) => {
    return api.post('/products', productData);
  },

  // Update product (Admin only)
  updateProduct: (id, productData) => {
    return api.put(`/products/${id}`, productData);
  },

  // Delete product (Admin only)
  deleteProduct: (id) => {
    return api.delete(`/products/${id}`);
  },
};

// Order API
export const orderAPI = {
  // Get all orders (Admin only)
  getOrders: (params = {}) => {
    return api.get('/orders', { params });
  },

  // Get single order
  getOrder: (id) => {
    return api.get(`/orders/${id}`);
  },

  // Create new order
  createOrder: (orderData) => {
    return api.post('/orders', orderData);
  },

  // Update order status (Admin only)
  updateOrderStatus: (id, status) => {
    return api.put(`/orders/${id}/status`, { status });
  },

  // Get order statistics (Admin only)
  getOrderStats: () => {
    return api.get('/orders/stats/overview');
  },
};

// Health check
export const healthCheck = () => {
  return api.get('/health');
};

export default api;
