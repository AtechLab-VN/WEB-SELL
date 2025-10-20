import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { contactAPI } from '../services/contactAPI';
import { useState, useEffect } from 'react';
import './Header.css';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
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
    if (target === 'about' || target === 'contact') {
      // Smooth scroll to section
      const element = document.getElementById(target);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Navigate to other pages
      navigate(`/${target}`);
    }
  };

  return (
    <>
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
            <div className="header-search">
              <form onSubmit={handleSearch} className="search-form">
                <div className="search-input-group">
                  <input 
                    type="text" 
                    placeholder="Tìm kiếm Arduino, cảm biến, module..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                  />
                  <button type="submit" className="search-btn">
                    <i className="fas fa-search"></i>
                  </button>
                </div>
              </form>
            </div>

                {/* Header Social */}
                <div className="header-social">
                  {socialMedia.facebook && (
                    <a href={socialMedia.facebook} className="social-link facebook" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                      <i className="fab fa-facebook"></i>
                    </a>
                  )}
                  {socialMedia.zalo && (
                    <a href={socialMedia.zalo} className="social-link zalo" target="_blank" rel="noopener noreferrer" aria-label="Zalo">
                      <i className="fas fa-comment-dots"></i>
                    </a>
                  )}
                  {socialMedia.tiktok && (
                    <a href={socialMedia.tiktok} className="social-link tiktok" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                      <i className="fab fa-tiktok"></i>
                    </a>
                  )}
                  {socialMedia.youtube && (
                    <a href={socialMedia.youtube} className="social-link youtube" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                      <i className="fab fa-youtube"></i>
                    </a>
                  )}
                  {socialMedia.instagram && (
                    <a href={socialMedia.instagram} className="social-link instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                      <i className="fab fa-instagram"></i>
                    </a>
                  )}
                </div>

                {/* Header Actions */}
            <div className="header-actions">
              <Link to="/cart" className="cart-icon">
                <span className="cart-icon-wrap">
                  <i className="fas fa-shopping-cart"></i>
                  {getTotalItems() > 0 && (
                    <span className="cart-badge">{getTotalItems()}</span>
                  )}
                </span>
                <span className="cart-text">Giỏ hàng</span>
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
                  <Link 
                    to="/" 
                    className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                  >
                    Trang chủ
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/products" 
                    className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}
                  >
                    Sản phẩm
                  </Link>
                </li>
                <li>
                  <Link 
                    to="/contact" 
                    className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}
                  >
                    Liên hệ
                  </Link>
                </li>
              </ul>
        </div>
      </nav>
    </>
  );
};

export default Header;
