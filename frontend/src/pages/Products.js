import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { productAPI } from '../services/api';
import { useCart } from '../context/CartContext';
import Loading from '../components/Loading';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';
import './Products.css';

const Products = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState(['Tất cả']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [draftPriceRange, setDraftPriceRange] = useState({ min: '', max: '' });
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(12);
  const { addToCart } = useCart();

  // Compute max product price for slider scaling
  const maxProductPrice = React.useMemo(() => {
    if (!products || products.length === 0) return 1000000;
    const max = products.reduce((acc, p) => Math.max(acc, Number(p.price) || 0), 0);
    return Math.max(max, 1000000);
  }, [products]);

  // Get search term from URL
  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchParam = urlParams.get('search');
    const categoryParam = urlParams.get('category');
    if (searchParam) {
      setSearchTerm(searchParam);
    }
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [location.search]);

  // Fetch products and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [productsResponse, categoriesResponse] = await Promise.all([
          productAPI.getProducts(),
          productAPI.getCategories()
        ]);
        // Support both array and { data: [] } API shapes
        const productsData = Array.isArray(productsResponse)
          ? productsResponse
          : (productsResponse?.data ?? []);
        const categoriesData = Array.isArray(categoriesResponse)
          ? categoriesResponse
          : (categoriesResponse?.data ?? []);

        setProducts(productsData);
        setFilteredProducts(productsData);
        setCategories(['Tất cả', ...categoriesData]);
        setError(null);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter and sort products
  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (selectedCategory !== 'Tất cả') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search term
    if (searchTerm.trim()) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by price range
    if (priceRange.min !== '') {
      filtered = filtered.filter(product => product.price >= parseFloat(priceRange.min));
    }
    if (priceRange.max !== '') {
      filtered = filtered.filter(product => product.price <= parseFloat(priceRange.max));
    }

    // Sort products
    filtered.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];

      if (sortBy === 'price') {
        aValue = parseFloat(aValue);
        bValue = parseFloat(bValue);
      } else {
        aValue = aValue.toString().toLowerCase();
        bValue = bValue.toString().toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [products, selectedCategory, searchTerm, sortBy, sortOrder, priceRange]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    if (window.showToast) {
      window.showToast({
        message: `Đã thêm "${product.name}" vào giỏ hàng!`,
        type: 'success',
        duration: 3000
      });
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (selectedCategory !== 'Tất cả') params.set('category', selectedCategory);
    navigate(`/products?${params.toString()}`);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const params = new URLSearchParams();
    if (searchTerm) params.set('search', searchTerm);
    if (category !== 'Tất cả') params.set('category', category);
    navigate(`/products?${params.toString()}`);
  };

  const handleSortChange = (newSortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setSortOrder('asc');
    }
  };

  // Pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) {
    return <Loading message="Đang tải sản phẩm..." size="large" />;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-icon">
          <i className="fas fa-exclamation-triangle"></i>
        </div>
        <h2>Lỗi tải dữ liệu</h2>
        <p>{error}</p>
        <Button variant="primary" onClick={() => window.location.reload()}>
          <i className="fas fa-refresh"></i> Thử lại
        </Button>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <h1>Danh sách sản phẩm</h1>
          <p>Tìm kiếm và khám phá các sản phẩm Arduino, IoT và linh kiện điện tử</p>
        </div>


        {/* Filters */}
        <div className="products-filters">
          <Card className="filters-card">
            {/* Category Filter */}
            <div className="category-filters">
              <h3>Danh mục</h3>
              <div className="category-buttons">
                {categories.map((category, index) => (
                  <Button
                    key={index}
                    variant={selectedCategory === category ? 'primary' : 'outline'}
                    size="small"
                    onClick={() => handleCategoryChange(category)}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div className="price-filter">
              <div className="price-filter-header">
                <h3>Khoảng giá</h3>
                <span className="price-filter-current">
                  {priceRange.min || 0} - {priceRange.max || '∞'} VNĐ
                </span>
              </div>

              {/* Preset quick filters */}
              <div className="price-presets">
                {[
                  { label: 'Tất cả', min: '', max: '' },
                  { label: '< 100k', min: '', max: 100000 },
                  { label: '100k - 300k', min: 100000, max: 300000 },
                  { label: '300k - 1tr', min: 300000, max: 1000000 },
                  { label: '> 1tr', min: 1000000, max: '' },
                ].map((preset, i) => (
                  <Button
                    key={i}
                    variant="outline"
                    size="small"
                    onClick={() => {
                      setPriceRange({
                        min: preset.min === '' ? '' : String(preset.min),
                        max: preset.max === '' ? '' : String(preset.max)
                      });
                      setDraftPriceRange({
                        min: preset.min === '' ? '' : String(preset.min),
                        max: preset.max === '' ? '' : String(preset.max)
                      });
                      setCurrentPage(1);
                    }}
                  >
                    {preset.label}
                  </Button>
                ))}
              </div>

              {/* Dual range slider */}
              <div className="price-range">
                <div className="range-slider">
                  <div className="progress" style={{
                    left: `${((draftPriceRange.min || 0) / maxProductPrice) * 100}%`,
                    right: `${100 - (((draftPriceRange.max || maxProductPrice) / maxProductPrice) * 100)}%`
                  }} />
                  <input
                    type="range"
                    min={0}
                    max={maxProductPrice}
                    value={Number(draftPriceRange.min || 0)}
                    onChange={(e) => {
                      const newMin = Math.min(Number(e.target.value), Number(draftPriceRange.max || maxProductPrice));
                      setDraftPriceRange(prev => ({ ...prev, min: String(newMin) }));
                      setPriceRange(prev => ({ ...prev, min: String(newMin) }));
                      setCurrentPage(1);
                    }}
                  />
                  <input
                    type="range"
                    min={0}
                    max={maxProductPrice}
                    value={Number(draftPriceRange.max || maxProductPrice)}
                    onChange={(e) => {
                      const newMax = Math.max(Number(e.target.value), Number(draftPriceRange.min || 0));
                      setDraftPriceRange(prev => ({ ...prev, max: String(newMax) }));
                      setPriceRange(prev => ({ ...prev, max: String(newMax) }));
                      setCurrentPage(1);
                    }}
                  />
                </div>
                <div className="range-values">
                  <div className="price-input-group">
                    <label>Từ</label>
                    <input
                      type="number"
                      min={0}
                      max={draftPriceRange.max || maxProductPrice}
                      value={draftPriceRange.min}
                      onChange={(e) => {
                        const value = e.target.value;
                        setDraftPriceRange(prev => ({ ...prev, min: value }));
                        setPriceRange(prev => ({ ...prev, min: value }));
                        setCurrentPage(1);
                      }}
                      className="price-input"
                    />
                    <span>VNĐ</span>
                  </div>
                  <div className="price-input-group">
                    <label>Đến</label>
                    <input
                      type="number"
                      min={draftPriceRange.min || 0}
                      max={maxProductPrice}
                      value={draftPriceRange.max}
                      onChange={(e) => {
                        const value = e.target.value;
                        setDraftPriceRange(prev => ({ ...prev, max: value }));
                        setPriceRange(prev => ({ ...prev, max: value }));
                        setCurrentPage(1);
                      }}
                      className="price-input"
                    />
                    <span>VNĐ</span>
                  </div>
                </div>
                
              </div>
            </div>

            {/* Sort Options */}
            <div className="sort-options">
              <h3>Sắp xếp</h3>
              <div className="sort-buttons">
                <Button
                  variant={sortBy === 'name' ? 'primary' : 'outline'}
                  size="small"
                  onClick={() => handleSortChange('name')}
                >
                  Tên {sortBy === 'name' && (sortOrder === 'asc' ? '↑' : '↓')}
                </Button>
                <Button
                  variant={sortBy === 'price' ? 'primary' : 'outline'}
                  size="small"
                  onClick={() => handleSortChange('price')}
                >
                  Giá {sortBy === 'price' && (sortOrder === 'asc' ? '↑' : '↓')}
                </Button>
                <Button
                  variant={sortBy === 'category' ? 'primary' : 'outline'}
                  size="small"
                  onClick={() => handleSortChange('category')}
                >
                  Danh mục {sortBy === 'category' && (sortOrder === 'asc' ? '↑' : '↓')}
                </Button>
              </div>
            </div>

            {/* Results Info */}
            <div className="results-info">
              <p>
                Hiển thị {indexOfFirstProduct + 1}-{Math.min(indexOfLastProduct, filteredProducts.length)} 
                trong {filteredProducts.length} sản phẩm
              </p>
            </div>
          </Card>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <>
            <div className="products-grid">
                  {currentProducts.map(product => (
                <Card key={product._id} className="product-card" hover={true}>
                      <Link to={`/product/${product._id || product.id}`} className="product-link">
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                      {product.discount && (
                        <Badge variant="danger" className="discount-badge">
                          -{product.discount}%
                        </Badge>
                      )}
                    </div>
                    <div className="product-info">
                      <h3 className="product-name">{product.name}</h3>
                      <div className="product-price">
                        {formatPrice(product.price)}
                        {product.oldPrice && (
                          <span className="old-price">{formatPrice(product.oldPrice)}</span>
                        )}
                      </div>
                      <Badge variant="info" size="small" className="product-category">
                        {product.category}
                      </Badge>
                      <p className="product-description">{product.description}</p>
                    </div>
                  </Link>
                  <div className="product-actions">
                        <Button
                      variant="primary"
                      size="medium"
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      className="add-to-cart-btn"
                    >
                      <i className="fas fa-cart-plus"></i>
                      {product.stock === 0 ? 'Hết hàng' : 'Thêm vào giỏ'}
                    </Button>
                        <Button
                      variant="outline"
                      size="medium"
                          onClick={() => navigate(`/product/${product._id || product.id}`)}
                    >
                      <i className="fas fa-eye"></i> Xem chi tiết
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <Button
                  variant="outline"
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <i className="fas fa-chevron-left"></i> Trước
                </Button>
                
                <div className="pagination-numbers">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(number => (
                    <Button
                      key={number}
                      variant={currentPage === number ? 'primary' : 'outline'}
                      size="small"
                      onClick={() => paginate(number)}
                    >
                      {number}
                    </Button>
                  ))}
                </div>
                
                <Button
                  variant="outline"
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Sau <i className="fas fa-chevron-right"></i>
                </Button>
              </div>
            )}
          </>
        ) : null}
      </div>
    </div>
  );
};

export default Products;
