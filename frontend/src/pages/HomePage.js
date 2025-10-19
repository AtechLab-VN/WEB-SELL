import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

const HomePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [searchTerm, setSearchTerm] = useState('');
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState(['Tất cả']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();

  // Get search term from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchParam = urlParams.get('search');
    if (searchParam) {
      setSearchTerm(searchParam);
    }
  }, [location.search]);

  // Fetch products and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        console.log('Fetching data...');
        
        const [productsResponse, categoriesResponse] = await Promise.all([
          productAPI.getProducts({ category: selectedCategory === 'Tất cả' ? '' : selectedCategory }),
          productAPI.getCategories()
        ]);
        
        console.log('Products response:', productsResponse);
        console.log('Categories response:', categoriesResponse);
        
        setProducts(productsResponse.data);
        setFilteredProducts(productsResponse.data);
        setCategories(categoriesResponse.data);
        setError(null);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedCategory]);

  // Filter products based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [searchTerm, products]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', color: '#007bff', marginBottom: '1rem' }}>
          <i className="fas fa-spinner fa-spin"></i>
        </div>
        <h2>Đang tải sản phẩm...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', color: '#dc3545', marginBottom: '1rem' }}>
          <i className="fas fa-exclamation-triangle"></i>
        </div>
        <h2>Lỗi tải dữ liệu</h2>
        <p style={{ color: '#666', marginBottom: '2rem' }}>{error}</p>
        <button
          className="btn"
          onClick={() => window.location.reload()}
        >
          <i className="fas fa-refresh"></i> Thử lại
        </button>
      </div>
    );
  }

  return (
    <div className="home-page">
      <Navigation />
      <main>
        <h1>Trang chủ</h1>
        {/* Thêm nội dung trang chủ */}
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
