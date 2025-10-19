import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
// Removed duplicate Navigation/Footer usage; Header/Footer are rendered in App.js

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

  // Handle scroll requests from Header after navigation
  useEffect(() => {
    if (location.state?.scrollTo) {
      const target = location.state.scrollTo;
      const elId = target === 'home' ? 'top' : target;
      const el = document.getElementById(elId);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 50);
      }
    }
  }, [location.state]);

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
      <div id="top"></div>
      {/* Hero */}
      <section className="hero">
        <div className="container hero-content">
          <h1>LINH KIỆN ĐIỆN TỬ CHO MỌI DỰ ÁN</h1>
          <p>Arduino, cảm biến, module, linh kiện... chất lượng cao, giá tốt, giao nhanh.</p>
          <div className="hero-cta">
            <a href="#products" className="cta-button cta-primary" onClick={(e) => { e.preventDefault(); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); }}>Mua ngay</a>
            <a href="#about" className="cta-button cta-secondary" onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}>Tìm hiểu thêm</a>
          </div>
        </div>
      </section>

      {/* Categories & Filter */}
      <section id="products" className="section container">
        <div className="section-header">
          <h2 className="section-title">Sản phẩm nổi bật</h2>
          <Link to="/products" className="view-all">
            Xem tất cả <i className="fas fa-arrow-right"></i>
          </Link>
        </div>

        <div className="categories-grid mb-3">
          {['Tất cả', ...categories.filter((c) => c !== 'Tất cả')].map((cat) => (
            <button
              key={cat}
              className={`category-card ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
            >
              <div className="category-icon">{cat === 'Arduino' ? '🛠️' : cat === 'Cảm biến' ? '🎛️' : '🔌'}</div>
              <h3>{cat}</h3>
              <p>Lựa chọn {cat.toLowerCase()}</p>
              <span className="category-count">{cat === 'Tất cả' ? products.length : products.filter((p) => p.category === cat).length} sản phẩm</span>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="card p-2 mb-3" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <i className="fas fa-search" style={{ color: '#94a3b8' }}></i>
          <input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Tìm sản phẩm, danh mục, từ khóa..."
            style={{ flex: 1, border: 'none', outline: 'none', fontSize: '1rem' }}
          />
          {searchTerm && (
            <button className="btn btn-secondary" onClick={() => setSearchTerm('')}>Xóa</button>
          )}
        </div>

        {/* Products Grid */}
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <Link key={product._id || product.id} to={`/product/${product._id || product.id}`} className="product-card">
              {product.discount && <span className="discount-badge">-{product.discount}%</span>}
              <div className="product-image">
                {product.image ? (
                  <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span>🧩</span>
                )}
              </div>
              <div className="product-info">
                <div className="product-name">{product.name}</div>
                <div className="product-price">
                  {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                  {product.oldPrice && (
                    <span className="old-price">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.oldPrice)}</span>
                  )}
                </div>
                <button className="buy-button" onClick={(e) => { e.preventDefault(); addToCart(product); }}>
                  <i className="fas fa-cart-plus"></i> Thêm vào giỏ
                </button>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="about-section">
        <div className="container about-content">
          <div className="about-text">
            <h3>Vì sao chọn Anong?</h3>
            <p>
              Chúng tôi cung cấp linh kiện điện tử chất lượng với dịch vụ tư vấn kỹ thuật nhiệt tình,
              giao nhanh và chính sách hậu mãi tốt.
            </p>
            <div className="about-features">
              <div className="about-feature"><i className="fas fa-check-circle"></i><span>Hàng chính hãng</span></div>
              <div className="about-feature"><i className="fas fa-shipping-fast"></i><span>Giao nhanh 24h</span></div>
              <div className="about-feature"><i className="fas fa-exchange-alt"></i><span>Đổi trả dễ dàng</span></div>
              <div className="about-feature"><i className="fas fa-headset"></i><span>Hỗ trợ kỹ thuật</span></div>
            </div>
          </div>
          <div className="about-image"><div className="about-icon">🔧</div></div>
        </div>
      </section>

      {/* Contact anchor (content in Footer) */}
      <div id="contact"></div>
    </div>
  );
};

export default HomePage;
