# 🔥 Hướng dẫn nhanh Firebase Firestore

## ⚡ Thiết lập trong 5 phút

### 1️⃣ Tạo Firebase Project
1. Truy cập: https://console.firebase.google.com/
2. Click **"Create a project"** → Nhập tên: `icdayroi`
3. Enable **"Google Analytics"** (tùy chọn)
4. Click **"Create project"**

### 2️⃣ Kích hoạt Firestore
1. Vào **"Firestore Database"** → **"Create database"**
2. Chọn **"Start in test mode"**
3. Chọn **location**: `asia-southeast1` (Singapore)
4. Click **"Done"**

### 3️⃣ Tạo Service Account
1. Vào **"Project Settings"** (⚙️) → **"Service accounts"**
2. Click **"Generate new private key"**
3. Download file JSON
4. Đổi tên thành: `firebase-service-account.json`
5. Copy vào thư mục `backend/config/`

### 4️⃣ Cài đặt Backend
```bash
cd backend
npm install firebase-admin
npm run setup-firebase
npm run dev
```

### 5️⃣ Test
```bash
curl http://localhost:5000/api/firebase/products
```

## ✅ Xong! Firebase Firestore đã sẵn sàng

- 🔥 Real-time database
- 💾 1GB miễn phí
- 🔄 Offline support
- 📊 Google Cloud integration
- 🔐 Security rules

## 🆘 Cần giúp đỡ?

Xem file `FIREBASE_SETUP.md` để biết chi tiết!

## 🔄 So sánh nhanh

| Database | Miễn phí | Real-time | Offline | Setup |
|----------|----------|-----------|---------|-------|
| **Firebase** | 1GB | ✅ | ✅ | 🟡 Medium |
| **MongoDB Atlas** | 512MB | ❌ | ❌ | 🟢 Easy |

## 🎯 Kết quả

- 🔥 Database online trên Firebase Firestore
- 📊 16 sản phẩm linh kiện điện tử
- 🔄 Real-time updates
- 💾 Offline support
- 📈 Google Cloud integration
