# 03. Database Design

## 1. Nguyên tắc thiết kế

VTGO Platform được thiết kế để hỗ trợ nhiều dịch vụ địa phương, bắt đầu từ module thuê xe.

Sprint 1 tập trung vào:

- Xe máy
- Ô tô
- Gửi yêu cầu thuê xe

Database phải đủ linh hoạt để sau này mở rộng sang:

- Homestay
- Coffee
- Tour
- SUP
- Voucher
- Dịch vụ địa phương khác

---

## 2. Các bảng chính trong Sprint 1

```text
users
vehicles
vehicle_images
bookings
reviews