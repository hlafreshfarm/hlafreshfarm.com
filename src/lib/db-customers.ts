// Data-access layer cho module "Khách hàng" trong trang quản trị.
//
// LƯU Ý QUAN TRỌNG: Hệ thống hiện chưa có bảng `customers` riêng — khách hàng
// được SUY RA từ bảng `orders`, dùng SỐ ĐIỆN THOẠI làm định danh duy nhất
// (đây cũng là định danh khách hàng dùng khi checkout, không yêu cầu đăng ký
// tài khoản). Tên/email/địa chỉ hiển thị lấy từ đơn hàng GẦN NHẤT của số điện
// thoại đó (khách có thể đổi tên/địa chỉ giao hàng giữa các lần đặt).
//
// Mọi số liệu (tổng đơn, tổng chi tiêu, ngày mua đầu/cuối...) đều tính trực
// tiếp từ dữ liệu đơn hàng thật trong D1 — không có số liệu giả định.

export type CustomerSegment = 'vip' | 'thuong_xuyen' | 'tiem_nang' | 'moi' | 'khong_hoat_dong'

export const CUSTOMER_SEGMENT_LABELS: Record<CustomerSegment, string> = {
  vip: 'VIP',
  thuong_xuyen: 'Thân thiết',
  tiem_nang: 'Tiềm năng',
  moi: 'Mới',
  khong_hoat_dong: 'Không hoạt động'
}

export interface CustomerRow {
  phone: string
  customer_name: string
  email: string | null
  address: string
  total_orders: number
  completed_orders: number
  cancelled_orders: number
  total_spent: number
  total_quantity: number
  avg_order_value: number
  first_order_at: string
  last_order_at: string
}

export interface Customer extends CustomerRow {
  segment: CustomerSegment
}

/**
 * Phân loại khách hàng dựa trên số liệu thật (không hard-code từng khách):
 * - VIP: đã chi tiêu (đơn không huỷ) >= 1.000.000đ HOẶC có >= 5 đơn hoàn tất
 * - Thân thiết: có >= 2 đơn hoàn tất
 * - Không hoạt động: đơn gần nhất cách đây > 60 ngày (và không thuộc VIP/Thân thiết)
 * - Tiềm năng: có đơn bị huỷ nhưng chưa có đơn nào hoàn tất (đã quan tâm mua nhưng chưa
 *   "chốt" thành công — nhóm khách cần chăm sóc thêm để chuyển đổi thành khách mua thật)
 * - Mới: còn lại — 1 đơn hoàn tất, mua gần đây
 */
export function classifySegment(c: CustomerRow, now: Date = new Date()): CustomerSegment {
  if (c.total_spent >= 1_000_000 || c.completed_orders >= 5) return 'vip'
  if (c.completed_orders >= 2) return 'thuong_xuyen'
  if (c.completed_orders === 0 && c.cancelled_orders > 0) return 'tiem_nang'
  const lastOrderMs = new Date(c.last_order_at.replace(' ', 'T') + 'Z').getTime()
  const daysSinceLast = (now.getTime() - lastOrderMs) / (1000 * 60 * 60 * 24)
  if (!isNaN(daysSinceLast) && daysSinceLast > 60) return 'khong_hoat_dong'
  return 'moi'
}

const BASE_CUSTOMER_QUERY = `
  WITH agg AS (
    SELECT
      phone,
      COUNT(*) as total_orders,
      SUM(CASE WHEN status != 'huy' THEN 1 ELSE 0 END) as completed_orders,
      SUM(CASE WHEN status = 'huy' THEN 1 ELSE 0 END) as cancelled_orders,
      COALESCE(SUM(CASE WHEN status != 'huy' THEN total_amount ELSE 0 END), 0) as total_spent,
      COALESCE(SUM(CASE WHEN status != 'huy' THEN total_quantity ELSE 0 END), 0) as total_quantity,
      MIN(created_at) as first_order_at,
      MAX(created_at) as last_order_at
    FROM orders
    GROUP BY phone
  ),
  latest AS (
    SELECT phone, customer_name, email, address FROM (
      SELECT phone, customer_name, email, address,
        ROW_NUMBER() OVER (PARTITION BY phone ORDER BY created_at DESC, id DESC) as rn
      FROM orders
    ) WHERE rn = 1
  )
  SELECT
    agg.phone,
    latest.customer_name,
    latest.email,
    latest.address,
    agg.total_orders,
    agg.completed_orders,
    agg.cancelled_orders,
    agg.total_spent,
    agg.total_quantity,
    CASE WHEN agg.completed_orders > 0 THEN CAST(agg.total_spent AS REAL) / agg.completed_orders ELSE 0 END as avg_order_value,
    agg.first_order_at,
    agg.last_order_at
  FROM agg JOIN latest ON latest.phone = agg.phone
`

