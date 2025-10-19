# 🚀 Hướng dẫn nhanh MongoDB Atlas

## ⚡ Thiết lập trong 5 phút

### 1️⃣ Tạo tài khoản Atlas
1. Truy cập: https://www.mongodb.com/atlas
2. Click **"Try Free"** → Đăng ký
3. Tạo cluster **FREE** (M0)

### 2️⃣ Cấu hình Database
1. **Database Access** → Add User:
   - Username: `icdayroi_user`
   - Password: `icdayroi2024!`

2. **Network Access** → Add IP:
   - Chọn **"Allow Access from Anywhere"**

3. **Database** → Connect → Connect your application:
   - Copy connection string

### 3️⃣ Cập nhật Backend
Mở `backend/config.env` và uncomment dòng Atlas:

```env
MONGODB_URI=mongodb+srv://icdayroi_user:icdayroi2024!@cluster0.xxxxx.mongodb.net/icdayroi?retryWrites=true&w=majority
```

**Thay `xxxxx` bằng cluster ID thực tế**

### 4️⃣ Chạy setup
```bash
cd backend
npm run setup-atlas
npm run dev
```

### 5️⃣ Test
```bash
curl http://localhost:5000/api/products
```

## ✅ Xong! Database online đã sẵn sàng

- 🌐 Truy cập từ mọi nơi
- 💾 512MB miễn phí
- 🔄 Backup tự động
- 📊 Dashboard quản lý

## 🆘 Cần giúp đỡ?

Xem file `MONGODB_ATLAS_SETUP.md` để biết chi tiết!
