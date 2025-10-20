import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { orderAPI } from '../services/api';

const Checkout = () => {
  const { items, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    paymentMethod: 'cod',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Prepare order data
      const orderData = {
        customer: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city
        },
        items: items.map(item => ({
          productId: item._id,
          quantity: item.quantity
        })),
        paymentMethod: formData.paymentMethod,
        notes: formData.notes
      };

      // Create order via API
      const response = await orderAPI.createOrder(orderData);
      
      // Clear cart and redirect
      clearCart();
      alert(`Đặt hàng thành công! Mã đơn hàng: ${response.data.orderNumber}. Chúng tôi sẽ liên hệ với bạn sớm nhất.`);
      navigate('/products');
    } catch (error) {
      console.error('Error creating order:', error);
      alert(`Lỗi khi đặt hàng: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <h2>Giỏ hàng trống</h2>
        <p>Bạn cần có sản phẩm trong giỏ hàng để thanh toán</p>
        <button className="btn" onClick={() => navigate('/products')}>
          Quay về trang chủ
        </button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <i className="fas fa-credit-card"></i> Thanh toán
      </h1>

      <div className="grid grid-2" style={{ gap: '3rem' }}>
        {/* Checkout Form */}
        <div>
          <form onSubmit={handleSubmit} className="checkout-form">
            <h3 style={{ marginBottom: '1.5rem', color: '#333' }}>
              <i className="fas fa-user"></i> Thông tin giao hàng
            </h3>

            <div className="form-group">
              <label htmlFor="fullName">Họ và tên *</label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                required
                placeholder="Nhập họ và tên"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Nhập email"
              />
            </div>

            <div className="form-group">
              <label htmlFor="phone">Số điện thoại *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                placeholder="Nhập số điện thoại"
              />
            </div>

            <div className="form-group">
              <label htmlFor="address">Địa chỉ *</label>
              <textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                required
                rows="3"
                placeholder="Nhập địa chỉ chi tiết"
              />
            </div>

            <div className="form-group">
              <label htmlFor="city">Thành phố *</label>
              <select
                id="city"
                name="city"
                value={formData.city}
                onChange={handleInputChange}
                required
              >
                <option value="">Chọn thành phố</option>
                <option value="hanoi">Hà Nội</option>
                <option value="hcm">TP. Hồ Chí Minh</option>
                <option value="danang">Đà Nẵng</option>
                <option value="haiphong">Hải Phòng</option>
                <option value="cantho">Cần Thơ</option>
                <option value="other">Khác</option>
              </select>
            </div>

            <h3 style={{ marginBottom: '1.5rem', color: '#333', marginTop: '2rem' }}>
              <i className="fas fa-credit-card"></i> Phương thức thanh toán
            </h3>

            <div className="form-group">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={formData.paymentMethod === 'cod'}
                    onChange={handleInputChange}
                  />
                  <i className="fas fa-money-bill-wave"></i> Thanh toán khi nhận hàng (COD)
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="bank"
                    checked={formData.paymentMethod === 'bank'}
                    onChange={handleInputChange}
                  />
                  <i className="fas fa-university"></i> Chuyển khoản ngân hàng
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="momo"
                    checked={formData.paymentMethod === 'momo'}
                    onChange={handleInputChange}
                  />
                  <i className="fas fa-mobile-alt"></i> Ví MoMo
                </label>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="notes">Ghi chú</label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows="3"
                placeholder="Ghi chú thêm (không bắt buộc)"
              />
            </div>

            <button
              type="submit"
              className="btn btn-success"
              disabled={isSubmitting}
              style={{ width: '100%', fontSize: '1.1rem', padding: '1rem' }}
            >
              {isSubmitting ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Đang xử lý...
                </>
              ) : (
                <>
                  <i className="fas fa-check"></i> Xác nhận đặt hàng
                </>
              )}
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div>
          <div className="card" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
            <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
              <i className="fas fa-receipt"></i> Đơn hàng của bạn
            </h3>

            <div style={{ marginBottom: '1rem' }}>
              {items.map(item => (
                <div key={item._id} style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  padding: '0.5rem 0',
                  borderBottom: '1px solid #eee'
                }}>
                  <div>
                    <p style={{ margin: 0, fontWeight: '600' }}>{item.name}</p>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>
                      {formatPrice(item.price)} x {item.quantity}
                    </p>
                  </div>
                  <span style={{ fontWeight: 'bold' }}>
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <hr style={{ margin: '1rem 0' }} />

            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Tạm tính:</span>
                <span>{formatPrice(getTotalPrice())}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Phí vận chuyển:</span>
                <span style={{ color: '#28a745' }}>Miễn phí</span>
              </div>
              <hr style={{ margin: '1rem 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 'bold' }}>
                <span>Tổng cộng:</span>
                <span style={{ color: '#007bff' }}>{formatPrice(getTotalPrice())}</span>
              </div>
            </div>

            <div style={{ 
              padding: '1rem', 
              background: '#e7f3ff', 
              borderRadius: '5px',
              border: '1px solid #b3d9ff'
            }}>
              <h4 style={{ marginBottom: '0.5rem', color: '#0066cc' }}>
                <i className="fas fa-info-circle"></i> Thông tin giao hàng
              </h4>
              <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>
                • Giao hàng miễn phí toàn quốc<br/>
                • Thời gian giao hàng: 2-5 ngày làm việc<br/>
                • Hỗ trợ đổi trả trong 7 ngày
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
