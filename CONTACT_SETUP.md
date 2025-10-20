# Hướng dẫn cấu hình Form Liên hệ

## Đã hoàn thành:
✅ Bỏ phần giới thiệu khỏi navigation và routing
✅ Tạo form liên hệ với các trường: tên, email, số điện thoại, chủ đề, nội dung
✅ Thiết lập service gửi email (nodemailer)
✅ Thiết lập thông báo Zalo khi có form liên hệ mới
✅ Tạo API endpoint để xử lý form liên hệ
✅ Lấy địa chỉ email từ database để gửi thông báo

## Cấu hình cần thiết:

### 1. Cấu hình Email (Gmail)
Tạo file `.env` trong thư mục `backend/` với nội dung:

```env
# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

**Lưu ý:** 
- Sử dụng App Password thay vì mật khẩu thường
- Bật 2FA trên Gmail trước khi tạo App Password
- Hướng dẫn tạo App Password: https://support.google.com/accounts/answer/185833

### 2. Cấu hình Zalo (Tùy chọn)
Thêm vào file `.env`:

```env
# Zalo Configuration (Optional)
ZALO_WEBHOOK_URL=https://hooks.zalo.me/your-webhook-url
ZALO_ACCESS_TOKEN=your-zalo-access-token
ZALO_USER_ID=your-zalo-user-id
```

### 3. Cập nhật email trong database
Email admin sẽ được lấy từ database (Firebase). Để cập nhật:

1. Truy cập Firebase Console
2. Vào collection `contact` > document `main`
3. Cập nhật trường `email` với địa chỉ email của bạn

## Tính năng đã được thêm:

### Frontend:
- Form liên hệ với validation
- Giao diện đẹp và responsive
- Thông báo toast khi gửi thành công/thất bại

### Backend:
- API endpoint `/api/contact/submit`
- Gửi email thông báo cho admin
- Gửi email tự động phản hồi cho khách hàng
- Thông báo Zalo (nếu được cấu hình)
- Validation dữ liệu đầu vào

### Email Templates:
- Email thông báo cho admin với thông tin chi tiết
- Email tự động phản hồi cho khách hàng

## Cách sử dụng:

1. Khách hàng điền form liên hệ
2. Hệ thống gửi email thông báo cho admin
3. Hệ thống gửi email tự động phản hồi cho khách hàng
4. Hệ thống gửi thông báo Zalo (nếu được cấu hình)

## Lưu ý:
- Tất cả các service (email, Zalo) đều có error handling
- Nếu một service lỗi, các service khác vẫn hoạt động bình thường
- Form sẽ luôn trả về thành công nếu dữ liệu hợp lệ
