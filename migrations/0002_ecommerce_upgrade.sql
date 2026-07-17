-- Nâng cấp lên website bán hàng: danh mục, sản phẩm (D1), tài khoản quản trị, session, phương thức thanh toán

-- Danh mục sản phẩm
CREATE TABLE IF NOT EXISTS categories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- Sản phẩm (nguồn dữ liệu chính, admin có thể sửa giá/mô tả/ảnh/bật-tắt hiển thị)
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id),
  name TEXT NOT NULL,
  short_desc TEXT,
  image TEXT,
  badge TEXT,
  features TEXT,               -- JSON array dạng chuỗi, ví dụ: ["100% Vetiver","Ít khói"]
  price_original INTEGER NOT NULL DEFAULT 0,
  price_sale INTEGER NOT NULL DEFAULT 0,
  unit TEXT,
  theme TEXT,                  -- css theme class dùng cho trang chi tiết có sẵn (nếu có)
  icon TEXT,
  is_active INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tài khoản quản trị / nhân viên
CREATE TABLE IF NOT EXISTS admin_users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT,
  role TEXT NOT NULL DEFAULT 'staff',   -- 'admin' | 'staff'
  is_active INTEGER NOT NULL DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Session đăng nhập (lưu server-side vì Workers không có bộ nhớ dùng chung giữa các request)
CREATE TABLE IF NOT EXISTS sessions (
  id TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES admin_users(id),
  expires_at DATETIME NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Thêm phương thức thanh toán cho đơn hàng
ALTER TABLE orders ADD COLUMN payment_method TEXT NOT NULL DEFAULT 'cod'; -- 'cod' | 'bank_transfer'

-- Chuẩn hoá lại trạng thái đơn hàng cũ (nếu có) sang workflow mới
UPDATE orders SET status = 'moi' WHERE status = 'new';

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_active ON products(is_active);
CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires_at);
