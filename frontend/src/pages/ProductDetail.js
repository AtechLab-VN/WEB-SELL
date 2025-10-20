import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        console.log('Fetching product with ID:', id);
        const response = await productAPI.getProduct(id);
        console.log('Product response:', response);
        setProduct(response.data || response);
        setError(null);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err.message || 'Không thể tải thông tin sản phẩm');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  // Ensure quantity stays within valid bounds when product/stock changes
  useEffect(() => {
    if (!product) return;
    const maxQty = product.stock && product.stock > 0 ? product.stock : 99;
    setQuantity((q) => Math.min(Math.max(1, q), maxQty));
  }, [product]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>
        <div style={{ fontSize: '3rem', color: '#007bff', marginBottom: '1rem' }}>
          <i className="fas fa-spinner fa-spin"></i>
        </div>
        <h2>Đang tải thông tin sản phẩm...</h2>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="container text-center" style={{ padding: '4rem 0' }}>
        <div style={{ fontSize: '3rem', color: '#dc3545', marginBottom: '1rem' }}>
          <i className="fas fa-exclamation-triangle"></i>
        </div>
        <h2>Sản phẩm không tồn tại</h2>
        <p style={{ color: '#666', marginBottom: '2rem' }}>
          {error || 'Không tìm thấy sản phẩm với ID này'}
        </p>
        <button className="btn" onClick={() => navigate('/products')}>
          <i className="fas fa-arrow-left"></i> Quay về trang chủ
        </button>
      </div>
    );
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    alert(`Đã thêm ${quantity} sản phẩm vào giỏ hàng!`);
  };

  // Generate product images array safely
  const baseImage = product.image || '';
  const safeReplace = (src, from, to) => (typeof src === 'string' && src.includes(from) ? src.replace(from, to) : src);
  const placeholder = 'https://via.placeholder.com/800x600?text=No+Image';
  const candidateImages = Array.isArray(product.images) && product.images.length > 0
    ? product.images
    : [
        baseImage,
        safeReplace(baseImage, 'w=400&h=300', 'w=800&h=600'),
        safeReplace(baseImage, 'w=400&h=300', 'w=1200&h=900')
      ];
  const productImages = candidateImages.filter(Boolean).length > 0 ? candidateImages.filter(Boolean) : [placeholder];

  // Generate technical specifications based on product category
  const getTechnicalSpecs = () => {
    const specs = {
      'Arduino': [
        { name: 'Vi xử lý', value: 'ATmega328P/ATmega2560' },
        { name: 'Điện áp hoạt động', value: '5V DC' },
        { name: 'Dòng tiêu thụ', value: '20mA' },
        { name: 'Số chân Digital I/O', value: product.name.includes('MEGA') ? '54' : '14' },
        { name: 'Số chân Analog Input', value: product.name.includes('MEGA') ? '16' : '6' },
        { name: 'Flash Memory', value: product.name.includes('MEGA') ? '256KB' : '32KB' },
        { name: 'SRAM', value: product.name.includes('MEGA') ? '8KB' : '2KB' },
        { name: 'EEPROM', value: product.name.includes('MEGA') ? '4KB' : '1KB' },
        { name: 'Tần số hoạt động', value: '16MHz' },
        { name: 'Kích thước', value: product.name.includes('nano') ? '18x45mm' : '68x53mm' }
      ],
      'Module': [
        { name: 'Điện áp hoạt động', value: '3.3V - 5V' },
        { name: 'Dòng tiêu thụ', value: '50mA' },
        { name: 'Giao tiếp', value: 'I2C/SPI/UART' },
        { name: 'Tần số hoạt động', value: '433MHz/2.4GHz' },
        { name: 'Khoảng cách', value: '100m - 1km' },
        { name: 'Antenna', value: 'Tích hợp' },
        { name: 'Nhiệt độ hoạt động', value: '-40°C đến +85°C' },
        { name: 'Độ ẩm', value: '0-95% RH' },
        { name: 'Kích thước', value: '20x30mm' },
        { name: 'Trọng lượng', value: '5g' }
      ],
      'Cảm biến': [
        { name: 'Điện áp hoạt động', value: '3.3V - 5V' },
        { name: 'Dòng tiêu thụ', value: '15mA' },
        { name: 'Giao tiếp', value: 'Digital/Analog' },
        { name: 'Khoảng cách đo', value: '2cm - 4m' },
        { name: 'Độ chính xác', value: '±1mm' },
        { name: 'Tần số đo', value: '10Hz' },
        { name: 'Góc đo', value: '15°' },
        { name: 'Nhiệt độ hoạt động', value: '-10°C đến +60°C' },
        { name: 'Kích thước', value: '20x20x10mm' },
        { name: 'Trọng lượng', value: '3g' }
      ],
      'Màn hình': [
        { name: 'Kích thước màn hình', value: product.name.includes('4 inch') ? '4 inch' : '3.5 inch' },
        { name: 'Độ phân giải', value: product.name.includes('4 inch') ? '480x320' : '320x480' },
        { name: 'Loại màn hình', value: 'TFT LCD' },
        { name: 'Màu sắc', value: '16-bit (65K colors)' },
        { name: 'Giao tiếp', value: 'SPI' },
        { name: 'Điện áp hoạt động', value: '3.3V - 5V' },
        { name: 'Dòng tiêu thụ', value: '80mA' },
        { name: 'Cảm ứng', value: 'Resistive Touch' },
        { name: 'Backlight', value: 'LED' },
        { name: 'Kích thước PCB', value: '85x55mm' }
      ],
      'Linh kiện': [
        { name: 'Điện áp đầu vào', value: '3V - 40V' },
        { name: 'Điện áp đầu ra', value: '1.25V - 37V' },
        { name: 'Dòng tối đa', value: '3A' },
        { name: 'Hiệu suất', value: '92%' },
        { name: 'Tần số hoạt động', value: '150kHz' },
        { name: 'Nhiệt độ hoạt động', value: '-40°C đến +125°C' },
        { name: 'Bảo vệ', value: 'Over-current, Over-temperature' },
        { name: 'Kích thước', value: '45x20x15mm' },
        { name: 'Trọng lượng', value: '8g' },
        { name: 'Chuẩn', value: 'CE, RoHS' }
      ]
    };

    return specs[product.category] || [
      { name: 'Điện áp hoạt động', value: '3.3V - 5V' },
      { name: 'Dòng tiêu thụ', value: '50mA' },
      { name: 'Giao tiếp', value: 'Digital' },
      { name: 'Nhiệt độ hoạt động', value: '-20°C đến +70°C' },
      { name: 'Kích thước', value: '25x25mm' },
      { name: 'Trọng lượng', value: '5g' }
    ];
  };

  return (
    <div className="container" style={{ padding: '2rem 0' }}>
      {/* Breadcrumb */}
      <nav style={{ marginBottom: '2rem' }}>
        <ol style={{ 
          display: 'flex', 
          listStyle: 'none', 
          padding: 0, 
          margin: 0,
          fontSize: '0.9rem',
          color: '#666'
        }}>
          <li>
            <button 
              onClick={() => navigate('/products')}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: '#007bff', 
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              Trang chủ
            </button>
          </li>
          <li style={{ margin: '0 0.5rem' }}>›</li>
          <li>
            <button 
              onClick={() => navigate('/products')}
              style={{ 
                background: 'none', 
                border: 'none', 
                color: '#007bff', 
                cursor: 'pointer',
                textDecoration: 'underline'
              }}
            >
              {product.category}
            </button>
          </li>
          <li style={{ margin: '0 0.5rem' }}>›</li>
          <li style={{ color: '#333' }}>{product.name}</li>
        </ol>
      </nav>

      <div className="grid grid-2" style={{ gap: '3rem', alignItems: 'start' }}>
        {/* Product Images */}
        <div>
          <div style={{ marginBottom: '1rem' }}>
            <img 
              src={productImages[selectedImage]} 
              alt={product.name}
              style={{ 
                width: '100%', 
                height: '500px', 
                objectFit: 'cover', 
                borderRadius: '10px',
                boxShadow: '0 5px 20px rgba(0,0,0,0.1)',
                cursor: 'pointer'
              }}
              onClick={() => {
                // Open image in new tab for full view
                window.open(productImages[selectedImage], '_blank');
              }}
            />
          </div>
          
          {/* Thumbnail Images */}
          <div style={{ display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
            {productImages.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${product.name} ${index + 1}`}
                style={{
                  width: '80px',
                  height: '80px',
                  objectFit: 'cover',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  border: selectedImage === index ? '3px solid #007bff' : '1px solid #ddd',
                  opacity: selectedImage === index ? 1 : 0.7
                }}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: '#333' }}>
            {product.name}
          </h1>
          
          <p style={{ 
            fontSize: '2rem', 
            fontWeight: 'bold', 
            color: '#007bff', 
            marginBottom: '1rem' 
          }}>
            {formatPrice(product.price)}
          </p>

          <div style={{ marginBottom: '1.5rem' }}>
            <span style={{ 
              background: '#e9ecef', 
              padding: '0.5rem 1rem', 
              borderRadius: '20px',
              fontSize: '0.9rem',
              color: '#495057'
            }}>
              {product.category}
            </span>
          </div>

          <p style={{ 
            fontSize: '1.1rem', 
            lineHeight: '1.6', 
            color: '#666', 
            marginBottom: '2rem' 
          }}>
            {product.description}
          </p>

          <div style={{ marginBottom: '2rem' }}>
            <p style={{ marginBottom: '0.5rem', fontWeight: '600' }}>
              Tình trạng: 
              <span style={{ color: product.stock > 0 ? '#28a745' : '#dc3545', marginLeft: '0.5rem' }}>
                {product.stock > 0 ? `Còn hàng (${product.stock} sản phẩm)` : 'Hết hàng'}
              </span>
            </p>
          </div>

          {/* Quantity and Add to Cart */}
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>
              Số lượng:
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <button 
                type="button"
                className="quantity-btn"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
              >
                -
              </button>
              <input 
                type="number" 
                value={quantity}
                onChange={(e) => {
                  const parsed = parseInt(e.target.value, 10);
                  const maxQty = product.stock && product.stock > 0 ? product.stock : 99;
                  const next = isNaN(parsed) ? 1 : Math.min(Math.max(1, parsed), maxQty);
                  setQuantity(next);
                }}
                className="quantity-input"
                min="1"
                max={product.stock || 99}
                step="1"
              />
              <button 
                type="button"
                className="quantity-btn"
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                disabled={quantity >= product.stock}
              >
                +
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <button 
              className="btn"
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              style={{ flex: '1', minWidth: '200px' }}
            >
              <i className="fas fa-cart-plus"></i> Thêm vào giỏ hàng
            </button>
            <button 
              className="btn btn-success"
              onClick={() => navigate('/cart')}
              style={{ flex: '1', minWidth: '200px' }}
            >
              <i className="fas fa-shopping-cart"></i> Xem giỏ hàng
            </button>
          </div>

          {product.stock === 0 && (
            <p style={{ color: '#dc3545', marginTop: '1rem', fontWeight: '600' }}>
              <i className="fas fa-exclamation-triangle"></i> Sản phẩm hiện đang hết hàng
            </p>
          )}
        </div>
      </div>

      {/* Technical Specifications */}
      <div style={{ marginTop: '4rem' }}>
        <h2 style={{ 
          fontSize: '2rem', 
          marginBottom: '2rem', 
          color: '#333',
          borderBottom: '2px solid #007bff',
          paddingBottom: '0.5rem'
        }}>
          <i className="fas fa-cogs"></i> Thông số kỹ thuật
        </h2>
        
        <div style={{ 
          background: '#f8f9fa', 
          padding: '2rem', 
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        }}>
          <div className="grid grid-2" style={{ gap: '1rem' }}>
            {getTechnicalSpecs().map((spec, index) => (
              <div key={index} style={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                padding: '0.75rem',
                background: 'white',
                borderRadius: '5px',
                border: '1px solid #e9ecef'
              }}>
                <span style={{ fontWeight: '600', color: '#495057' }}>
                  {spec.name}:
                </span>
                <span style={{ color: '#333' }}>
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Information */}
      {product.detailedInfo && (
        <div style={{ marginTop: '3rem' }}>
          <h2 style={{ 
            fontSize: '2rem', 
            marginBottom: '2rem', 
            color: '#333',
            borderBottom: '2px solid #28a745',
            paddingBottom: '0.5rem'
          }}>
            <i className="fas fa-info-circle"></i> Thông tin chi tiết
          </h2>
          
          <div className="grid grid-2" style={{ gap: '2rem' }}>
            {/* Basic Information */}
            <div style={{ 
              background: '#d4edda', 
              padding: '2rem', 
              borderRadius: '10px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ color: '#155724', marginBottom: '1rem', fontSize: '1.5rem' }}>
                <i className="fas fa-microchip"></i> Thông tin cơ bản
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div><strong>Nhà sản xuất:</strong> {product.detailedInfo.manufacturer}</div>
                <div><strong>Model:</strong> {product.detailedInfo.model}</div>
                <div><strong>Chipset:</strong> {product.detailedInfo.chipset}</div>
                <div><strong>Điện áp hoạt động:</strong> {product.detailedInfo.operatingVoltage}</div>
                <div><strong>Kích thước:</strong> {product.detailedInfo.dimensions}</div>
                <div><strong>Trọng lượng:</strong> {product.detailedInfo.weight}</div>
                <div><strong>Nhiệt độ hoạt động:</strong> {product.detailedInfo.operatingTemperature}</div>
              </div>
            </div>

            {/* Features */}
            <div style={{ 
              background: '#d1ecf1', 
              padding: '2rem', 
              borderRadius: '10px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ color: '#0c5460', marginBottom: '1rem', fontSize: '1.5rem' }}>
                <i className="fas fa-star"></i> Tính năng
              </h3>
              <ul style={{ margin: 0, paddingLeft: '1.5rem' }}>
                {product.detailedInfo.features?.map((feature, index) => (
                  <li key={index} style={{ marginBottom: '0.5rem', color: '#0c5460' }}>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Applications */}
            <div style={{ 
              background: '#f8d7da', 
              padding: '2rem', 
              borderRadius: '10px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ color: '#721c24', marginBottom: '1rem', fontSize: '1.5rem' }}>
                <i className="fas fa-cogs"></i> Ứng dụng
              </h3>
              <ul style={{ margin: 0, paddingLeft: '1.5rem' }}>
                {product.detailedInfo.applications?.map((app, index) => (
                  <li key={index} style={{ marginBottom: '0.5rem', color: '#721c24' }}>
                    {app}
                  </li>
                ))}
              </ul>
            </div>

            {/* Compatibility */}
            <div style={{ 
              background: '#fff3cd', 
              padding: '2rem', 
              borderRadius: '10px',
              boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
              <h3 style={{ color: '#856404', marginBottom: '1rem', fontSize: '1.5rem' }}>
                <i className="fas fa-plug"></i> Tương thích
              </h3>
              <ul style={{ margin: 0, paddingLeft: '1.5rem' }}>
                {product.detailedInfo.compatibility?.map((comp, index) => (
                  <li key={index} style={{ marginBottom: '0.5rem', color: '#856404' }}>
                    {comp}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Datasheet and Documentation */}
      {product.detailedInfo && (
        <div style={{ marginTop: '3rem' }}>
          <h2 style={{ 
            fontSize: '2rem', 
            marginBottom: '2rem', 
            color: '#333',
            borderBottom: '2px solid #6f42c1',
            paddingBottom: '0.5rem'
          }}>
            <i className="fas fa-file-pdf"></i> Tài liệu kỹ thuật
          </h2>
          
          <div className="grid grid-3" style={{ gap: '1rem' }}>
            {product.detailedInfo.datasheet && (
              <a 
                href={product.detailedInfo.datasheet} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  background: '#6f42c1',
                  color: 'white',
                  padding: '1.5rem',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  textAlign: 'center',
                  transition: 'background-color 0.3s'
                }}
                onMouseOver={(e) => e.target.style.background = '#5a2d91'}
                onMouseOut={(e) => e.target.style.background = '#6f42c1'}
              >
                <i className="fas fa-file-pdf" style={{ fontSize: '2rem', marginBottom: '1rem' }}></i>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Datasheet</h3>
                <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>Tài liệu kỹ thuật</p>
              </a>
            )}

            {product.detailedInfo.pinout && (
              <a 
                href={product.detailedInfo.pinout} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  background: '#17a2b8',
                  color: 'white',
                  padding: '1.5rem',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  textAlign: 'center',
                  transition: 'background-color 0.3s'
                }}
                onMouseOver={(e) => e.target.style.background = '#138496'}
                onMouseOut={(e) => e.target.style.background = '#17a2b8'}
              >
                <i className="fas fa-microchip" style={{ fontSize: '2rem', marginBottom: '1rem' }}></i>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Pinout</h3>
                <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>Sơ đồ chân</p>
              </a>
            )}

            {product.detailedInfo.tutorials && product.detailedInfo.tutorials.length > 0 && (
              <a 
                href={product.detailedInfo.tutorials[0]} 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  display: 'block',
                  background: '#28a745',
                  color: 'white',
                  padding: '1.5rem',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  textAlign: 'center',
                  transition: 'background-color 0.3s'
                }}
                onMouseOver={(e) => e.target.style.background = '#218838'}
                onMouseOut={(e) => e.target.style.background = '#28a745'}
              >
                <i className="fas fa-book" style={{ fontSize: '2rem', marginBottom: '1rem' }}></i>
                <h3 style={{ margin: 0, fontSize: '1.2rem' }}>Tutorials</h3>
                <p style={{ margin: 0, fontSize: '0.9rem', opacity: 0.9 }}>Hướng dẫn sử dụng</p>
              </a>
            )}
          </div>
        </div>
      )}

      {/* Features */}
      <div style={{ marginTop: '3rem' }}>
        <h2 style={{ 
          fontSize: '2rem', 
          marginBottom: '2rem', 
          color: '#333',
          borderBottom: '2px solid #28a745',
          paddingBottom: '0.5rem'
        }}>
          <i className="fas fa-star"></i> Tính năng nổi bật
        </h2>
        
        <div className="grid grid-3" style={{ gap: '1rem' }}>
          <div style={{ 
            background: '#d4edda', 
            padding: '1.5rem', 
            borderRadius: '10px',
            textAlign: 'center'
          }}>
            <i className="fas fa-bolt" style={{ fontSize: '2rem', color: '#28a745', marginBottom: '1rem' }}></i>
            <h3 style={{ color: '#155724', marginBottom: '0.5rem' }}>Hiệu suất cao</h3>
            <p style={{ color: '#155724', fontSize: '0.9rem' }}>
              Tối ưu hóa năng lượng và hiệu suất hoạt động
            </p>
          </div>
          
          <div style={{ 
            background: '#d1ecf1', 
            padding: '1.5rem', 
            borderRadius: '10px',
            textAlign: 'center'
          }}>
            <i className="fas fa-shield-alt" style={{ fontSize: '2rem', color: '#17a2b8', marginBottom: '1rem' }}></i>
            <h3 style={{ color: '#0c5460', marginBottom: '0.5rem' }}>Bảo hành</h3>
            <p style={{ color: '#0c5460', fontSize: '0.9rem' }}>
              Bảo hành 12 tháng, đổi trả trong 7 ngày
            </p>
          </div>
          
          <div style={{ 
            background: '#f8d7da', 
            padding: '1.5rem', 
            borderRadius: '10px',
            textAlign: 'center'
          }}>
            <i className="fas fa-shipping-fast" style={{ fontSize: '2rem', color: '#dc3545', marginBottom: '1rem' }}></i>
            <h3 style={{ color: '#721c24', marginBottom: '0.5rem' }}>Giao hàng nhanh</h3>
            <p style={{ color: '#721c24', fontSize: '0.9rem' }}>
              Giao hàng trong 24h tại TP.HCM, 2-3 ngày toàn quốc
            </p>
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div style={{ marginTop: '3rem', textAlign: 'center' }}>
        <button 
          className="btn btn-secondary"
          onClick={() => navigate('/products')}
        >
          <i className="fas fa-arrow-left"></i> Quay về trang chủ
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;