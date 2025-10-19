# Website Bán Hàng Trực Tuyến

Một website bán hàng trực tuyến hoàn chỉnh với frontend ReactJS và backend Node.js/Express được tách riêng thành 2 thư mục độc lập.

## 🏗️ Kiến trúc hệ thống

- **Frontend**: ReactJS với React Router, Context API (thư mục `frontend/`)
- **Backend**: Node.js/Express với MongoDB (thư mục `backend/`)
- **Database**: MongoDB với Mongoose ODM
- **API**: RESTful API với validation và error handling

## 📁 Cấu trúc dự án

```
ecommerce-website/
├── frontend/                   # ReactJS Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── context/           # React Context
│   │   ├── pages/             # Page components
│   │   ├── services/          # API services
│   │   └── ...
│   ├── package.json
│   └── README.md
├── backend/                    # Node.js Backend
│   ├── config/                # Database config
│   ├── middleware/            # Express middleware
│   ├── models/                # MongoDB models
│   ├── routes/                # API routes
│   ├── scripts/               # Utility scripts
│   ├── package.json
│   └── README.md
└── README.md                  # This file
```

## ✨ Tính năng chính

### Frontend (ReactJS)
- 🏠 **Trang chủ**: Hiển thị sản phẩm với bộ lọc danh mục
- 📱 **Chi tiết sản phẩm**: Xem thông tin chi tiết và thêm vào giỏ hàng
- 🛒 **Giỏ hàng**: Quản lý sản phẩm, cập nhật số lượng
- 💳 **Thanh toán**: Form đặt hàng với validation
- 📱 **Responsive**: Giao diện tương thích mọi thiết bị
- 🎨 **UI/UX**: Thiết kế đẹp mắt với CSS hiện đại

### Backend (Node.js/Express)
- 🛍️ **Quản lý sản phẩm**: CRUD operations
- 📦 **Quản lý đơn hàng**: Tạo, cập nhật trạng thái
- 🔒 **Bảo mật**: Helmet, CORS, Rate limiting
- 📊 **Thống kê**: Thống kê đơn hàng và doanh thu
- ✅ **Validation**: Kiểm tra dữ liệu đầu vào
- 🗄️ **Database**: MongoDB với Mongoose

## 🚀 Cài đặt và chạy

### Yêu cầu hệ thống
- Node.js (v14 trở lên)
- MongoDB (local hoặc Atlas)
- npm hoặc yarn

### 1. Clone repository
```bash
git clone <repository-url>
cd ecommerce-website
```

### 2. Cài đặt Backend
```bash
cd backend
npm install

# Tạo file .env
cp .env.example .env
# Chỉnh sửa .env với thông tin của bạn

# Chạy backend
npm run dev
```

### 3. Cài đặt Frontend
```bash
cd ../frontend
npm install

# Tạo file .env
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

# Chạy frontend
npm start
```

### 4. Seed dữ liệu mẫu
```bash
cd backend
node scripts/seedData.js
```

## 🔧 Cấu hình

### Backend Environment Variables
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### Frontend Environment Variables
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📚 API Documentation

### Products
- `GET /api/products` - Lấy danh sách sản phẩm
- `GET /api/products/categories` - Lấy danh mục
- `GET /api/products/:id` - Chi tiết sản phẩm
- `POST /api/products` - Tạo sản phẩm (Admin)
- `PUT /api/products/:id` - Cập nhật sản phẩm (Admin)
- `DELETE /api/products/:id` - Xóa sản phẩm (Admin)

### Orders
- `GET /api/orders` - Danh sách đơn hàng (Admin)
- `GET /api/orders/:id` - Chi tiết đơn hàng
- `POST /api/orders` - Tạo đơn hàng mới
- `PUT /api/orders/:id/status` - Cập nhật trạng thái (Admin)
- `GET /api/orders/stats/overview` - Thống kê (Admin)

## 🛡️ Bảo mật

- **CORS**: Chỉ cho phép frontend gọi API
- **Rate Limiting**: Giới hạn 100 requests/15 phút
- **Input Validation**: Kiểm tra dữ liệu đầu vào
- **Error Handling**: Xử lý lỗi an toàn
- **Helmet**: Bảo mật HTTP headers

## 🎨 Giao diện

- **Responsive Design**: Tương thích mọi thiết bị
- **Modern UI**: Sử dụng CSS Grid, Flexbox
- **Icons**: Font Awesome
- **Loading States**: Spinner và skeleton loading
- **Error Handling**: Thông báo lỗi thân thiện

## 📱 Tính năng nâng cao

- **Real-time Updates**: Cập nhật giỏ hàng real-time
- **Search & Filter**: Tìm kiếm và lọc sản phẩm
- **Pagination**: Phân trang cho danh sách
- **Form Validation**: Validation client và server
- **Error Boundaries**: Xử lý lỗi React

## 🚀 Deployment

### Frontend (Netlify/Vercel)
```bash
cd frontend
npm run build
# Deploy thư mục build/
```

### Backend (Heroku/DigitalOcean)
```bash
cd backend
# Cấu hình environment variables
npm start
```

### Database (MongoDB Atlas)
- Tạo cluster trên MongoDB Atlas
- Cập nhật MONGODB_URI trong .env

## 📖 Tài liệu chi tiết

- [Frontend Documentation](./frontend/README.md)
- [Backend Documentation](./backend/README.md)

## 🤝 Đóng góp

1. Fork repository
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Mở Pull Request

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📞 Liên hệ

- Email: your-email@example.com
- Project Link: [https://github.com/your-username/ecommerce-website](https://github.com/your-username/ecommerce-website)

## 🙏 Acknowledgments

- [React](https://reactjs.org/)
- [Express.js](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/)
- [Font Awesome](https://fontawesome.com/)