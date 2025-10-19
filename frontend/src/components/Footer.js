import React, { useState, useEffect } from 'react';
import { contactAPI } from '../services/contactAPI';

const Footer = () => {
  const [contactInfo, setContactInfo] = useState({
    companyName: 'Anong',
    email: 'contact@anong.com',
    phone: '1900-xxxx',
    address: {
      city: 'TP. Hồ Chí Minh',
      country: 'Việt Nam'
    },
    businessHours: {
      weekdays: '8:00 - 22:00'
    },
    description: 'Cung cấp linh kiện điện tử, Arduino, cảm biến và module chất lượng cao với giá tốt nhất.'
  });

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const response = await contactAPI.getContactInfo();
        if (response.success) {
          setContactInfo(response.data);
        }
      } catch (error) {
        console.error('Error fetching contact info:', error);
        // Use default values if API fails
      }
    };

    fetchContactInfo();
  }, []);

  return (
    <footer className="footer">
      <div className="container">
            <div className="footer-content">
              <div className="footer-section">
                <h3>{contactInfo.companyName}</h3>
                <p style={{ color: '#cbd5e1', marginBottom: '1rem' }}>
                  {contactInfo.description}
                </p>
              </div>
          
          <div className="footer-section">
            <h3>Danh mục sản phẩm</h3>
            <ul>
              <li><a href="#arduino">Arduino & Development Boards</a></li>
              <li><a href="#sensor">Cảm biến & Sensors</a></li>
              <li><a href="#module">Module & Shields</a></li>
              <li><a href="#components">Linh kiện điện tử</a></li>
              <li><a href="#tools">Dụng cụ & Phụ kiện</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h3>Hỗ trợ khách hàng</h3>
            <ul>
              <li><a href="#shipping">Chính sách giao hàng</a></li>
              <li><a href="#return">Chính sách đổi trả</a></li>
              <li><a href="#warranty">Bảo hành</a></li>
              <li><a href="#support">Hỗ trợ kỹ thuật</a></li>
              <li><a href="#faq">Câu hỏi thường gặp</a></li>
            </ul>
          </div>
          
              <div className="footer-section">
                <h3>Liên hệ</h3>
                <ul>
                  <li>📧 Email: {contactInfo.email}</li>
                  <li>📞 Hotline: {contactInfo.phone}</li>
                  <li>📍 Địa chỉ: {contactInfo.address?.city}, {contactInfo.address?.country}</li>
                  <li>🕒 Giờ làm việc: {contactInfo.businessHours?.weekdays}</li>
                </ul>
              </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 {contactInfo.companyName}. Tất cả quyền được bảo lưu.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
