# Hướng dẫn thiết lập MongoDB Atlas (Database Online)

## 🌐 Tại sao sử dụng MongoDB Atlas?

- ✅ **Miễn phí**: 512MB storage miễn phí
- ✅ **Không cần cài đặt**: Chạy trên cloud
- ✅ **Truy cập mọi nơi**: Từ bất kỳ đâu
- ✅ **Backup tự động**: Dữ liệu được bảo vệ
- ✅ **Scalable**: Dễ dàng mở rộng

## 🚀 Bước 1: Tạo tài khoản MongoDB Atlas

### 1.1 Đăng ký tài khoản
1. Truy cập: https://www.mongodb.com/atlas
2. Click **"Try Free"**
3. Điền thông tin đăng ký
4. Xác thực email

### 1.2 Tạo cluster
1. Chọn **"Build a Database"**
2. Chọn **"FREE"** (M0 Sandbox)
3. Chọn **Provider**: AWS
4. Chọn **Region**: Singapore (gần Việt Nam nhất)
5. Click **"Create"**

## 🔧 Bước 2: Cấu hình Database

### 2.1 Tạo Database User
1. Vào **"Database Access"** (menu bên trái)
2. Click **"Add New Database User"**
3. Chọn **"Password"** authentication
4. Nhập username: `icdayroi_user`
5. Nhập password: `icdayroi2024!` (hoặc password mạnh khác)
6. Click **"Add User"**

### 2.2 Whitelist IP Address
1. Vào **"Network Access"** (menu bên trái)
2. Click **"Add IP Address"**
3. Chọn **"Allow Access from Anywhere"** (0.0.0.0/0)
4. Click **"Confirm"**

### 2.3 Lấy Connection String
1. Vào **"Database"** (menu bên trái)
2. Click **"Connect"** trên cluster
3. Chọn **"Connect your application"**
4. Chọn **"Node.js"** và version **"4.1 or later"**
5. Copy connection string

## 📝 Bước 3: Cấu hình Backend

### 3.1 Cập nhật config.env
Mở file `backend/config.env` và thay thế:

```env
PORT=5000
MONGODB_URI=mongodb+srv://icdayroi_user:icdayroi2024!@cluster0.xxxxx.mongodb.net/icdayroi?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here_icdayroi_2024
NODE_ENV=development
```

**Lưu ý**: Thay `xxxxx` bằng cluster ID thực tế của bạn.

### 3.2 Thiết lập database
```bash
cd backend
npm run setup-atlas
```

### 3.3 Kiểm tra kết nối
```bash
npm run check-db
```

### 3.4 Chạy server
```bash
npm run dev
```

## 🔍 Bước 4: Kiểm tra kết nối

### 4.1 Test API endpoints
```bash
# Health check
curl http://localhost:5000/api/health

# Lấy danh sách sản phẩm
curl http://localhost:5000/api/products

# Lấy danh mục
curl http://localhost:5000/api/products/categories
```

### 4.2 Kiểm tra trên Atlas Dashboard
1. Vào **"Database"** → **"Browse Collections"**
2. Chọn database **"icdayroi"**
3. Xem collection **"products"** với 16 sản phẩm

## 📊 Cấu trúc Database trên Atlas

### Database: `icdayroi`
### Collections:
- **products**: 16 sản phẩm linh kiện điện tử
- **orders**: Đơn hàng (sẽ tạo khi có đơn hàng)

### Sample Document:
```json
{
  "_id": "ObjectId(...)",
  "name": "Arduino MEGA2560 R3 Atmega16u2 (kèm cáp)",
  "price": 335000,
  "description": "Arduino MEGA2560 R3 với 54 chân digital I/O...",
  "image": "https://images.unsplash.com/...",
  "category": "Arduino",
  "stock": 50,
  "isActive": true,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

## 🚨 Xử lý lỗi thường gặp

### Lỗi kết nối
```
❌ MongoNetworkError: failed to connect to server
```
**Giải pháp:**
1. Kiểm tra IP address đã được whitelist
2. Kiểm tra username/password
3. Kiểm tra connection string

### Lỗi authentication
```
❌ Authentication failed
```
**Giải pháp:**
1. Kiểm tra username/password trong Atlas
2. Đảm bảo user có quyền read/write
3. Kiểm tra database name trong connection string

### Lỗi timeout
```
❌ Server selection timeout
```
**Giải pháp:**
1. Kiểm tra kết nối internet
2. Thử thay đổi region gần hơn
3. Kiểm tra firewall/proxy

## 🔐 Bảo mật

### 1. Environment Variables
- Không commit file `.env` vào Git
- Sử dụng biến môi trường trong production
- Rotate password định kỳ

### 2. Network Access
- Chỉ whitelist IP cần thiết
- Sử dụng VPC peering cho production
- Bật encryption in transit

### 3. Database User
- Tạo user riêng cho từng ứng dụng
- Chỉ cấp quyền cần thiết
- Sử dụng password mạnh

## 📈 Monitoring & Analytics

### 1. Atlas Dashboard
- Monitor performance metrics
- Xem query performance
- Theo dõi storage usage

### 2. Alerts
- Set up alerts cho slow queries
- Monitor connection count
- Track error rates

## 💰 Chi phí

### Free Tier (M0)
- **Storage**: 512MB
- **Connections**: 100 concurrent
- **Backup**: 2GB
- **Perfect for**: Development, small projects

### Paid Plans
- **M2**: $9/month - 2GB storage
- **M5**: $25/month - 5GB storage
- **M10**: $57/month - 10GB storage

## 🚀 Deployment

### 1. Heroku
```bash
# Set environment variable
heroku config:set MONGODB_URI=mongodb+srv://...

# Deploy
git push heroku main
```

### 2. Vercel/Netlify
- Set environment variable trong dashboard
- Deploy frontend
- Backend deploy riêng

### 3. DigitalOcean/AWS
- Set environment variable
- Use PM2 for process management
- Set up reverse proxy

## 📞 Hỗ trợ

### MongoDB Atlas Support
- **Community Forum**: https://community.mongodb.com/
- **Documentation**: https://docs.atlas.mongodb.com/
- **Status Page**: https://status.cloud.mongodb.com/

### Troubleshooting
1. Check Atlas status page
2. Review connection string format
3. Verify network access settings
4. Test with MongoDB Compass

## ✅ Checklist

- [ ] Tạo tài khoản MongoDB Atlas
- [ ] Tạo cluster M0 (Free)
- [ ] Tạo database user
- [ ] Whitelist IP address
- [ ] Lấy connection string
- [ ] Cập nhật config.env
- [ ] Chạy setup-atlas
- [ ] Test API endpoints
- [ ] Verify data trên Atlas dashboard
