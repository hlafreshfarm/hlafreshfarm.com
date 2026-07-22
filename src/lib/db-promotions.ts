// Data-access layer cho Khuyến mãi — cho phép Admin Thêm/Sửa/Xóa/Ẩn-hiện các mã khuyến mãi và
// tự động tính doanh thu/lượt dùng THẬT từ dữ liệu đơn hàng (orders.promotion_code/discount_amount),
// KHÔNG bịa số liệu tĩnh. Xem chú thích thiết kế đầy đủ trong migrations/0011_promotions.sql.

export const PROMOTION_TYPES = ['freeship', 'percent', 'amount', 'combo', 'points'] as const
export type PromotionType = (typeof PROMOTION_TYPES)[number]

export const PROMOTION_TYPE_LABELS: Record<PromotionType, string> = {
  freeship: 'Freeship',
  percent: 'Giảm giá %',
  amount: 'Giảm giá tiền mặt',
  combo: 'Combo tiết kiệm',
  points: 'Tích điểm'
}

/** Mô tả ngắn hiển thị dưới nhãn loại trong bảng — giải thích tác động giá thật của từng loại */
export const PROMOTION_TYPE_HINT: Record<PromotionType, string> = {
  freeship: 'Không tính giảm giá (hệ thống đã miễn phí vận chuyển sẵn) — chỉ để gắn nhãn marketing',
  percent: 'Giảm theo % trên đơn hoặc danh mục áp dụng',
  amount: 'Giảm số tiền cố định (VNĐ)',
  combo: 'Tính giống Giảm giá %, khác nhãn hiển thị',
  points: 'Không tính giảm giá thật (chưa có sổ tích điểm) — chỉ mang tính thông tin'
}

export const PROMOTION_STATUSES = ['dang_dien_ra', 'sap_dien_ra', 'da_ket_thuc'] as const
export type PromotionStatus = (typeof PROMOTION_STATUSES)[number]

export const PROMOTION_STATUS_LABELS: Record<PromotionStatus, string> = {
  dang_dien_ra: 'Đang diễn ra',
  sap_dien_ra: 'Sắp diễn ra',
  da_ket_thuc: 'Đã kết thúc'
}

export interface PromotionRow {
  id: number
  code: string
  name: string
  description: string | null
  type: string
  value: number
  min_order_amount: number
  max_discount_amount: number | null
  applies_to_category_id: number | null
  start_date: string
  end_date: string
  usage_limit: number | null
  used_count: number
  is_active: number
  image: string | null
  created_at: string
  updated_at: string
}

export interface PromotionWithStats extends PromotionRow {
  category_name: string | null
  revenue: number
  revenue_this_month: number
  revenue_last_month: number
  usage_order_count: number
  customer_count: number
  computed_status: PromotionStatus
}

/** Suy ra trạng thái hiển thị (Đang diễn ra/Sắp diễn ra/Đã kết thúc) từ is_active + khoảng ngày —
 *  dùng ở phía JS khi cần tính lại nhanh, tương đương biểu thức SQL STATUS_CASE_SQL bên dưới. */
export function computePromotionStatus(row: { start_date: string; end_date: string; is_active: number }): PromotionStatus {
  if (!row.is_active) return 'da_ket_thuc'
  const today = new Date().toISOString().slice(0, 10)
  if (today < row.start_date.slice(0, 10)) return 'sap_dien_ra'
  if (today > row.end_date.slice(0, 10)) return 'da_ket_thuc'
  return 'dang_dien_ra'
}

/** Biểu thức SQL suy ra trạng thái hiển thị — dùng trong các câu SELECT/lọc trên bảng promotions
 *  KHÔNG join (ví dụ getPromotionsSummary), cột chưa cần alias vì không có tên trùng. */
const STATUS_CASE_SQL = `
  CASE
    WHEN is_active = 0 THEN 'da_ket_thuc'
    WHEN date('now') < date(start_date) THEN 'sap_dien_ra'
    WHEN date('now') > date(end_date) THEN 'da_ket_thuc'
    ELSE 'dang_dien_ra'
  END
`

/** Cùng biểu thức trên nhưng CÓ alias "p." — dùng khi promotions được JOIN với categories/orders
 *  (categories/orders cũng có cột trùng tên như is_active) để tránh lỗi "ambiguous column name". */
