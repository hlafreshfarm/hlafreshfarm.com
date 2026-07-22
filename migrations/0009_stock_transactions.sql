-- Module "Kho hàng" (Nhập kho / Xuất kho / Kiểm kho) — ghi lại lịch sử thay đổi tồn kho thật.
-- HLA FreshFarm chỉ có 1 địa điểm lưu trữ (kho tại xưởng Quảng Trị), không phải chuỗi nhiều kho
-- như ảnh tham chiếu (Kho chính/Kho mát/Kho phụ) — nên không có cột "warehouse" ở đây.
--
-- quantity: số lượng thay đổi CÓ DẤU — dương = tăng tồn kho (nhập), âm = giảm tồn kho (xuất/kiểm kho hụt)
--           luôn thoả stock_after = stock_before + quantity
-- type: 'nhap' (nhập kho — nhận hàng mới) | 'xuat' (xuất kho — dùng cho bán tại quầy/hội chợ, hư hỏng...)
--       | 'kiemke' (kiểm kho — điều chỉnh theo số lượng đếm thực tế, có thể tăng hoặc giảm)
-- created_by: lưu TĨNH tên người thực hiện tại thời điểm tạo (không FK admin_users) để lịch sử
--             không bị mất/rối khi tài khoản đó sau này bị xoá

CREATE TABLE IF NOT EXISTS stock_transactions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL REFERENCES products(id),
  type TEXT NOT NULL,                    -- 'nhap' | 'xuat' | 'kiemke'
  quantity INTEGER NOT NULL,             -- thay đổi có dấu
  stock_before INTEGER NOT NULL,
  stock_after INTEGER NOT NULL,
  note TEXT,
  created_by TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_stock_transactions_product ON stock_transactions(product_id);
CREATE INDEX IF NOT EXISTS idx_stock_transactions_created ON stock_transactions(created_at);

-- Không seed dữ liệu giao dịch mẫu — lịch sử kho bắt đầu trống và chỉ ghi nhận giao dịch thật
-- phát sinh từ khi module này được đưa vào sử dụng (đúng nguyên tắc không dùng dữ liệu giả).
