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
      <div className="empty-cart">
        <div className="empty-cart-icon">
          <i className="fas fa-shopping-cart"></i>
        </div>
        <h2>Giỏ hàng trống</h2>
        <p>Bạn chưa có sản phẩm nào trong giỏ hàng</p>
        <Link to="/products" className="btn btn-primary">
          <i className="fas fa-shopping-bag"></i> Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>
            <i className="fas fa-shopping-cart"></i> Giỏ hàng của bạn
          </h1>
          <p className="cart-subtitle">
            {items.length} sản phẩm trong giỏ hàng
          </p>
        </div>

        <div className="cart-content">
          {/* Cart Items */}
          <div className="cart-items">
            {items.map(item => (
              <div key={item._id} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="cart-item-details">
                  <h3 className="cart-item-title">{item.name}</h3>
                  <p className="cart-item-category">{item.category}</p>
                  <div className="cart-item-price">
                    {formatPrice(item.price)} / sản phẩm
                  </div>
                </div>
                
                <div className="cart-item-quantity">
                  <label>Số lượng:</label>
                  <div className="quantity-controls">
                    <button 
                      type="button"
                      className="quantity-btn"
                      onClick={() => updateQuantity(item._id ?? item.id, Math.max(1, (item.quantity || 1) - 1))}
                      disabled={item.quantity <= 1}
                    >
                      <i className="fas fa-minus"></i>
                    </button>
                    <input 
                      type="number" 
                      value={item.quantity}
                      onChange={(e) => {
                        const parsed = parseInt(e.target.value, 10);
                        const safeQty = isNaN(parsed) ? 1 : Math.max(1, parsed);
                        updateQuantity(item._id ?? item.id, safeQty);
                      }}
                      className="quantity-input"
                      min="1"
                    />
                    <button 
                      type="button"
                      className="quantity-btn"
                      onClick={() => updateQuantity(item._id ?? item.id, (item.quantity || 1) + 1)}
                    >
                      <i className="fas fa-plus"></i>
                    </button>
                  </div>
                </div>

                <div className="cart-item-total">
                  <div className="item-total-price">
                    {formatPrice(item.price * item.quantity)}
                  </div>
                </div>
                
                <button 
                  type="button"
                  className="remove-btn"
                  onClick={() => removeFromCart(item._id ?? item.id)}
                  title="Xóa sản phẩm"
                >
                  <i className="fas fa-trash"></i>
                </button>
              </div>
            ))}

            <div className="cart-actions">
              <button 
                className="btn btn-secondary"
                onClick={clearCart}
              >
                <i className="fas fa-trash-alt"></i> Xóa tất cả
              </button>
              <Link to="/products" className="btn btn-outline">
                <i className="fas fa-arrow-left"></i> Tiếp tục mua sắm
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="order-summary">
            <div className="summary-card">
              <h3>
                <i className="fas fa-receipt"></i> Tóm tắt đơn hàng
              </h3>
              
              <div className="summary-details">
                <div className="summary-row">
                  <span>Số sản phẩm:</span>
                  <span>{items.reduce((total, item) => total + item.quantity, 0)}</span>
                </div>
                <div className="summary-row">
                  <span>Tạm tính:</span>
                  <span>{formatPrice(getTotalPrice())}</span>
                </div>
                <div className="summary-row">
                  <span>Phí vận chuyển:</span>
                  <span className="free-shipping">Miễn phí</span>
                </div>
                <div className="summary-row total">
                  <span>Tổng cộng:</span>
                  <span>{formatPrice(getTotalPrice())}</span>
                </div>
              </div>

              <div className="summary-actions">
                <button 
                  className="btn btn-primary checkout-btn"
                  onClick={() => navigate('/checkout')}
                >
                  <i className="fas fa-credit-card"></i> Thanh toán
                </button>
              </div>

              <div className="promo-info">
                <div className="promo-icon">
                  <i className="fas fa-gift"></i>
                </div>
                <div className="promo-content">
                  <h4>Ưu đãi đặc biệt</h4>
                  <p>Miễn phí vận chuyển cho đơn hàng từ 500.000đ</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