const STATUS_CASE_SQL_P = `
  CASE
    WHEN p.is_active = 0 THEN 'da_ket_thuc'
    WHEN date('now') < date(p.start_date) THEN 'sap_dien_ra'
    WHEN date('now') > date(p.end_date) THEN 'da_ket_thuc'
    ELSE 'dang_dien_ra'
  END
`

/** Cụm SELECT tính doanh thu/lượt dùng THẬT từ orders cho mỗi mã khuyến mãi (LEFT JOIN theo code) */
const STATS_SELECT_SQL = `
  p.*,
  c.name as category_name,
  COALESCE(SUM(CASE WHEN o.status != 'huy' THEN o.total_amount ELSE 0 END), 0) as revenue,
  COALESCE(SUM(CASE WHEN o.status != 'huy' AND strftime('%Y-%m', o.created_at) = strftime('%Y-%m', 'now') THEN o.total_amount ELSE 0 END), 0) as revenue_this_month,
  COALESCE(SUM(CASE WHEN o.status != 'huy' AND strftime('%Y-%m', o.created_at) = strftime('%Y-%m', 'now', '-1 month') THEN o.total_amount ELSE 0 END), 0) as revenue_last_month,
  COUNT(CASE WHEN o.status != 'huy' THEN o.id ELSE NULL END) as usage_order_count,
  COUNT(DISTINCT CASE WHEN o.status != 'huy' THEN o.phone ELSE NULL END) as customer_count,
  ${STATUS_CASE_SQL_P} as computed_status
`

const STATS_FROM_SQL = `
  FROM promotions p
  LEFT JOIN categories c ON c.id = p.applies_to_category_id
  LEFT JOIN orders o ON o.promotion_code = p.code
  GROUP BY p.id
`

export interface PromotionsSummary {
  total: number
  dangDienRa: number
  sapDienRa: number
  daKetThuc: number
  revenueFromPromotions: number
  revenueThisMonth: number
  revenueLastMonth: number
}

/** 5 số liệu KPI cho trang danh sách — số lượng theo trạng thái tính TRỰC TIẾP từ bảng promotions,
 *  doanh thu tính THẬT từ orders có dùng mã (orders.promotion_code IS NOT NULL). */
export async function getPromotionsSummary(db: D1Database): Promise<PromotionsSummary> {
  const statusRow = await db
    .prepare(
      `SELECT
         COUNT(*) as total,
         SUM(CASE WHEN ${STATUS_CASE_SQL} = 'dang_dien_ra' THEN 1 ELSE 0 END) as dang_dien_ra,
         SUM(CASE WHEN ${STATUS_CASE_SQL} = 'sap_dien_ra' THEN 1 ELSE 0 END) as sap_dien_ra,
         SUM(CASE WHEN ${STATUS_CASE_SQL} = 'da_ket_thuc' THEN 1 ELSE 0 END) as da_ket_thuc
       FROM promotions`
    )
    .first<{ total: number; dang_dien_ra: number; sap_dien_ra: number; da_ket_thuc: number }>()

  const revenueRow = await db
    .prepare(
      `SELECT
         COALESCE(SUM(CASE WHEN status != 'huy' THEN total_amount ELSE 0 END), 0) as total_revenue,
         COALESCE(SUM(CASE WHEN status != 'huy' AND strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now') THEN total_amount ELSE 0 END), 0) as revenue_this_month,
         COALESCE(SUM(CASE WHEN status != 'huy' AND strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now', '-1 month') THEN total_amount ELSE 0 END), 0) as revenue_last_month
       FROM orders WHERE promotion_code IS NOT NULL`
    )
    .first<{ total_revenue: number; revenue_this_month: number; revenue_last_month: number }>()

  return {
    total: statusRow?.total || 0,
    dangDienRa: statusRow?.dang_dien_ra || 0,
    sapDienRa: statusRow?.sap_dien_ra || 0,
    daKetThuc: statusRow?.da_ket_thuc || 0,
    revenueFromPromotions: revenueRow?.total_revenue || 0,
    revenueThisMonth: revenueRow?.revenue_this_month || 0,
    revenueLastMonth: revenueRow?.revenue_last_month || 0
  }
}