/** Toàn bộ khách hàng (suy ra từ orders theo số điện thoại), kèm phân loại segment. Mới nhất mua trước. */
export async function listCustomers(db: D1Database): Promise<Customer[]> {
  const { results } = await db
    .prepare(`${BASE_CUSTOMER_QUERY} ORDER BY agg.last_order_at DESC`)
    .all<CustomerRow>()
  const now = new Date()
  return (results || []).map((r) => ({ ...r, segment: classifySegment(r, now) }))
}

/** Thống kê tổng quan cho trang Khách hàng (KPI cards) — tính trên toàn bộ khách hàng suy ra từ orders */
export interface CustomerStats {
  totalCustomers: number
  vipCount: number
  loyalCount: number
  newCount: number
  potentialCount: number
  inactiveCount: number
  totalSpent: number
  avgSpentPerCustomer: number
  avgOrderValue: number
}

export function computeCustomerStats(customers: Customer[]): CustomerStats {
  const totalCustomers = customers.length
  let vipCount = 0
  let loyalCount = 0
  let newCount = 0
  let potentialCount = 0
  let inactiveCount = 0
  let totalSpent = 0
  let totalCompletedOrders = 0
  for (const c of customers) {
    if (c.segment === 'vip') vipCount++
    if (c.segment === 'thuong_xuyen') loyalCount++
    if (c.segment === 'moi') newCount++
    if (c.segment === 'tiem_nang') potentialCount++
    if (c.segment === 'khong_hoat_dong') inactiveCount++
    totalSpent += c.total_spent
    totalCompletedOrders += c.completed_orders
  }
  return {
    totalCustomers,
    vipCount,
    loyalCount,
    newCount,
    potentialCount,
    inactiveCount,
    totalSpent,
    avgSpentPerCustomer: totalCustomers > 0 ? Math.round(totalSpent / totalCustomers) : 0,
    avgOrderValue: totalCompletedOrders > 0 ? Math.round(totalSpent / totalCompletedOrders) : 0
  }
}

// ==================== So sánh theo khoảng thời gian (tính % thay đổi cho KPI cards) ====================
// Cùng cách làm với db-orders.ts (getOrdersSummaryToday/ThisMonth...): đếm số KHÁCH HÀNG MỚI XUẤT HIỆN
// (đơn đầu tiên rơi vào khoảng thời gian đó) và tổng chi tiêu phát sinh trong khoảng thời gian đó.

export interface CustomerPeriodSummary {
  newCustomers: number // số điện thoại có đơn ĐẦU TIÊN rơi vào khoảng thời gian này
  spent: number // tổng chi tiêu (đơn không huỷ) phát sinh trong khoảng thời gian này
  orders: number // số đơn (không huỷ) phát sinh trong khoảng thời gian này
}

async function summarizeCustomersWhere(db: D1Database, periodWhereSql: string): Promise<CustomerPeriodSummary> {
  const row = await db
    .prepare(
      `SELECT
         COUNT(*) as orders,
         COALESCE(SUM(total_amount), 0) as spent
       FROM orders WHERE status != 'huy' AND ${periodWhereSql}`
    )
    .first<{ orders: number; spent: number }>()

  const newRow = await db
    .prepare(
      `WITH first_order AS (
         SELECT phone, MIN(created_at) as first_at FROM orders GROUP BY phone
       )
       SELECT COUNT(*) as cnt FROM first_order WHERE ${periodWhereSql.replace(/created_at/g, 'first_at')}`
    )
    .first<{ cnt: number }>()

  return { newCustomers: newRow?.cnt || 0, spent: row?.spent || 0, orders: row?.orders || 0 }
}

