# 🔥 Hướng dẫn thiết lập Firebase Firestore

## 🌟 Tại sao chọn Firebase?

- ✅ **Miễn phí**: 1GB storage, 50K reads/day
- ✅ **Real-time**: Cập nhật dữ liệu real-time
- ✅ **NoSQL**: Linh hoạt, dễ mở rộng
- ✅ **Google Cloud**: Tích hợp với Google services
- ✅ **Offline support**: Hoạt động offline
- ✅ **Security rules**: Bảo mật dữ liệu

## 🚀 Bước 1: Tạo Firebase Project

### 1.1 Đăng ký tài khoản
1. Truy cập: https://console.firebase.google.com/
2. Click **"Create a project"**
3. Nhập tên project: `icdayroi`
4. Chọn **"Enable Google Analytics"** (tùy chọn)
5. Click **"Create project"**

### 1.2 Kích hoạt Firestore
1. Vào **"Firestore Database"** (menu bên trái)
2. Click **"Create database"**
3. Chọn **"Start in test mode"** (cho development)
4. Chọn **location**: `asia-southeast1` (Singapore)
5. Click **"Done"**

## 🔧 Bước 2: Tạo Service Account

### 2.1 Tạo Service Account Key
1. Vào **"Project Settings"** (⚙️ icon)
2. Tab **"Service accounts"**
3. Click **"Generate new private key"**
4. Download file JSON
5. Đổi tên file thành: `firebase-service-account.json`

### 2.2 Cấu hình Backend
1. Copy file `firebase-service-account.json` vào thư mục `backend/config/`
2. **Lưu ý**: Thêm `backend/config/` vào `.gitignore`

## 📝 Bước 3: Cấu hình Backend

### 3.1 Cài đặt dependencies
```bash
cd backend
npm install firebase-admin express-validator
```

### 3.2 Cấu hình Firestore Security Rules
Vào **"Firestore Database"** → **"Rules"** và cập nhật:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Products collection - public read, admin write
    match /products/{productId} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    
    // Orders collection - authenticated users only
    match /orders/{orderId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

### 3.3 Thiết lập database
```bash
npm run setup-firebase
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
curl http://localhost:5000/api/firebase/products

# Lấy danh mục
curl http://localhost:5000/api/firebase/products/categories
```

### 4.2 Kiểm tra trên Firebase Console
1. Vào **"Firestore Database"** → **"Data"**
2. Xem collection **"products"** với 16 sản phẩm
3. Xem collection **"orders"** (sẽ tạo khi có đơn hàng)

## 📊 Cấu trúc Database trên Firestore

### Collections:
- **products**: 16 sản phẩm linh kiện điện tử
- **orders**: Đơn hàng (sẽ tạo khi có đơn hàng)

### Sample Document (products):
```json
{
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
❌ Firebase initialization error
```
**Giải pháp:**
1. Kiểm tra file `firebase-service-account.json`
2. Kiểm tra project ID trong file JSON
3. Kiểm tra Firestore đã được enable

### Lỗi permission
```
❌ Permission denied
```
**Giải pháp:**
1. Kiểm tra Firestore Security Rules
2. Đảm bảo user đã được authenticate
3. Kiểm tra quyền truy cập collection

### Lỗi service account
```
❌ Service account key not found
```
**Giải pháp:**
1. Kiểm tra file `firebase-service-account.json` có tồn tại
2. Kiểm tra đường dẫn file trong code
3. Đảm bảo file có quyền đọc

## 🔐 Bảo mật

### 1. Service Account
- Không commit file `firebase-service-account.json` vào Git
- Sử dụng environment variables trong production
- Rotate service account key định kỳ

### 2. Security Rules
- Cấu hình rules phù hợp với ứng dụng
- Test rules trước khi deploy
- Sử dụng Firebase Auth cho authentication

### 3. API Keys
- Restrict API keys theo domain
- Sử dụng Firebase App Check
- Monitor usage và set up alerts

## 📈 Monitoring & Analytics

### 1. Firebase Console
- Monitor Firestore usage
- Xem query performance
- Theo dõi error rates

### 2. Google Cloud Console
- Monitor resource usage
- Set up billing alerts
- View detailed logs

## 💰 Chi phí

### Free Tier (Spark Plan)
- **Storage**: 1GB
- **Reads**: 50K/day
- **Writes**: 20K/day
- **Deletes**: 20K/day
- **Perfect for**: Development, small projects

### Paid Plans (Blaze Plan)
- **Pay as you go**: $0.18/100K reads
- **Storage**: $0.18/GB/month
- **No limits**: Scale as needed

## 🚀 Deployment

### 1. Heroku
```bash
# Set environment variables
heroku config:set GOOGLE_APPLICATION_CREDENTIALS=./config/firebase-service-account.json

# Deploy
git push heroku main
```

### 2. Vercel/Netlify
- Upload service account file
- Set environment variables
- Deploy frontend

### 3. Google Cloud Run
- Use Google Cloud deployment
- Automatic scaling
- Integrated with Firebase

## 🔄 So sánh Firebase vs MongoDB Atlas

| Tính năng | Firebase | MongoDB Atlas |
|-----------|----------|---------------|
| **Miễn phí** | 1GB storage | 512MB storage |
| **Real-time** | ✅ Native | ❌ Cần setup |
| **Offline** | ✅ Native | ❌ Cần setup |
| **Security** | ✅ Rules | ✅ Network/IP |
| **Scalability** | ✅ Auto | ✅ Manual |
| **Learning curve** | 🟡 Medium | 🟢 Easy |
| **Community** | 🟢 Large | 🟢 Large |

## 📞 Hỗ trợ

### Firebase Support
- **Documentation**: https://firebase.google.com/docs
- **Community**: https://firebase.google.com/community
- **Status Page**: https://status.firebase.google.com/

### Troubleshooting
1. Check Firebase status page
2. Review Firestore security rules
3. Verify service account permissions
4. Test with Firebase console

## ✅ Checklist

- [ ] Tạo Firebase project
- [ ] Enable Firestore Database
- [ ] Tạo service account key
- [ ] Download firebase-service-account.json
- [ ] Cài đặt firebase-admin
- [ ] Cấu hình security rules
- [ ] Chạy setup-firebase
- [ ] Test API endpoints
- [ ] Verify data trên Firebase console

## 🎯 Kết quả

- 🔥 Database online trên Firebase Firestore
- 📊 16 sản phẩm linh kiện điện tử
- 🔄 Real-time updates
- 💾 Offline support
- 📈 Google Cloud integration
- 🔐 Security rules
