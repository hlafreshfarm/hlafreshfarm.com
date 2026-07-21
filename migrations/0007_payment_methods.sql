-- Bảng phương thức thanh toán — cho phép Admin Thêm/Sửa/Xóa và Ẩn/Hiện từng phương thức
-- ngay trên UI (/admin/phuong-thuc-thanh-toan), thay cho việc hardcode "COD" + "Chuyển khoản
-- ngân hàng SHB" cố định trong code như trước đây.
--
-- code            : mã định danh duy nhất, được lưu vào orders.payment_method (giữ nguyên 'cod' và
--                    'bank_transfer' để tương thích với đơn hàng cũ đã có trong hệ thống)
-- show_bank_info  : = 1 nếu phương thức này cần hiển thị khối "Thông tin chuyển khoản" (ngân hàng/
--                    số tài khoản/chủ tài khoản) cho khách khi chọn — cho phép Admin tạo thêm nhiều
--                    phương thức chuyển khoản khác nhau (ví dụ nhiều ngân hàng) nếu cần trong tương lai
-- is_active       : = 0 nghĩa là Admin đã "ẩn" — phương thức không hiển thị cho khách trên website,
--                    nhưng vẫn giữ lại lịch sử đơn hàng cũ đã dùng phương thức này
CREATE TABLE IF NOT EXISTS payment_methods (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  icon TEXT NOT NULL DEFAULT 'fa-wallet',
  show_bank_info INTEGER NOT NULL DEFAULT 0,
  bank_name TEXT,
  bank_account_number TEXT,
  bank_account_holder TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Seed 2 phương thức đang dùng thật trên website (dữ liệu chuyển khoản lấy đúng từ cấu hình hiện tại
-- trong src/components/Layout.tsx — sau migration này, Admin có thể đổi trực tiếp qua UI):
INSERT OR IGNORE INTO payment_methods
  (code, name, description, icon, show_bank_info, bank_name, bank_account_number, bank_account_holder, is_active, sort_order)
VALUES
  ('cod', 'Thanh toán khi nhận hàng (COD)', 'Trả tiền mặt cho shipper khi nhận hàng', 'fa-money-bill-wave', 0, NULL, NULL, NULL, 1, 1),
  ('bank_transfer', 'Chuyển khoản ngân hàng', 'Chuyển khoản trước, chúng tôi xác nhận và giao hàng', 'fa-university', 1, 'Ngân hàng SHB', '99999999', 'Phạm Thanh Thiệu', 1, 2);
