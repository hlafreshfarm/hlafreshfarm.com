// Data-access layer cho bảng settings (key-value) — dùng để lưu cấu hình gửi thông báo đơn hàng
// (Resend API key, email nhận thông báo, Telegram Bot Token + Chat ID). Cho phép Admin đổi trực tiếp
// qua UI /admin/cai-dat mà không cần deploy lại hoặc dùng wrangler secret — vì các giá trị này có thể
// cần đổi thường xuyên.

export interface SettingsMap {
  notification_email: string
  resend_api_key: string
  telegram_bot_token: string
  telegram_chat_id: string
}

const KEYS: Array<keyof SettingsMap> = [
  'notification_email',
  'resend_api_key',
  'telegram_bot_token',
  'telegram_chat_id'
]

/** Lấy toàn bộ cấu hình liên quan tới thông báo (email + Telegram), trả về giá trị rỗng nếu chưa có dòng nào */
export async function getSettings(db: D1Database): Promise<SettingsMap> {
  const { results } = await db
    .prepare(`SELECT key, value FROM settings WHERE key IN (${KEYS.map(() => '?').join(',')})`)
    .bind(...KEYS)
    .all<{ key: string; value: string | null }>()

  const map: SettingsMap = {
    notification_email: '',
    resend_api_key: '',
    telegram_bot_token: '',
    telegram_chat_id: ''
  }
  for (const row of results || []) {
    if ((KEYS as string[]).includes(row.key)) {
      map[row.key as keyof SettingsMap] = row.value || ''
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
