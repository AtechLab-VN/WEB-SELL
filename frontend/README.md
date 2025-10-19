# Frontend - Website Bán Hàng Trực Tuyến

Frontend ReactJS cho website bán hàng trực tuyến với giao diện đẹp mắt và hiện đại.

## ✨ Tính năng

- 🏠 **Trang chủ**: Hiển thị danh sách sản phẩm với bộ lọc theo danh mục
- 📱 **Chi tiết sản phẩm**: Xem thông tin chi tiết và thêm vào giỏ hàng
- 🛒 **Giỏ hàng**: Quản lý sản phẩm, cập nhật số lượng, xóa sản phẩm
- 💳 **Thanh toán**: Form đặt hàng với thông tin giao hàng và phương thức thanh toán
- 📱 **Responsive**: Giao diện tương thích với mọi thiết bị
- 🎨 **UI/UX**: Thiết kế đẹp mắt với CSS hiện đại
- 🔄 **API Integration**: Kết nối với backend API

## 🛠️ Công nghệ sử dụng

- **Frontend**: ReactJS 18
- **Routing**: React Router DOM
- **State Management**: React Context API
- **HTTP Client**: Axios
- **Styling**: CSS3 với Flexbox và Grid
- **Icons**: Font Awesome
- **Build Tool**: Create React App

## 🚀 Cài đặt và chạy

### 1. Cài đặt dependencies
```bash
cd frontend
npm install
```

### 2. Cấu hình environment
Tạo file `.env` trong thư mục `frontend`:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

### 3. Chạy ứng dụng
```bash
npm start
```

Ứng dụng sẽ chạy tại: `http://localhost:3000`

### 4. Build cho production
```bash
npm run build
```

## 📁 Cấu trúc dự án

```
frontend/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # Reusable components
│   │   ├── Header.js          # Header với navigation
│   │   └── Footer.js          # Footer
│   ├── context/               # React Context
│   │   └── CartContext.js     # Quản lý state giỏ hàng
│   ├── pages/                 # Page components
│   │   ├── HomePage.js        # Trang chủ
│   │   ├── ProductDetail.js   # Chi tiết sản phẩm
│   │   ├── Cart.js            # Giỏ hàng
│   │   └── Checkout.js        # Thanh toán
│   ├── services/              # API services
│   │   └── api.js             # API client với Axios
│   ├── App.js                 # Component chính
│   ├── App.css                # Styles chính
│   ├── index.js               # Entry point
│   └── index.css              # Global styles
├── package.json
└── README.md
```

## 🔧 Tính năng chi tiết

### Trang chủ
- Hiển thị danh sách sản phẩm từ API
- Bộ lọc theo danh mục
- Loading states và error handling
- Responsive grid layout

### Chi tiết sản phẩm
- Hiển thị thông tin đầy đủ từ API
- Chọn số lượng mua
- Thêm vào giỏ hàng
- Điều hướng về trang chủ

### Giỏ hàng
- Xem danh sách sản phẩm đã chọn
- Cập nhật số lượng
- Xóa sản phẩm
- Tính tổng tiền tự động
- Điều hướng đến thanh toán

### Thanh toán
- Form nhập thông tin giao hàng
- Chọn phương thức thanh toán
- Gửi đơn hàng qua API
- Xóa giỏ hàng sau khi đặt hàng

## 🌐 API Integration

Frontend sử dụng Axios để gọi các API endpoints:

### Product API
- `GET /api/products` - Lấy danh sách sản phẩm
- `GET /api/products/categories` - Lấy danh mục
- `GET /api/products/:id` - Chi tiết sản phẩm

### Order API
- `POST /api/orders` - Tạo đơn hàng mới

## 🎨 Styling

- **CSS Grid & Flexbox**: Layout responsive
- **CSS Variables**: Dễ dàng tùy chỉnh theme
- **Hover Effects**: Tương tác mượt mà
- **Loading States**: Spinner và skeleton loading
- **Error States**: Thông báo lỗi thân thiện

## 📱 Responsive Design

- **Mobile First**: Thiết kế ưu tiên mobile
- **Breakpoints**: 
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px
- **Touch Friendly**: Buttons và links dễ chạm

## 🔄 State Management

Sử dụng React Context API để quản lý:
- **Cart State**: Giỏ hàng và tổng tiền
- **Product State**: Danh sách sản phẩm
- **Loading States**: Trạng thái loading
- **Error States**: Xử lý lỗi

## 🚀 Performance

- **Code Splitting**: Tách code theo routes
- **Lazy Loading**: Load components khi cần
- **Image Optimization**: Tối ưu hình ảnh
- **Bundle Optimization**: Tối ưu kích thước bundle

## 🧪 Testing

```bash
# Chạy tests
npm test

# Chạy tests với coverage
npm test -- --coverage
```

## 📦 Build & Deploy

### Development
```bash
npm start
```

### Production Build
```bash
npm run build
```

### Deploy to Netlify/Vercel
1. Build project: `npm run build`
2. Deploy thư mục `build/`
3. Cấu hình environment variables

## 🔧 Environment Variables

- `REACT_APP_API_URL`: URL của backend API (default: http://localhost:5000/api)

## 🤝 Development

### Scripts
- `npm start`: Chạy development server
- `npm run build`: Build cho production
- `npm test`: Chạy tests
- `npm run eject`: Eject từ Create React App

### Code Style
- Sử dụng functional components với hooks
- ES6+ syntax
- Consistent naming conventions
- Comment code phức tạp

## 📄 License

MIT License
