-- Mở rộng bảng settings (key-value, đã tạo ở migration 0004) cho module "Cài đặt" phiên bản mới
-- (nhiều tab: Thông tin chung / Cửa hàng / Vận chuyển) — xem src/lib/db-settings.ts.
--
-- Giá trị mặc định của store_name/store_email/store_phone/store_address lấy ĐÚNG theo dữ liệu
-- thật đang hiển thị công khai trên website (src/components/Layout.tsx: SITE_NAME/SITE_EMAIL/
-- SITE_PHONE/SITE_ADDRESS) — để 2 nơi không bị lệch thông tin ngay từ đầu. store_slogan lấy đúng
-- câu đang dùng ở thẻ quảng cáo cuối sidebar Admin (AdminLayout.tsx) — không phải câu bịa mới.
--
-- social_facebook/social_instagram/social_zalo/social_youtube: để TRỐNG mặc định — HLA FreshFarm
-- chưa xác nhận có các trang mạng xã hội chính thức nào, không tự điền link chưa xác thực.
--
-- biz_show_stock/biz_allow_out_of_stock_order/biz_auto_confirm_order/biz_enable_reviews: lưu '1'/'0'.
-- shipping_default_fee/shipping_freeship_threshold: để TRỐNG mặc định — HLA FreshFarm hiện giao
-- hàng thoả thuận trực tiếp với khách (không có bảng giá ship cố định), admin có thể tự điền khi
-- có chính sách chính thức; chưa nối vào tính tiền đơn hàng công khai ở phiên bản này.

INSERT OR IGNORE INTO settings (key, value) VALUES ('store_name', 'HLA FreshFarm');
INSERT OR IGNORE INTO settings (key, value) VALUES ('store_slogan', 'Nông sản sạch cho cuộc sống xanh');
INSERT OR IGNORE INTO settings (key, value) VALUES ('store_description', 'HLA FreshFarm chuyên Vetiver và nông sản sạch từ Quảng Bình. Sản phẩm 100% tự nhiên, thủ công truyền thống, không hóa chất, an toàn cho sức khỏe và không gian sống.');
INSERT OR IGNORE INTO settings (key, value) VALUES ('store_logo', '');
INSERT OR IGNORE INTO settings (key, value) VALUES ('store_email', 'info@hlafreshfarm.com');
INSERT OR IGNORE INTO settings (key, value) VALUES ('store_phone', '0972 726 829');
INSERT OR IGNORE INTO settings (key, value) VALUES ('store_address', 'Xóm 02, Hà Thiệp, Quảng Ninh, Quảng Trị');

INSERT OR IGNORE INTO settings (key, value) VALUES ('social_facebook', '');
INSERT OR IGNORE INTO settings (key, value) VALUES ('social_instagram', '');
INSERT OR IGNORE INTO settings (key, value) VALUES ('social_zalo', '');
INSERT OR IGNORE INTO settings (key, value) VALUES ('social_youtube', '');

INSERT OR IGNORE INTO settings (key, value) VALUES ('biz_currency', 'VND');
INSERT OR IGNORE INTO settings (key, value) VALUES ('biz_date_format', 'DD/MM/YYYY');
INSERT OR IGNORE INTO settings (key, value) VALUES ('biz_language', 'vi');
INSERT OR IGNORE INTO settings (key, value) VALUES ('biz_timezone', 'Asia/Ho_Chi_Minh');
INSERT OR IGNORE INTO settings (key, value) VALUES ('biz_show_stock', '0');
INSERT OR IGNORE INTO settings (key, value) VALUES ('biz_allow_out_of_stock_order', '0');
INSERT OR IGNORE INTO settings (key, value) VALUES ('biz_auto_confirm_order', '0');
INSERT OR IGNORE INTO settings (key, value) VALUES ('biz_enable_reviews', '0');

INSERT OR IGNORE INTO settings (key, value) VALUES ('shipping_default_fee', '');
INSERT OR IGNORE INTO settings (key, value) VALUES ('shipping_freeship_threshold', '');
