// Data-access layer cho Phương thức thanh toán — cho phép Admin Thêm/Sửa/Xóa và Ẩn/Hiện
// từng phương thức trực tiếp trên UI (/admin/phuong-thuc-thanh-toan), thay cho việc hardcode
// "COD" + "Chuyển khoản ngân hàng SHB" cố định trong code như trước v2.5.0.

export interface PaymentMethod {
  id: number
  code: string
  name: string
  description: string | null
  icon: string
  show_bank_info: number
  bank_name: string | null
  bank_account_number: string | null
  bank_account_holder: string | null
  is_active: number
  sort_order: number
  created_at: string
  updated_at: string
}

/** Lấy tất cả phương thức thanh toán (kể cả đang ẩn), dùng cho trang quản trị */
export async function listAllPaymentMethods(db: D1Database): Promise<PaymentMethod[]> {
  const { results } = await db
    .prepare(`SELECT * FROM payment_methods ORDER BY sort_order ASC, id ASC`)
    .all<PaymentMethod>()
  return results || []
}

/** Lấy các phương thức đang hiển thị (is_active = 1), dùng cho form đặt hàng trên website */
export async function listActivePaymentMethods(db: D1Database): Promise<PaymentMethod[]> {
  const { results } = await db
    .prepare(`SELECT * FROM payment_methods WHERE is_active = 1 ORDER BY sort_order ASC, id ASC`)
    .all<PaymentMethod>()
  return results || []
}

export async function getPaymentMethodById(db: D1Database, id: number): Promise<PaymentMethod | null> {
  return (
    (await db.prepare(`SELECT * FROM payment_methods WHERE id = ?`).bind(id).first<PaymentMethod>()) || null
  )
}

export async function getPaymentMethodByCode(db: D1Database, code: string): Promise<PaymentMethod | null> {
  return (
    (await db.prepare(`SELECT * FROM payment_methods WHERE code = ?`).bind(code).first<PaymentMethod>()) || null
  )
}

/** Số phương thức đang hoạt động (is_active = 1) — dùng để chặn ẩn/xóa phương thức cuối cùng */
export async function countActivePaymentMethods(db: D1Database): Promise<number> {
  const row = await db.prepare(`SELECT COUNT(*) as cnt FROM payment_methods WHERE is_active = 1`).first<{ cnt: number }>()
  return row?.cnt || 0
}

export interface PaymentMethodInput {
  code: string
  name: string
  description?: string
  icon?: string
  show_bank_info?: boolean
  bank_name?: string
  bank_account_number?: string
  bank_account_holder?: string
  is_active?: boolean
  sort_order?: number
}

export async function createPaymentMethod(db: D1Database, input: PaymentMethodInput): Promise<number> {
  const result = await db
    .prepare(
      `INSERT INTO payment_methods
        (code, name, description, icon, show_bank_info, bank_name, bank_account_number, bank_account_holder, is_active, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      input.code,
      input.name,
      input.description || null,
      input.icon || 'fa-wallet',
      input.show_bank_info ? 1 : 0,
      input.bank_name || null,
      input.bank_account_number || null,
      input.bank_account_holder || null,
      input.is_active === false ? 0 : 1,
      input.sort_order ?? 0
    )
    .run()
  return Number(result.meta.last_row_id)
}

export async function updatePaymentMethod(db: D1Database, id: number, input: PaymentMethodInput): Promise<void> {
  await db
    .prepare(
      `UPDATE payment_methods SET
        code = ?, name = ?, description = ?, icon = ?, show_bank_info = ?,
        bank_name = ?, bank_account_number = ?, bank_account_holder = ?,
        is_active = ?, sort_order = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`
    )
    .bind(
      input.code,
      input.name,
      input.description || null,
      input.icon || 'fa-wallet',
      input.show_bank_info ? 1 : 0,
      input.bank_name || null,
      input.bank_account_number || null,
      input.bank_account_holder || null,
      input.is_active === false ? 0 : 1,
      input.sort_order ?? 0,
      id
    )
    .run()
}

export async function togglePaymentMethodActive(db: D1Database, id: number, isActive: boolean): Promise<void> {
  await db
    .prepare(`UPDATE payment_methods SET is_active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`)
    .bind(isActive ? 1 : 0, id)
    .run()
}

export async function deletePaymentMethod(db: D1Database, id: number): Promise<void> {
  await db.prepare(`DELETE FROM payment_methods WHERE id = ?`).bind(id).run()
}

/** Sinh mã code (slug) từ tên phương thức, dùng khi Admin thêm phương thức mới không tự nhập code:
 *  bỏ dấu tiếng Việt, chuyển thường, thay khoảng trắng bằng "_", chỉ giữ chữ/số/gạch dưới. */
export function slugifyCode(name: string): string {
  const noDiacritics = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
  return noDiacritics
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '_')
    .replace(/^_+|_+$/g, '')
}
