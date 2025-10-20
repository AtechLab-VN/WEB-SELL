import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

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

// Contact API
export const contactAPI = {
  // Get contact information
  getContactInfo: () => {
    return api.get('/contact');
  },

  // Update contact information (Admin only)
  updateContactInfo: (contactData) => {
    return api.put('/contact', contactData);
  },

  // Create initial contact info (Admin only)
  createInitialContact: () => {
    return api.post('/contact/init');
  },

  // Submit contact form
  submitContactForm: (formData) => {
    return api.post('/contact/submit', formData);
  },
};

export default contactAPI;
