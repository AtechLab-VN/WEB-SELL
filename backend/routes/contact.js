const express = require('express');
const router = express.Router();
const { contactService } = require('../services/firebaseContact');
const { body, validationResult } = require('express-validator');

// GET /api/contact - Lấy thông tin liên hệ
router.get('/', async (req, res) => {
  try {
    const contactInfo = await contactService.getContactInfo();
    
    res.json({
      success: true,
      data: contactInfo
    });
  } catch (error) {
    console.error('Error fetching contact info:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi lấy thông tin liên hệ'
    });
  }
});

// PUT /api/contact - Cập nhật thông tin liên hệ (Admin only)
router.put('/', [
  body('companyName').notEmpty().withMessage('Tên công ty là bắt buộc'),
  body('email').isEmail().withMessage('Email không hợp lệ'),
  body('phone').notEmpty().withMessage('Số điện thoại là bắt buộc'),
  body('address.street').notEmpty().withMessage('Địa chỉ đường là bắt buộc'),
  body('address.ward').notEmpty().withMessage('Phường/xã là bắt buộc'),
  body('address.district').notEmpty().withMessage('Quận/huyện là bắt buộc'),
  body('address.city').notEmpty().withMessage('Thành phố là bắt buộc'),
  body('address.postalCode').notEmpty().withMessage('Mã bưu điện là bắt buộc'),
  body('description').notEmpty().withMessage('Mô tả công ty là bắt buộc')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Dữ liệu không hợp lệ',
        errors: errors.array()
      });
    }
    
    const contactInfo = await contactService.updateContactInfo(req.body);
    
    res.json({
      success: true,
      message: 'Cập nhật thông tin liên hệ thành công',
      data: contactInfo
    });
  } catch (error) {
    console.error('Error updating contact info:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi cập nhật thông tin liên hệ'
    });
  }
});

// POST /api/contact/init - Tạo thông tin liên hệ ban đầu (Admin only)
router.post('/init', async (req, res) => {
  try {
    const contactInfo = await contactService.createInitialContact();
    
    res.status(201).json({
      success: true,
      message: 'Tạo thông tin liên hệ ban đầu thành công',
      data: contactInfo
    });
  } catch (error) {
    console.error('Error creating initial contact:', error);
    res.status(500).json({
      success: false,
      message: 'Lỗi server khi tạo thông tin liên hệ ban đầu'
    });
  }
});

module.exports = router;