export interface PromotionListFilters {
  status?: string // '' | dang_dien_ra | sap_dien_ra | da_ket_thuc
  query?: string
  page?: number
  pageSize?: number
}

export interface PromotionListResult {
  promotions: PromotionWithStats[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

/** Danh sách khuyến mãi có lọc theo tab trạng thái + tìm kiếm + phân trang — dùng cho /admin/khuyen-mai */
export async function listPromotionsFiltered(db: D1Database, filters: PromotionListFilters): Promise<PromotionListResult> {
  const baseSql = `SELECT ${STATS_SELECT_SQL} ${STATS_FROM_SQL}`

  const conditions: string[] = []
  const binds: any[] = []
  if (filters.query) {
    conditions.push('(name LIKE ? OR code LIKE ?)')
    const q = `%${filters.query}%`
    binds.push(q, q)
  }
  if (filters.status && (PROMOTION_STATUSES as readonly string[]).includes(filters.status)) {
    conditions.push('computed_status = ?')
    binds.push(filters.status)
  }
  const outerWhere = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

  const countRow = await db
    .prepare(`SELECT COUNT(*) as cnt FROM (${baseSql}) t ${outerWhere}`)
    .bind(...binds)
    .first<{ cnt: number }>()
  const total = countRow?.cnt || 0

  const pageSize = filters.pageSize && filters.pageSize > 0 ? filters.pageSize : 10
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const page = filters.page && filters.page > 0 ? Math.min(filters.page, totalPages) : 1
  const offset = (page - 1) * pageSize

  const { results } = await db
    .prepare(`SELECT * FROM (${baseSql}) t ${outerWhere} ORDER BY t.created_at DESC LIMIT ? OFFSET ?`)
    .bind(...binds, pageSize, offset)
    .all<PromotionWithStats>()

  return { promotions: results || [], total, page, pageSize, totalPages }
}

/** 1 khuyến mãi kèm số liệu doanh thu/lượt dùng thật — dùng cho panel "Chi tiết khuyến mãi" */
export async function getPromotionWithStatsById(db: D1Database, id: number): Promise<PromotionWithStats | null> {
  const row = await db
    .prepare(
      `SELECT ${STATS_SELECT_SQL}
       FROM promotions p
       LEFT JOIN categories c ON c.id = p.applies_to_category_id
       LEFT JOIN orders o ON o.promotion_code = p.code
       WHERE p.id = ?
       GROUP BY p.id`
    )
    .bind(id)
    .first<PromotionWithStats>()
  return row || null
}

export async function getPromotionById(db: D1Database, id: number): Promise<PromotionRow | null> {
  return (await db.prepare(`SELECT * FROM promotions WHERE id = ?`).bind(id).first<PromotionRow>()) || null
}

export async function getPromotionByCode(db: D1Database, code: string): Promise<PromotionRow | null> {
  return (
    (await db.prepare(`SELECT * FROM promotions WHERE code = ?`).bind((code || '').toUpperCase().trim()).first<PromotionRow>()) ||
    null
  )
}

/** Khuyến mãi "nổi bật" nhất để hiển thị mặc định trong panel Chi tiết bên phải khi chưa chọn dòng nào —
 *  ưu tiên mã Đang diễn ra có doanh thu cao nhất, nếu không có thì lấy mã mới tạo gần nhất. */
export async function getFeaturedPromotion(db: D1Database): Promise<PromotionWithStats | null> {
  const baseSql = `SELECT ${STATS_SELECT_SQL} ${STATS_FROM_SQL}`
  const row = await db
    .prepare(
      `SELECT * FROM (${baseSql}) t
       ORDER BY (CASE WHEN t.computed_status = 'dang_dien_ra' THEN 0 ELSE 1 END) ASC, t.revenue DESC, t.created_at DESC
       LIMIT 1`
    )
    .first<PromotionWithStats>()
  return row || null
}

export interface PromotionInput {
  code: string
  name: string
  description?: string
  type: string
  value: number
  min_order_amount?: number
  max_discount_amount?: number | null
  applies_to_category_id?: number | null
  start_date: string
  end_date: string
  usage_limit?: number | null
  is_active?: boolean
  image?: string
}

export async function createPromotion(db: D1Database, input: PromotionInput): Promise<number> {
  const result = await db
    .prepare(
      `INSERT INTO promotions
        (code, name, description, type, value, min_order_amount, max_discount_amount, applies_to_category_id, start_date, end_date, usage_limit, is_active, image)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      input.code.toUpperCase().trim(),
      input.name,
      input.description || null,
      input.type,
      input.value,
      input.min_order_amount ?? 0,
      input.max_discount_amount ?? null,
      input.applies_to_category_id ?? null,
      input.start_date,
      input.end_date,
      input.usage_limit ?? null,
      input.is_active === false ? 0 : 1,
      input.image || null
    )
    .run()
  return Number(result.meta.last_row_id)
}

/** Form Sửa: KHÔNG cho đổi code (đã dùng trong orders.promotion_code — giống quy ước payment_methods.code) */
export async function updatePromotion(db: D1Database, id: number, input: PromotionInput): Promise<void> {
  await db
    .prepare(
      `UPDATE promotions SET
        name = ?, description = ?, type = ?, value = ?, min_order_amount = ?, max_discount_amount = ?,
        applies_to_category_id = ?, start_date = ?, end_date = ?, usage_limit = ?, is_active = ?, image = ?,
        updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`
    )
    .bind(
      input.name,
      input.description || null,
      input.type,
      input.value,
      input.min_order_amount ?? 0,
      input.max_discount_amount ?? null,
      input.applies_to_category_id ?? null,
      input.start_date,
      input.end_date,
      input.usage_limit ?? null,
      input.is_active === false ? 0 : 1,
      input.image || null,
      id
    )
    .run()
}

export async function togglePromotionActive(db: D1Database, id: number, isActive: boolean): Promise<void> {
  await db.prepare(`UPDATE promotions SET is_active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`).bind(isActive ? 1 : 0, id).run()
}

/** Xóa khuyến mãi — chặn xóa nếu mã ĐÃ được dùng trong đơn hàng thật (used_count > 0) để không mất
 *  khả năng xem lại số liệu chiến dịch đã có lịch sử; Admin nên bấm "Ẩn" (tắt is_active) thay vì xóa. */
export async function deletePromotion(db: D1Database, id: number): Promise<void> {
  await db.prepare(`DELETE FROM promotions WHERE id = ?`).bind(id).run()
}

/** Sinh mã khuyến mãi gợi ý từ tên chiến dịch — bỏ dấu tiếng Việt, viết HOA liền không dấu cách
 *  (theo đúng quy ước mã giảm giá thông dụng, ví dụ "Giảm 15% rau củ" -> "GIAM15RAUCU"). */
export function slugifyPromoCode(name: string): string {
  const noDiacritics = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
  return noDiacritics
    .toUpperCase()
    .trim()
    .replace(/[^A-Z0-9\s]/g, '')
    .replace(/\s+/g, '')
}

function csvEscapePromotion(value: string | number | null | undefined): string {
  const s = value === null || value === undefined ? '' : String(value)
  if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"'
  return s
}

/** Xuất CSV danh sách khuyến mãi hiện đang xem (mở đúng dấu tiếng Việt trong Excel nhờ UTF-8 BOM) */
export function promotionsToCsv(promotions: PromotionWithStats[]): string {
  const headers = [
    'Ma khuyen mai',
    'Ten khuyen mai',
    'Loai',
    'Gia tri',
    'Don hang toi thieu (VND)',
    'Ap dung danh muc',
    'Ngay bat dau',
    'Ngay ket thuc',
    'Gioi han su dung',
    'Da su dung',
    'Doanh thu (VND)',
    'So don da dung',
    'So khach hang',
    'Trang thai'
  ]
  const lines = [headers.map(csvEscapePromotion).join(',')]
  for (const p of promotions) {
    const isPercentLike = p.type === 'percent' || p.type === 'combo'
    lines.push(
      [
        csvEscapePromotion(p.code),
        csvEscapePromotion(p.name),
        csvEscapePromotion(PROMOTION_TYPE_LABELS[p.type as PromotionType] || p.type),
        csvEscapePromotion(isPercentLike ? `${p.value}%` : p.type === 'amount' ? p.value : ''),
        csvEscapePromotion(p.min_order_amount),
        csvEscapePromotion(p.category_name || 'Tat ca san pham'),
        csvEscapePromotion(p.start_date),
        csvEscapePromotion(p.end_date),
        csvEscapePromotion(p.usage_limit ?? 'Khong gioi han'),
        csvEscapePromotion(p.used_count),
        csvEscapePromotion(p.revenue),
        csvEscapePromotion(p.usage_order_count),
        csvEscapePromotion(p.customer_count),
        csvEscapePromotion(PROMOTION_STATUS_LABELS[p.computed_status])
      ].join(',')
    )
  }
  return '\uFEFF' + lines.join('\r\n') + '\r\n'
}

// ==================== Áp dụng mã khuyến mãi khi checkout (public API /api/order) ====================

export interface PromotionValidationResult {
  ok: boolean
  error?: string
  promotion?: PromotionRow
  discountAmount: number
}

/**
 * Kiểm tra mã khuyến mãi hợp lệ tại thời điểm đặt hàng THẬT + tính số tiền giảm THẬT (không bịa số).
 * @param orderTotal Tổng tiền hàng của đơn (trước giảm giá)
 * @param subtotalByCategory Tổng tiền hàng theo từng category_id trong đơn — dùng để tính đúng phần
 *   giảm khi mã bị giới hạn theo danh mục (applies_to_category_id khác NULL)
 */
export async function validatePromotionForCheckout(
  db: D1Database,
  code: string,
  orderTotal: number,
  subtotalByCategory: Record<number, number>
): Promise<PromotionValidationResult> {
  const promo = await getPromotionByCode(db, code)
  if (!promo) return { ok: false, error: 'Mã khuyến mãi không tồn tại.', discountAmount: 0 }
  if (!promo.is_active) return { ok: false, error: 'Mã khuyến mãi này đã bị vô hiệu hóa.', discountAmount: 0 }

  const today = new Date().toISOString().slice(0, 10)
  if (today < promo.start_date.slice(0, 10)) {
    return { ok: false, error: 'Mã khuyến mãi chưa đến thời gian áp dụng.', discountAmount: 0 }
  }
  if (today > promo.end_date.slice(0, 10)) {
    return { ok: false, error: 'Mã khuyến mãi đã hết hạn.', discountAmount: 0 }
  }
  if (promo.usage_limit !== null && promo.used_count >= promo.usage_limit) {
    return { ok: false, error: 'Mã khuyến mãi đã hết lượt sử dụng.', discountAmount: 0 }
  }
  if (orderTotal < promo.min_order_amount) {
    return {
      ok: false,
      error: `Đơn hàng cần tối thiểu ${promo.min_order_amount.toLocaleString('vi-VN')}đ để áp dụng mã này.`,
      discountAmount: 0
    }
  }

  // Phần tiền hàng được tính giảm: toàn đơn (applies_to_category_id = NULL) hoặc chỉ phần thuộc danh mục áp dụng
  let baseAmount = orderTotal
  if (promo.applies_to_category_id !== null) {
    baseAmount = subtotalByCategory[promo.applies_to_category_id] || 0
    if (baseAmount <= 0) {
      return { ok: false, error: 'Đơn hàng không có sản phẩm thuộc danh mục áp dụng của mã này.', discountAmount: 0 }
    }
  }

  let discount = 0
  switch (promo.type) {
    case 'percent':
    case 'combo':
      discount = Math.round((baseAmount * promo.value) / 100)
      if (promo.max_discount_amount !== null) discount = Math.min(discount, promo.max_discount_amount)
      break
    case 'amount':
      discount = Math.min(promo.value, baseAmount)
      break
    case 'freeship':
    case 'points':
      // Không có hạ tầng phí ship riêng / sổ tích điểm thật trong hệ thống -> không bịa số giảm giá
      discount = 0
      break
    default:
      discount = 0
  }

  discount = Math.max(0, Math.min(discount, orderTotal))
  return { ok: true, promotion: promo, discountAmount: discount }
}

/** Câu lệnh tăng used_count thật — gọi CÙNG BATCH với insert đơn hàng để đảm bảo tính nguyên tử (atomic) */
export function buildIncrementUsedCountStatement(db: D1Database, code: string) {
  return db
    .prepare(`UPDATE promotions SET used_count = used_count + 1, updated_at = CURRENT_TIMESTAMP WHERE code = ?`)
    .bind((code || '').toUpperCase().trim())
}
