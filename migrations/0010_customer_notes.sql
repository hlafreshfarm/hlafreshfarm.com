-- Ghi chú nội bộ cho khách hàng (module "Khách hàng" — trang hồ sơ khách hàng).
--
-- Khách hàng không có bảng riêng (suy ra từ orders.phone — xem db-customers.ts), nên bảng
-- ghi chú này cũng dùng SỐ ĐIỆN THOẠI làm khoá chính, tách biệt hoàn toàn khỏi đơn hàng:
-- đây là ghi chú NỘI BỘ của nhân viên/admin về khách hàng (VD: thói quen mua hàng, lưu ý
-- giao hàng...), không phải dữ liệu của khách và không ảnh hưởng tới đơn hàng.

CREATE TABLE IF NOT EXISTS customer_notes (
  phone TEXT PRIMARY KEY,
  note TEXT NOT NULL DEFAULT '',
  updated_by TEXT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Không seed ghi chú mẫu — bảng bắt đầu trống, chỉ lưu ghi chú thật do admin/nhân viên nhập.
