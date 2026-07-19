-- Bảng cấu hình chung (key-value), dùng cho cấu hình gửi email thông báo đơn hàng (Resend API key, email nhận thông báo)
-- Quản lý qua UI /admin/cai-dat — KHÔNG lưu secret trong file migration này.

CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Giá trị mặc định: email nhận thông báo đơn hàng mới (có thể đổi qua UI /admin/cai-dat)
INSERT OR IGNORE INTO settings (key, value) VALUES ('notification_email', 'hlafreshfarm@gmail.com');
-- resend_api_key để trống mặc định — admin nhập/đổi qua UI /admin/cai-dat (không hardcode secret trong migration)
INSERT OR IGNORE INTO settings (key, value) VALUES ('resend_api_key', '');