/** Tháng này: khách mới xuất hiện + chi tiêu phát sinh */
export async function getCustomersSummaryThisMonth(db: D1Database): Promise<CustomerPeriodSummary> {
  return summarizeCustomersWhere(db, `strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now')`)
}
/** Tháng trước: khách mới xuất hiện + chi tiêu phát sinh */
export async function getCustomersSummaryLastMonth(db: D1Database): Promise<CustomerPeriodSummary> {
  return summarizeCustomersWhere(db, `strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now', '-1 month')`)
}

/** Chi tiết 1 khách hàng theo số điện thoại (dùng cho trang hồ sơ khách hàng) */
export async function getCustomerByPhone(db: D1Database, phone: string): Promise<Customer | null> {
  const row = await db
    .prepare(`${BASE_CUSTOMER_QUERY} WHERE agg.phone = ?`)
    .bind(phone)
    .first<CustomerRow>()
  if (!row) return null
  return { ...row, segment: classifySegment(row, new Date()) }
}

// ==================== Ghi chú nội bộ về khách hàng (bảng customer_notes) ====================

export async function getCustomerNote(db: D1Database, phone: string): Promise<string> {
  const row = await db.prepare(`SELECT note FROM customer_notes WHERE phone = ?`).bind(phone).first<{ note: string }>()
  return row?.note || ''
}

export async function saveCustomerNote(db: D1Database, phone: string, note: string, updatedBy: string): Promise<void> {
  await db
    .prepare(
      `INSERT INTO customer_notes (phone, note, updated_by, updated_at) VALUES (?, ?, ?, CURRENT_TIMESTAMP)
       ON CONFLICT(phone) DO UPDATE SET note = excluded.note, updated_by = excluded.updated_by, updated_at = CURRENT_TIMESTAMP`
    )
    .bind(phone, note, updatedBy)
    .run()
}

/** Escape 1 giá trị để an toàn khi ghi vào file CSV (bọc trong dấu ngoặc kép nếu cần) */
function csvEscape(value: string | number | null | undefined): string {
  const s = value === null || value === undefined ? '' : String(value)
  if (/[",\n]/.test(s)) {
    return '"' + s.replace(/"/g, '""') + '"'
  }
  return s
}

/** Xuất danh sách khách hàng ra định dạng CSV (UTF-8 BOM để mở đúng dấu tiếng Việt trong Excel) */
export function customersToCsv(customers: Customer[]): string {
  const headers = [
    'So dien thoai',
    'Ten khach hang',
    'Email',
    'Dia chi giao hang gan nhat',
    'Phan loai',
    'Tong so don',
    'Don hoan tat',
    'Don huy',
    'Tong chi tieu (VND)',
    'Tong so luong san pham da mua',
    'Gia tri trung binh/don (VND)',
    'Ngay mua dau tien',
    'Ngay mua gan nhat'
  ]
  const lines = [headers.map(csvEscape).join(',')]
  for (const c of customers) {
    lines.push(
      [
        csvEscape(c.phone),
        csvEscape(c.customer_name),
        csvEscape(c.email || ''),
        csvEscape(c.address),
        csvEscape(CUSTOMER_SEGMENT_LABELS[c.segment]),
        csvEscape(c.total_orders),
        csvEscape(c.completed_orders),
        csvEscape(c.cancelled_orders),
        csvEscape(Math.round(c.total_spent)),
        csvEscape(c.total_quantity),
        csvEscape(Math.round(c.avg_order_value)),
        csvEscape(c.first_order_at),
        csvEscape(c.last_order_at)
      ].join(',')
    )
  }
  return '\uFEFF' + lines.join('\r\n') + '\r\n'
}
