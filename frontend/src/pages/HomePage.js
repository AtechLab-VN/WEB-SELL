import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const HomePage = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleAddToCart = (product) => {
    addToCart(product);
    // Show success toast
    if (window.showToast) {
      window.showToast({
        message: `Đã thêm "${product.name}" vào giỏ hàng!`,
        type: 'success',
        duration: 3000
      });
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Khám phá thế giới Arduino & IoT</h1>
            <p>Tìm kiếm các linh kiện điện tử chất lượng cao, module cảm biến và bo mạch Arduino chính hãng với giá tốt nhất</p>
            <div className="hero-cta">
              <button className="cta-button cta-primary" onClick={() => navigate('/products')}>
                <i className="fas fa-shopping-bag"></i> Mua sắm ngay
              </button>
              <button className="cta-button cta-secondary" onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}>
                <i className="fas fa-info-circle"></i> Tìm hiểu thêm
              </button>
            </div>
          </div>
          <div className="hero-image">
            <div className="hero-icon">🔧</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <div className="features">
            <div className="feature-card">
              <div className="feature-icon">🚚</div>
              <h3 className="feature-title">Giao hàng nhanh</h3>
              <p className="feature-desc">Giao hàng trong 24h tại TP.HCM, 2-3 ngày toàn quốc</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3 className="feature-title">Bảo hành chính hãng</h3>
              <p className="feature-desc">Bảo hành 12 tháng, đổi trả trong 7 ngày</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3 className="feature-title">Giá tốt nhất</h3>
              <p className="feature-desc">Cam kết giá tốt nhất thị trường với chất lượng cao</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎓</div>
              <h3 className="feature-title">Hỗ trợ kỹ thuật</h3>
              <p className="feature-desc">Đội ngũ kỹ thuật chuyên nghiệp hỗ trợ 24/7</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Promotion Section */}
      <section className="brand-promotion-section">
        <div className="container">
          <div className="brand-content">
            <div className="brand-text">
              <h2 className="section-title">Tại sao chọn Anong Store?</h2>
              <p className="brand-subtitle">
                Chúng tôi là đối tác tin cậy của hàng nghìn kỹ sư, sinh viên và nhà phát triển IoT tại Việt Nam
              </p>
              
              <div className="brand-stats">
                <div className="stat-item">
                  <div className="stat-number">10,000+</div>
                  <div className="stat-label">Khách hàng tin tưởng</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">50,000+</div>
                  <div className="stat-label">Sản phẩm đã bán</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">5+</div>
                  <div className="stat-label">Năm kinh nghiệm</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">99%</div>
                  <div className="stat-label">Khách hàng hài lòng</div>
                </div>
              </div>
            </div>
            
            <div className="brand-image">
              <div className="brand-visual">
                <div className="floating-card card-1">
                  <i className="fas fa-microchip"></i>
                  <span>Arduino</span>
                </div>
                <div className="floating-card card-2">
                  <i className="fas fa-wifi"></i>
                  <span>IoT</span>
                </div>
                <div className="floating-card card-3">
                  <i className="fas fa-thermometer-half"></i>
                  <span>Sensors</span>
                </div>
                <div className="floating-card card-4">
                  <i className="fas fa-tv"></i>
                  <span>Displays</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-section">
        <div className="container">
          <h2 className="section-title">Tại sao nên chọn chúng tôi?</h2>
          <div className="reasons-grid">
            <div className="reason-card">
              <div className="reason-icon">
                <i className="fas fa-award"></i>
              </div>
              <h3>Chất lượng đảm bảo</h3>
              <p>Tất cả sản phẩm đều được kiểm tra kỹ lưỡng và có chứng nhận chất lượng quốc tế</p>
            </div>
            
            <div className="reason-card">
              <div className="reason-icon">
                <i className="fas fa-shipping-fast"></i>
              </div>
              <h3>Giao hàng nhanh chóng</h3>
              <p>Giao hàng trong 24h tại TP.HCM, 2-3 ngày toàn quốc với dịch vụ chuyên nghiệp</p>
            </div>
            
            <div className="reason-card">
              <div className="reason-icon">
                <i className="fas fa-headset"></i>
              </div>
              <h3>Hỗ trợ kỹ thuật 24/7</h3>
              <p>Đội ngũ kỹ thuật chuyên nghiệp sẵn sàng hỗ trợ bạn mọi lúc, mọi nơi</p>
            </div>
            
            <div className="reason-card">
              <div className="reason-icon">
                <i className="fas fa-shield-alt"></i>
              </div>
              <h3>Bảo hành dài hạn</h3>
              <p>Bảo hành 12 tháng cho tất cả sản phẩm, đổi trả miễn phí trong 7 ngày</p>
            </div>
            
            <div className="reason-card">
              <div className="reason-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <h3>Tài liệu hướng dẫn</h3>
              <p>Thư viện tài liệu phong phú, video hướng dẫn chi tiết cho từng sản phẩm</p>
            </div>
            
            <div className="reason-card">
              <div className="reason-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3>Cộng đồng lớn</h3>
              <p>Tham gia cộng đồng 50,000+ thành viên chia sẻ kinh nghiệm và dự án</p>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="success-stories-section">
        <div className="container">
          <h2 className="section-title">Câu chuyện thành công</h2>
          <div className="stories-grid">
            <div className="story-card">
              <div className="story-content">
                <div className="story-quote">
                  <i className="fas fa-quote-left"></i>
                </div>
                <p>"Anong Store đã giúp tôi hoàn thành dự án IoT đầu tiên. Sản phẩm chất lượng cao và hỗ trợ kỹ thuật tuyệt vời!"</p>
                <div className="story-author">
                  <div className="author-avatar">L</div>
                  <div className="author-info">
                    <div className="author-name">Lê Minh Tuấn</div>
                    <div className="author-title">Kỹ sư IoT, FPT Software</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="story-card">
              <div className="story-content">
                <div className="story-quote">
                  <i className="fas fa-quote-left"></i>
                </div>
                <p>"Từ sinh viên đến startup, Anong Store luôn là đối tác tin cậy của chúng tôi trong mọi dự án."</p>
                <div className="story-author">
                  <div className="author-avatar">N</div>
                  <div className="author-info">
                    <div className="author-name">Nguyễn Thị Hoa</div>
                    <div className="author-title">CEO, TechStart Vietnam</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="story-card">
              <div className="story-content">
                <div className="story-quote">
                  <i className="fas fa-quote-left"></i>
                </div>
                <p>"Dịch vụ khách hàng xuất sắc và sản phẩm đa dạng. Tôi đã mua hàng ở đây hơn 3 năm và rất hài lòng!"</p>
                <div className="story-author">
                  <div className="author-avatar">T</div>
                  <div className="author-info">
                    <div className="author-name">Trần Văn Đức</div>
                    <div className="author-title">Giảng viên Đại học Bách Khoa</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h3>Về Anong Store</h3>
              <p>
                Chúng tôi là nhà cung cấp hàng đầu các sản phẩm Arduino, module IoT và linh kiện điện tử tại Việt Nam. 
                Với hơn 5 năm kinh nghiệm, chúng tôi cam kết mang đến cho khách hàng những sản phẩm chất lượng cao 
                với giá cả cạnh tranh nhất.
              </p>
              <div className="about-features">
                <div className="about-feature">
                  <i className="fas fa-check-circle"></i>
                  <span>Sản phẩm chính hãng 100%</span>
                </div>
                <div className="about-feature">
                  <i className="fas fa-check-circle"></i>
                  <span>Giao hàng toàn quốc</span>
                </div>
                <div className="about-feature">
                  <i className="fas fa-check-circle"></i>
                  <span>Hỗ trợ kỹ thuật 24/7</span>
                </div>
                <div className="about-feature">
                  <i className="fas fa-check-circle"></i>
                  <span>Bảo hành dài hạn</span>
                </div>
              </div>
            </div>
            <div className="about-image">
              <div className="about-icon">🏪</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;