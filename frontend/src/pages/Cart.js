import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const { items, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  if (items.length === 0) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', color: '#ccc', marginBottom: '2rem' }}>
          <i className="fas fa-shopping-cart"></i>
        </div>
        <h2 style={{ marginBottom: '1rem' }}>Giỏ hàng trống</h2>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          Bạn chưa có sản phẩm nào trong giỏ hàng
        </p>
        <Link to="/" className="btn">
          <i className="fas fa-shopping-bag"></i> Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <h1 style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <i className="fas fa-shopping-cart"></i> Giỏ hàng của bạn
      </h1>

      <div className="grid grid-2" style={{ gap: '2rem' }}>
        {/* Cart Items */}
        <div>
          {items.map(item => (
            <div key={item.id || item._id} className="cart-item">
              <img 
                src={item.image} 
                alt={item.name}
                className="cart-item-image"
              />
              <div className="cart-item-info">
                <h3 className="cart-item-title">{item.name}</h3>
                <p className="cart-item-price">{formatPrice(item.price)}</p>
                
                <div className="quantity-controls">
                  <button 
                    className="quantity-btn"
                    onClick={() => updateQuantity(item.id || item._id, item.quantity - 1)}
                    disabled={item.quantity <= 1}
                  >
                    -
                  </button>
                  <input 
                    type="number" 
                    value={item.quantity}
                    onChange={(e) => updateQuantity(item.id || item._id, parseInt(e.target.value) || 1)}
                    className="quantity-input"
                    min="1"
                  />
                  <button 
                    className="quantity-btn"
                    onClick={() => updateQuantity(item.id || item._id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>

                <p style={{ fontWeight: 'bold', color: '#007bff' }}>
                  Tổng: {formatPrice(item.price * item.quantity)}
                </p>
              </div>
              
              <button 
                className="btn btn-danger"
                onClick={() => removeFromCart(item.id || item._id)}
                style={{ alignSelf: 'flex-start' }}
              >
                <i className="fas fa-trash"></i>
              </button>
            </div>
          ))}

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button 
              className="btn btn-secondary"
              onClick={clearCart}
            >
              <i className="fas fa-trash-alt"></i> Xóa tất cả
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div>
          <div className="card" style={{ padding: '2rem', position: 'sticky', top: '100px' }}>
            <h3 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
              <i className="fas fa-receipt"></i> Tóm tắt đơn hàng
            </h3>
            
            <div style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Số sản phẩm:</span>
                <span>{items.reduce((total, item) => total + item.quantity, 0)}</span>
              </div>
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <button 
                className="btn btn-success"
                onClick={() => navigate('/checkout')}
                style={{ width: '100%' }}
              >
                <i className="fas fa-credit-card"></i> Thanh toán
              </button>
              <Link 
                to="/" 
                className="btn btn-secondary"
                style={{ width: '100%', textAlign: 'center' }}
              >
                <i className="fas fa-arrow-left"></i> Tiếp tục mua sắm
              </Link>
            </div>

            <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f8f9fa', borderRadius: '5px' }}>
              <h4 style={{ marginBottom: '0.5rem', color: '#28a745' }}>
                <i className="fas fa-gift"></i> Ưu đãi đặc biệt
              </h4>
              <p style={{ fontSize: '0.9rem', color: '#666', margin: 0 }}>
                Miễn phí vận chuyển cho đơn hàng từ 500.000đ
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
