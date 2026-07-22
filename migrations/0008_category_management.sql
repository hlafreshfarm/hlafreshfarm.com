-- Mở rộng bảng categories để hỗ trợ module "Danh mục" trong Admin Dashboard (v2.5.6):
-- description: mô tả ngắn hiển thị trong bảng quản lý danh mục
-- is_active: bật/tắt hiển thị danh mục (và toàn bộ sản phẩm thuộc danh mục) trên trang công khai /products
--            (ẩn khỏi site công khai nhưng không xóa dữ liệu, giống cơ chế is_active của products)

ALTER TABLE categories ADD COLUMN description TEXT;
ALTER TABLE categories ADD COLUMN is_active INTEGER NOT NULL DEFAULT 1;

-- Seed mô tả thật cho 3 danh mục hiện có, đúng ngành hàng HLA FreshFarm (không dùng mô tả rau củ quả giả)
UPDATE categories SET description = 'Nhang thơm tự nhiên từ rễ Vetiver Quảng Bình, ít khói, dùng cho thờ cúng, thiền, yoga và thanh tẩy không gian.' WHERE slug = 'nhang-thom';
UPDATE categories SET description = 'Nụ hương thảo mộc, trầm và Vetiver dạng nụ, đốt tiện lợi, phù hợp thiền định, yoga, spa và thanh lọc không gian sống.' WHERE slug = 'nu-huong-thao-moc';
UPDATE categories SET description = 'Đặc sản quê hương Quảng Bình: hồng treo gió, khoai deo — 100% tự nhiên, làm thủ công, không đường, không chất bảo quản.' WHERE slug = 'dac-san-que';
