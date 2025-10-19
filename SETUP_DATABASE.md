# Hướng dẫn thiết lập Database cho IC ĐÂY RỒI

## 📋 Yêu cầu hệ thống

### 1. Cài đặt MongoDB
- **Windows**: Tải từ [MongoDB Community Server](https://www.mongodb.com/try/download/community)
- **macOS**: `brew install mongodb-community`
- **Ubuntu**: `sudo apt-get install mongodb`

### 2. Khởi động MongoDB
```bash
# Windows
net start MongoDB

# macOS/Linux
sudo systemctl start mongod
# hoặc
mongod
```

## 🚀 Thiết lập Database

### Bước 1: Cài đặt dependencies
```bash
cd backend
npm install
```

### Bước 2: Thiết lập database
```bash
# Thiết lập database và thêm dữ liệu mẫu
npm run setup-db
```

### Bước 3: Kiểm tra database
```bash
# Kiểm tra xem database đã được thiết lập chưa
npm run check-db
```

### Bước 4: Chạy backend server
```bash
# Chạy server development
npm run dev
```

## 📊 Scripts có sẵn

| Script | Mô tả |
|--------|-------|
| `npm run setup-db` | Thiết lập database và thêm dữ liệu mẫu |
| `npm run check-db` | Kiểm tra trạng thái database |
| `npm run seed` | Chỉ thêm dữ liệu mẫu (không xóa dữ liệu cũ) |
| `npm run dev` | Chạy server development |

## 🗄️ Cấu trúc Database

### Database: `icdayroi`
### Collections:
- **products**: Lưu trữ thông tin sản phẩm
- **orders**: Lưu trữ đơn hàng (sẽ tạo khi có đơn hàng)

### Schema Product:
```javascript
{
  name: String,           // Tên sản phẩm
  price: Number,          // Giá sản phẩm
  description: String,    // Mô tả
  image: String,          // URL hình ảnh
  category: String,       // Danh mục (Arduino, Module, Cảm biến, Màn hình, Linh kiện)
  stock: Number,          // Số lượng tồn kho
  isActive: Boolean,      // Trạng thái hoạt động
  createdAt: Date,        // Ngày tạo
  updatedAt: Date         // Ngày cập nhật
}
```

## 🔧 Cấu hình

### File: `backend/config.env`
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/icdayroi
JWT_SECRET=your_jwt_secret_key_here_icdayroi_2024
NODE_ENV=development
```

## 📦 Dữ liệu mẫu

Database sẽ được tạo với **16 sản phẩm** linh kiện điện tử:

### Arduino (3 sản phẩm)
- Arduino MEGA2560 R3
- Arduino UNO R3 DIP
- Arduino nano V3.0

### Module (6 sản phẩm)
- Module SIM 4G A7680C
- Module 4 relay 5V
- Module 2 relay 5V
- Module định vị GPS GT-U12
- Camera OV2640
- Module ESP32-CAM

### Cảm biến (1 sản phẩm)
- Cảm biến khoảng cách laser TOF400F

### Màn hình (3 sản phẩm)
- Màn hình TFT 4 inch
- Màn hình TFT 3.5 inch
- LCD 1602

### Linh kiện (3 sản phẩm)
- Mạch giảm áp Buck DC-DC
- Mạch tăng áp Boost DC-DC
- Động cơ giảm tốc V1

## 🚨 Xử lý lỗi

### Lỗi kết nối MongoDB
```
❌ Lỗi khi thiết lập database: MongoNetworkError
```
**Giải pháp:**
1. Kiểm tra MongoDB đã chạy chưa
2. Kiểm tra port 27017 có bị chặn không
3. Kiểm tra file config.env

### Lỗi database trống
```
⚠️ Database trống!
```
**Giải pháp:**
```bash
npm run setup-db
```

### Lỗi permission
```
❌ EACCES: permission denied
```
**Giải pháp:**
```bash
# Linux/macOS
sudo chown -R $USER:$USER /data/db

# Hoặc chạy với quyền admin
sudo npm run setup-db
```

## 🔍 Kiểm tra kết nối

### 1. Kiểm tra MongoDB
```bash
# Kết nối MongoDB shell
mongo
# hoặc
mongosh

# Kiểm tra database
use icdayroi
db.products.count()
```

### 2. Kiểm tra API
```bash
# Test API endpoint
curl http://localhost:5000/api/health
curl http://localhost:5000/api/products
```

## 📝 Ghi chú

- Database sẽ được tạo tự động khi chạy script setup
- Dữ liệu cũ sẽ bị xóa khi chạy `setup-db`
- Để giữ dữ liệu cũ, sử dụng `npm run seed`
- Backend server chạy trên port 5000
- Frontend sẽ gọi API từ `http://localhost:5000/api`

## 🆘 Hỗ trợ

Nếu gặp vấn đề, hãy kiểm tra:
1. MongoDB đã được cài đặt và chạy
2. Port 5000 và 27017 không bị sử dụng
3. File config.env có đúng format
4. Node.js version >= 14
