-- Bổ sung 2 key cấu hình Telegram vào bảng settings (đã tạo ở migration 0004):
--   telegram_bot_token  : token của Telegram Bot (lấy từ @BotFather)
--   telegram_chat_id    : ID của Group/Channel Telegram nhận thông báo (gồm cả Admin + Nhân viên)
-- Quản lý qua UI /admin/cai-dat — KHÔNG lưu secret trong file migration này, để trống mặc định.

INSERT OR IGNORE INTO settings (key, value) VALUES ('telegram_bot_token', '');
INSERT OR IGNORE INTO settings (key, value) VALUES ('telegram_chat_id', '');
