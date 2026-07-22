-- Module "Khuyến mãi" — bảng chiến dịch khuyến mãi/mã giảm giá cho HLA FreshFarm.
--
-- Thiết kế quan trọng (đọc kỹ trước khi sửa code liên quan trong db-promotions.ts):
--
-- 1) code: mã khách nhập lúc đặt hàng (ví dụ "FREESHIP300"), viết hoa, duy nhất. KHÔNG cho sửa
--    sau khi tạo (giống quy ước `payment_methods.code`) để không bao giờ làm lệch lịch sử đơn hàng
--    đã dùng mã này (orders.promotion_code lưu đúng chuỗi code tại thời điểm đặt hàng).
--
-- 2) type: 5 loại khớp đúng ảnh giao diện tham chiếu, nhưng KHÔNG phải loại nào cũng có tác động
--    giá thật khi checkout — vì HLA FreshFarm chưa có các hạ tầng tương ứng trong hệ thống:
--      - 'freeship'  : hệ thống HIỆN TẠI KHÔNG thu phí vận chuyển riêng (giao hàng đã miễn phí từ
--                      trước, xem nội dung trang /products), nên mã loại này giảm giá = 0đ khi áp
--                      dụng — chỉ dùng để THEO DÕI lượt sử dụng/gắn nhãn marketing "miễn phí vận
--                      chuyển", không bịa ra một khoản phí ship giả để "giảm"
--      - 'percent'   : giảm theo % trên tổng tiền (hoặc tổng tiền của danh mục áp dụng), có thể
--                      giới hạn số tiền giảm tối đa qua max_discount_amount
--      - 'amount'    : giảm số tiền cố định (VNĐ)
--      - 'combo'     : về bản chất tính giống 'percent' (dùng chung cột value = % giảm) — chỉ khác
--                      nhãn hiển thị, dành cho các chiến dịch marketing dạng "Combo tiết kiệm"
--      - 'points'    : hệ thống CHƯA có sổ tích điểm/loyalty ledger cho khách hàng, nên loại này
--                      KHÔNG có tác động giá khi checkout (giảm giá luôn = 0đ) — chỉ là mục chiến
--                      dịch mang tính thông tin/marketing, y hệt cách "Lợi nhuận ước tính" ở module
--                      Báo cáo được ghi rõ nhãn ước tính thay vì bịa ra một hệ thống chưa tồn tại
--
-- 3) applies_to_category_id: NULL = áp dụng toàn bộ sản phẩm; nếu có giá trị, mã chỉ được áp dụng
--    và TÍNH GIẢM GIÁ trên phần tiền hàng thuộc danh mục đó trong đơn (không giảm toàn đơn) — dùng
--    3 danh mục thật của HLA FreshFarm, không dùng danh mục rau củ giả như ảnh tham khảo.
--
-- 4) min_order_amount: đơn hàng (hoặc phần tiền hàng thuộc danh mục áp dụng) phải đạt tối thiểu
--    số tiền này mới được áp mã — ví dụ "Giảm 50k cho đơn từ 500k".
--
-- 5) used_count: số lần mã ĐÃ THỰC SỰ được dùng trong đơn hàng thật (tăng tại thời điểm tạo đơn ở
--    routes/order.ts, KHÔNG bịa số liệu sẵn — bắt đầu từ 0 cho mọi mã mới tạo).
--
-- 6) is_active: Admin tự tắt/mở thủ công, độc lập với start_date/end_date — nếu tắt tay thì trạng
--    thái hiển thị luôn là "Đã kết thúc" dù còn trong khoảng thời gian hiệu lực (xem
--    computePromotionStatus() trong db-promotions.ts).
CREATE TABLE IF NOT EXISTS promotions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  type TEXT NOT NULL DEFAULT 'percent', -- 'freeship' | 'percent' | 'amount' | 'combo' | 'points'
  value REAL NOT NULL DEFAULT 0,
  min_order_amount INTEGER NOT NULL DEFAULT 0,
  max_discount_amount INTEGER,
  applies_to_category_id INTEGER REFERENCES categories(id),
  start_date TEXT NOT NULL,
  end_date TEXT NOT NULL,
  usage_limit INTEGER,
  used_count INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1,
  image TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_promotions_code ON promotions(code);
CREATE INDEX IF NOT EXISTS idx_promotions_dates ON promotions(start_date, end_date);

-- Mở rộng bảng orders để ghi lại việc dùng mã khuyến mãi (nếu có) — cho phép tính doanh thu/lượt
-- dùng THẬT từ dữ liệu đơn hàng thay vì bịa số liệu tĩnh:
--   promotion_code   : mã đã dùng cho đơn này (NULL nếu không dùng mã)
--   discount_amount  : số tiền đã giảm nhờ mã đó (đã được trừ sẵn vào orders.total_amount —
--                      total_amount luôn phản ánh đúng số tiền cuối cùng khách phải trả)
ALTER TABLE orders ADD COLUMN promotion_code TEXT;
ALTER TABLE orders ADD COLUMN discount_amount INTEGER NOT NULL DEFAULT 0;

CREATE INDEX IF NOT EXISTS idx_orders_promotion_code ON orders(promotion_code);
