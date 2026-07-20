-- Thêm theo dõi tồn kho cơ bản cho sản phẩm, phục vụ widget "Sản phẩm sắp hết hàng" trên Dashboard.
-- stock_quantity: số lượng hiện có trong kho
-- stock_min: ngưỡng tối thiểu, khi stock_quantity <= stock_min thì coi là sắp hết / cần nhập thêm

ALTER TABLE products ADD COLUMN stock_quantity INTEGER NOT NULL DEFAULT 50;
ALTER TABLE products ADD COLUMN stock_min INTEGER NOT NULL DEFAULT 10;

-- Seed số liệu tồn kho ban đầu cho 6 sản phẩm hiện có (dữ liệu minh hoạ hợp lý, admin có thể sửa lại
-- trong màn "Sửa sản phẩm" sau khi migration chạy xong)
UPDATE products SET stock_quantity = 18, stock_min = 20 WHERE sku = 'HLA-INC-VETIVER-STD';   -- sắp hết
UPDATE products SET stock_quantity = 8,  stock_min = 15 WHERE sku = 'HLA-CON-VETIVER-STD';   -- sắp hết
UPDATE products SET stock_quantity = 45, stock_min = 15 WHERE sku = 'HLA-CON-HERBAL-STD';    -- đủ hàng
UPDATE products SET stock_quantity = 12, stock_min = 15 WHERE sku = 'HLA-CON-AGARWOOD-STD';  -- thấp
UPDATE products SET stock_quantity = 60, stock_min = 20 WHERE sku = 'HLA-DRY-PERSIMMON-STD';  -- đủ hàng
UPDATE products SET stock_quantity = 5,  stock_min = 10 WHERE sku = 'HLA-DRY-SWEETPOTATO-STD'; -- sắp hết
