// Data-access layer cho bảng settings (key-value) — dùng để lưu toàn bộ cấu hình của module
// "Cài đặt" trong Admin Dashboard: thông báo đơn hàng (Resend/Telegram — có từ v2.0), thông tin
// cửa hàng, mạng xã hội, cấu hình kinh doanh, cấu hình vận chuyển (mở rộng ở v2.7.0 — xem
// CHANGELOG). Cho phép Admin đổi trực tiếp qua UI /admin/cai-dat mà không cần deploy lại.
//
// LƯU Ý QUAN TRỌNG (nguyên tắc "không dùng dữ liệu giả"): các key `social_*` mặc định để TRỐNG
// vì HLA FreshFarm chưa xác nhận có Fanpage/Instagram/Zalo/YouTube chính thức nào — KHÔNG tự
// điền link mạng xã hội chưa được xác nhận là thật. Các key `biz_*`/`shipping_*` được lưu thật
// (không phải dữ liệu giả) nhưng CHƯA được nối vào luồng hiển thị/website hoặc tính phí đơn hàng
// công khai ở phiên bản này — xem mục "Chưa hoàn thiện" trong CHANGELOG.md.

export interface SettingsMap {
  // Thông báo đơn hàng — Email (Resend) + Telegram (có từ v2.0/v2.1)
  notification_email: string
  resend_api_key: string
  telegram_bot_token: string
  telegram_chat_id: string

  // Thông tin cửa hàng (tab "Cửa hàng")
  store_name: string
  store_slogan: string
  store_description: string
  store_logo: string
  store_email: string
  store_phone: string
  store_address: string

  // Mạng xã hội (tab "Cửa hàng")
  social_facebook: string
  social_instagram: string
  social_zalo: string
  social_youtube: string

  // Cài đặt kinh doanh (tab "Thông tin chung") — 4 dropdown mang tính hiển thị (xem ghi chú ở
  // Settings.tsx: website hiện chỉ hỗ trợ đúng 1 lựa chọn thật cho mỗi mục, không có hệ thống
  // đa tiền tệ/đa ngôn ngữ thật phía sau) + 4 cờ bật/tắt lưu '1'/'0'
  biz_currency: string
  biz_date_format: string
  biz_language: string
  biz_timezone: string
  biz_show_stock: string
  biz_allow_out_of_stock_order: string
  biz_auto_confirm_order: string
  biz_enable_reviews: string

  // Vận chuyển (tab "Vận chuyển")
  shipping_default_fee: string
  shipping_freeship_threshold: string
}

/** Giá trị mặc định dùng khi 1 key chưa từng được ghi vào DB (an toàn hơn so với để chuỗi rỗng cho các cờ boolean) */
const DEFAULTS: SettingsMap = {
  notification_email: '',
  resend_api_key: '',
  telegram_bot_token: '',
  telegram_chat_id: '',
  store_name: '',
  store_slogan: '',
  store_description: '',
  store_logo: '',
  store_email: '',
  store_phone: '',
  store_address: '',
  social_facebook: '',
  social_instagram: '',
  social_zalo: '',
  social_youtube: '',
  biz_currency: 'VND',
  biz_date_format: 'DD/MM/YYYY',
  biz_language: 'vi',
  biz_timezone: 'Asia/Ho_Chi_Minh',
  biz_show_stock: '0',
  biz_allow_out_of_stock_order: '0',
  biz_auto_confirm_order: '0',
  biz_enable_reviews: '0',
  shipping_default_fee: '',
  shipping_freeship_threshold: ''
}

const KEYS = Object.keys(DEFAULTS) as Array<keyof SettingsMap>

/** Lấy toàn bộ cấu hình (tất cả các key ở trên), trả về giá trị mặc định nếu chưa có dòng nào trong DB */
export async function getSettings(db: D1Database): Promise<SettingsMap> {
  const { results } = await db
    .prepare(`SELECT key, value FROM settings WHERE key IN (${KEYS.map(() => '?').join(',')})`)
    .bind(...KEYS)
    .all<{ key: string; value: string | null }>()

  const map: SettingsMap = { ...DEFAULTS }
  for (const row of results || []) {
    if ((KEYS as string[]).includes(row.key)) {
      map[row.key as keyof SettingsMap] = row.value ?? DEFAULTS[row.key as keyof SettingsMap]
    }
  }
  return map
}

/** Lấy 1 giá trị cấu hình theo key, trả về null nếu chưa có */
export async function getSetting(db: D1Database, key: keyof SettingsMap): Promise<string | null> {
  const row = await db.prepare(`SELECT value FROM settings WHERE key = ?`).bind(key).first<{ value: string | null }>()
  return row?.value ?? null
}

/** Ghi/đè giá trị cấu hình (upsert) */
export async function setSetting(db: D1Database, key: keyof SettingsMap, value: string): Promise<void> {
  await db
    .prepare(
      `INSERT INTO settings (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = CURRENT_TIMESTAMP`
    )
    .bind(key, value)
    .run()
}

/** Ghi nhiều cấu hình cùng lúc (dùng cho các form lưu nhiều field 1 lần — Cửa hàng, Mạng xã hội, Kinh doanh, Vận chuyển) */
export async function setSettings(db: D1Database, entries: Partial<Record<keyof SettingsMap, string>>): Promise<void> {
  for (const [key, value] of Object.entries(entries)) {
    await setSetting(db, key as keyof SettingsMap, value ?? '')
  }
}
