import React from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { contactAPI } from '../services/contactAPI';
import { useState, useEffect } from 'react';

const Header = () => {
  const navigate = useNavigate();
  const { getTotalItems } = useCart();
  const [searchTerm, setSearchTerm] = useState('');
  const [socialMedia, setSocialMedia] = useState({
    facebook: 'https://facebook.com/anong',
    instagram: 'https://instagram.com/anong',
    youtube: 'https://youtube.com/@anong',
    tiktok: 'https://tiktok.com/@anong',
    zalo: 'https://zalo.me/anong'
  });

  useEffect(() => {
    const fetchSocialMedia = async () => {
      try {
        const response = await contactAPI.getContactInfo();
        if (response.success && response.data.socialMedia) {
          setSocialMedia(response.data.socialMedia);
        }
      } catch (error) {
        console.error('Error fetching social media:', error);
        // Use default values if API fails
      }
    };

    fetchSocialMedia();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      // Navigate to homepage with search term
      navigate(`/?search=${encodeURIComponent(searchTerm.trim())}`);
    }
  };

  const handleNavClick = (e, target) => {
    e.preventDefault();
    const scrollTargets = ['about', 'contact', 'products', 'home'];
    if (scrollTargets.includes(target)) {
      const tryScroll = () => {
        const elId = target === 'home' ? 'top' : target;
        const el = document.getElementById(elId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          return true;
        }
        return false;
      };

      if (!tryScroll()) {
        // Navigate to homepage and scroll after mount
        navigate('/', { state: { scrollTo: target } });
      }
      return;
    }

    // Fallback: navigate as route
    navigate(`/${target}`);
  };

  return (
    <>
      {/* Top Banner */}
      <div className="top-banner">
        ⚡ KHUYẾN MÃI ĐẶC BIỆT: Giảm tới 50% cho đơn hàng đầu tiên! 🎉
      </div>

      {/* Main Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            {/* Logo */}
            <Link to="/" className="logo">
              <span className="logo-icon">🔧</span>
              <span className="logo-text">Anong</span>
            </Link>

            {/* Search Bar */}
            <div className="search-bar">
              <form onSubmit={handleSearch}>
                <input 
                  type="text" 
                  placeholder="Tìm kiếm Arduino, cảm biến, module..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <button type="submit">
                  <i className="fas fa-search"></i>
                </button>
              </form>
            </div>

            {/* Header Actions */}
            <div className="header-actions">
              <Link to="/cart" className="cart-icon">
                <i className="fas fa-shopping-cart"></i>
                <span className="cart-text">Giỏ hàng</span>
                {getTotalItems() > 0 && (
                  <span className="cart-badge">{getTotalItems()}</span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Menu */}
      <nav className="main-nav">
        <div className="container">
              <ul className="nav-links">
                <li>
                  <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
                    Trang chủ
                  </NavLink>
                </li>
                <li>
                  <a href="#products" className="nav-link" onClick={(e) => handleNavClick(e, 'products')}>Sản phẩm</a>
                </li>
                <li>
                  <a href="#about" className="nav-link" onClick={(e) => handleNavClick(e, 'about')}>Giới thiệu</a>
                </li>
                <li>
                  <a href="#contact" className="nav-link" onClick={(e) => handleNavClick(e, 'contact')}>Liên hệ</a>
                </li>
              </ul>
        </div>
      </nav>
    </>
  );
};

export default Header;
