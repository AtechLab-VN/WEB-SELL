# Backend API - Website Bán Hàng

Backend API được xây dựng bằng Node.js, Express và MongoDB cho website bán hàng trực tuyến.

## Tính năng

- 🛍️ **Quản lý sản phẩm**: CRUD operations cho sản phẩm
- 📦 **Quản lý đơn hàng**: Tạo, cập nhật trạng thái đơn hàng
- 🔒 **Bảo mật**: Helmet, CORS, Rate limiting
- 📊 **Thống kê**: Thống kê đơn hàng và doanh thu
- ✅ **Validation**: Kiểm tra dữ liệu đầu vào
- 🗄️ **Database**: MongoDB với Mongoose ODM

## Công nghệ sử dụng

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **Security**: Helmet, CORS, Rate Limiting
- **Validation**: Express Validator
- **Environment**: dotenv

## Cài đặt và chạy

### 1. Cài đặt dependencies

```bash
cd backend
npm install
```

### 2. Cấu hình môi trường

Tạo file `.env` trong thư mục `backend`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

### 3. Cài đặt MongoDB

- Cài đặt MongoDB Community Server
- Khởi động MongoDB service
- Hoặc sử dụng MongoDB Atlas (cloud)

### 4. Chạy server

```bash
# Development mode (với nodemon)
npm run dev

# Production mode
npm start
```

Server sẽ chạy tại: `http://localhost:5000`

### 5. Seed dữ liệu mẫu

```bash
node scripts/seedData.js
```

## API Endpoints

### Health Check
- `GET /api/health` - Kiểm tra trạng thái server

### Products
- `GET /api/products` - Lấy danh sách sản phẩm
- `GET /api/products/categories` - Lấy danh mục sản phẩm
- `GET /api/products/:id` - Lấy chi tiết sản phẩm
- `POST /api/products` - Tạo sản phẩm mới (Admin)
- `PUT /api/products/:id` - Cập nhật sản phẩm (Admin)
- `DELETE /api/products/:id` - Xóa sản phẩm (Admin)

### Orders
- `GET /api/orders` - Lấy danh sách đơn hàng (Admin)
- `GET /api/orders/:id` - Lấy chi tiết đơn hàng
- `POST /api/orders` - Tạo đơn hàng mới
- `PUT /api/orders/:id/status` - Cập nhật trạng thái đơn hàng (Admin)
- `GET /api/orders/stats/overview` - Thống kê đơn hàng (Admin)

## Cấu trúc dự án

```
backend/
├── config/
│   └── database.js          # Cấu hình kết nối MongoDB
├── middleware/
│   ├── cors.js             # CORS middleware
│   └── errorHandler.js     # Error handling middleware
├── models/
│   ├── Product.js          # Model sản phẩm
│   └── Order.js            # Model đơn hàng
├── routes/
│   ├── products.js         # Routes sản phẩm
│   └── orders.js           # Routes đơn hàng
├── scripts/
│   └── seedData.js         # Script seed dữ liệu
├── server.js               # Entry point
└── package.json
```

## Models

### Product
```javascript
{
  name: String (required),
  price: Number (required),
  description: String (required),
  image: String (required),
  category: String (required, enum),
  stock: Number (required, default: 0),
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

### Order
```javascript
{
  orderNumber: String (unique, auto-generated),
  customer: {
    fullName: String (required),
    email: String (required),
    phone: String (required),
    address: String (required),
    city: String (required)
  },
  items: [{
    product: ObjectId (ref: Product),
    name: String,
    price: Number,
    image: String,
    quantity: Number
  }],
  totalAmount: Number (required),
  paymentMethod: String (enum: cod, bank, momo),
  status: String (enum: pending, confirmed, shipped, delivered, cancelled),
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Query Parameters

### Products
- `category`: Lọc theo danh mục
- `page`: Số trang (default: 1)
- `limit`: Số sản phẩm mỗi trang (default: 12)
- `search`: Tìm kiếm theo tên sản phẩm

### Orders
- `page`: Số trang (default: 1)
- `limit`: Số đơn hàng mỗi trang (default: 10)
- `status`: Lọc theo trạng thái

## Response Format

### Success Response
```javascript
{
  success: true,
  data: {...},
  message: "Success message",
  pagination: {...} // Chỉ có khi có phân trang
}
```

### Error Response
```javascript
{
  success: false,
  message: "Error message",
  errors: [...] // Chỉ có khi có validation errors
}
```

## Security Features

- **Helmet**: Bảo mật HTTP headers
- **CORS**: Kiểm soát cross-origin requests
- **Rate Limiting**: Giới hạn số requests (100/15 phút)
- **Input Validation**: Kiểm tra dữ liệu đầu vào
- **Error Handling**: Xử lý lỗi an toàn

## Development

### Scripts
- `npm start`: Chạy production server
- `npm run dev`: Chạy development server với nodemon
- `node scripts/seedData.js`: Seed dữ liệu mẫu

### Environment Variables
- `PORT`: Port server (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key cho JWT (chưa sử dụng)
- `NODE_ENV`: Environment (development/production)

## Production Deployment

1. Cài đặt MongoDB production
2. Cấu hình environment variables
3. Build và deploy:
   ```bash
   npm install --production
   npm start
   ```

## License

MIT License
