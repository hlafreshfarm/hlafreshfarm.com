// Data-access layer cho đơn hàng — dùng cho trang quản trị (dashboard + quản lý đơn hàng)

export const ORDER_STATUSES = ['moi', 'dang_xu_ly', 'dang_giao', 'da_giao', 'huy'] as const
export type OrderStatus = (typeof ORDER_STATUSES)[number]

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  moi: 'Mới',
  dang_xu_ly: 'Đang xử lý',
  dang_giao: 'Đang giao',
  da_giao: 'Đã giao',
  huy: 'Đã hủy'
}

export interface OrderRow {
  id: number
  order_code: string
  customer_name: string
  phone: string
  email: string | null
  address: string
  note: string | null
  total_quantity: number
  total_amount: number
  source: string | null
  payment_method: string
  status: string
  created_at: string
}

export interface OrderItemRow {
  id: number
  order_id: number
  sku: string
  product_name: string
  price: number
  quantity: number
  subtotal: number
}

/** Danh sách đơn hàng gần nhất (mặc định 100 đơn), mới nhất trước */
export async function listOrders(db: D1Database, limit = 100): Promise<OrderRow[]> {
  const { results } = await db
    .prepare(`SELECT * FROM orders ORDER BY created_at DESC LIMIT ?`)
    .bind(limit)
    .all<OrderRow>()
  return results || []
}

/** Toàn bộ đơn hàng của 1 số điện thoại (dùng cho trang hồ sơ khách hàng), mới nhất trước */
export async function listOrdersByPhone(db: D1Database, phone: string): Promise<OrderRow[]> {
  const { results } = await db
    .prepare(`SELECT * FROM orders WHERE phone = ? ORDER BY created_at DESC`)
    .bind(phone)
    .all<OrderRow>()
  return results || []
}

/** Lấy 1 đơn hàng theo id */
export async function getOrderById(db: D1Database, id: number): Promise<OrderRow | null> {
  const row = await db.prepare(`SELECT * FROM orders WHERE id = ?`).bind(id).first<OrderRow>()
  return row || null
}

/** Lấy các sản phẩm trong 1 đơn hàng */
export async function getOrderItems(db: D1Database, orderId: number): Promise<OrderItemRow[]> {
  const { results } = await db
    .prepare(`SELECT * FROM order_items WHERE order_id = ? ORDER BY id ASC`)
    .bind(orderId)
    .all<OrderItemRow>()
  return results || []
}

/** Cập nhật trạng thái đơn hàng (admin + staff đều được phép) */
export async function updateOrderStatus(db: D1Database, id: number, status: OrderStatus): Promise<void> {
  await db.prepare(`UPDATE orders SET status = ? WHERE id = ?`).bind(status, id).run()
}

/** Số đơn hàng mới (status = 'moi') chưa được xử lý */
export async function countNewOrders(db: D1Database): Promise<number> {
  const row = await db
    .prepare(`SELECT COUNT(*) as cnt FROM orders WHERE status = 'moi'`)
    .first<{ cnt: number }>()
  return row?.cnt || 0
}

/** Số đơn hàng tạo trong ngày hôm nay (theo giờ UTC lưu trong D1) */
export async function countTodayOrders(db: D1Database): Promise<number> {
  const row = await db
    .prepare(`SELECT COUNT(*) as cnt FROM orders WHERE date(created_at) = date('now')`)
    .first<{ cnt: number }>()
  return row?.cnt || 0
}

/** Tổng doanh thu hôm nay — CHỈ dùng cho admin, không tính đơn đã hủy */
export async function getTodayRevenue(db: D1Database): Promise<number> {
  const row = await db
    .prepare(
      `SELECT COALESCE(SUM(total_amount), 0) as total FROM orders
       WHERE date(created_at) = date('now') AND status != 'huy'`
    )
    .first<{ total: number }>()
  return row?.total || 0
}

/** Top sản phẩm bán chạy (theo tổng số lượng đã bán, không tính đơn đã hủy) */
export async function getBestSellers(db: D1Database, limit = 5): Promise<Array<{ product_name: string; total_qty: number }>> {
  const { results } = await db
    .prepare(
      `SELECT oi.product_name as product_name, SUM(oi.quantity) as total_qty
       FROM order_items oi
       JOIN orders o ON o.id = oi.order_id
       WHERE o.status != 'huy'
       GROUP BY oi.product_name
       ORDER BY total_qty DESC
       LIMIT ?`
    )
    .bind(limit)
    .all<{ product_name: string; total_qty: number }>()
  return results || []
}

export interface BestSellerDetail {
  product_name: string
  category_name: string | null
  image: string | null
  total_qty: number
  total_revenue: number
}

/** Top sản phẩm bán chạy — bản đầy đủ cho Dashboard: kèm danh mục, ảnh, doanh thu (không tính đơn đã hủy) */
export async function getBestSellersDetailed(db: D1Database, limit = 5): Promise<BestSellerDetail[]> {
  const { results } = await db
    .prepare(
      `SELECT
         oi.product_name as product_name,
         MAX(c.name) as category_name,
         MAX(p.image) as image,
         SUM(oi.quantity) as total_qty,
         SUM(oi.subtotal) as total_revenue
       FROM order_items oi
       JOIN orders o ON o.id = oi.order_id
       LEFT JOIN products p ON p.sku = oi.sku
       LEFT JOIN categories c ON c.id = p.category_id
       WHERE o.status != 'huy'
       GROUP BY oi.product_name
       ORDER BY total_qty DESC
       LIMIT ?`
    )
    .bind(limit)
    .all<BestSellerDetail>()
  return results || []
}

/** Doanh thu hôm qua — dùng để tính % thay đổi so với hôm nay (không tính đơn đã hủy) */
export async function getYesterdayRevenue(db: D1Database): Promise<number> {
  const row = await db
    .prepare(
      `SELECT COALESCE(SUM(total_amount), 0) as total FROM orders
       WHERE date(created_at) = date('now', '-1 day') AND status != 'huy'`
    )
    .first<{ total: number }>()
  return row?.total || 0
}

/** Số đơn hàng tạo hôm qua — dùng để tính chênh lệch so với hôm nay */
export async function countYesterdayOrders(db: D1Database): Promise<number> {
  const row = await db
    .prepare(`SELECT COUNT(*) as cnt FROM orders WHERE date(created_at) = date('now', '-1 day')`)
    .first<{ cnt: number }>()
  return row?.cnt || 0
}

/**
 * Số khách hàng mới trong ngày hôm nay — định nghĩa là khách có đơn hàng ĐẦU TIÊN (theo số điện thoại)
 * rơi vào ngày hôm nay. Vì hệ thống chưa có bảng khách hàng riêng, số điện thoại được dùng làm định danh.
 */
export async function countNewCustomersToday(db: D1Database): Promise<number> {
  const row = await db
    .prepare(
      `SELECT COUNT(*) as cnt FROM (
         SELECT phone, MIN(date(created_at)) as first_date
         FROM orders
         GROUP BY phone
       ) t
       WHERE t.first_date = date('now')`
    )
    .first<{ cnt: number }>()
  return row?.cnt || 0
}

/** Số khách hàng mới trong ngày hôm qua — dùng để tính % thay đổi */
export async function countNewCustomersYesterday(db: D1Database): Promise<number> {
  const row = await db
    .prepare(
      `SELECT COUNT(*) as cnt FROM (
         SELECT phone, MIN(date(created_at)) as first_date
         FROM orders
         GROUP BY phone
       ) t
       WHERE t.first_date = date('now', '-1 day')`
    )
    .first<{ cnt: number }>()
  return row?.cnt || 0
}

export interface RevenuePoint {
  date: string // YYYY-MM-DD
  revenue: number
  order_count: number
}

/** Chuỗi doanh thu N ngày gần nhất (mặc định 7 ngày, tính cả hôm nay), điền 0 cho ngày không có đơn */
export async function getRevenueSeries(db: D1Database, days = 7): Promise<RevenuePoint[]> {
  const { results } = await db
    .prepare(
      `SELECT date(created_at) as date,
              COALESCE(SUM(total_amount), 0) as revenue,
              COUNT(*) as order_count
       FROM orders
       WHERE status != 'huy' AND date(created_at) >= date('now', ?)
       GROUP BY date(created_at)`
    )
    .bind(`-${days - 1} day`)
    .all<RevenuePoint>()

  const byDate = new Map<string, RevenuePoint>()
  for (const r of results || []) byDate.set(r.date, r)

  // Điền đủ N ngày liên tục, kể cả ngày không có đơn hàng nào
  const series: RevenuePoint[] = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date()
    d.setUTCDate(d.getUTCDate() - i)
    const key = d.toISOString().slice(0, 10)
    series.push(byDate.get(key) || { date: key, revenue: 0, order_count: 0 })
  }
  return series
}

// ==================== Module "Đơn hàng" (trang /admin/don-hang) ====================

/** Tổng số đơn + số đơn theo từng trạng thái, tính trong 1 khoảng thời gian (where SQL truyền sẵn) */
export interface OrderPeriodSummary {
  total: number
  byStatus: Record<string, number>
}

async function summarizeOrdersWhere(db: D1Database, whereSql: string): Promise<OrderPeriodSummary> {
  const { results } = await db
    .prepare(`SELECT status, COUNT(*) as cnt FROM orders WHERE ${whereSql} GROUP BY status`)
    .all<{ status: string; cnt: number }>()
  const byStatus: Record<string, number> = {}
  let total = 0
  for (const r of results || []) {
    byStatus[r.status] = r.cnt
    total += r.cnt
  }
  return { total, byStatus }
}

/** Số đơn theo trạng thái — TOÀN BỘ thời gian (dùng làm số hiển thị chính trên các KPI card) */
export async function getOrdersSummaryAllTime(db: D1Database): Promise<OrderPeriodSummary> {
  return summarizeOrdersWhere(db, '1=1')
}
/** Số đơn tạo HÔM NAY, theo trạng thái — dùng để tính % thay đổi cho các card Mới/Đang xử lý/Đang giao */
export async function getOrdersSummaryToday(db: D1Database): Promise<OrderPeriodSummary> {
  return summarizeOrdersWhere(db, `date(created_at) = date('now')`)
}
/** Số đơn tạo HÔM QUA, theo trạng thái */
export async function getOrdersSummaryYesterday(db: D1Database): Promise<OrderPeriodSummary> {
  return summarizeOrdersWhere(db, `date(created_at) = date('now', '-1 day')`)
}
/** Số đơn tạo THÁNG NÀY, theo trạng thái — dùng để tính % thay đổi cho các card Tổng/Đã giao/Đã hủy */
export async function getOrdersSummaryThisMonth(db: D1Database): Promise<OrderPeriodSummary> {
  return summarizeOrdersWhere(db, `strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now')`)
}
/** Số đơn tạo THÁNG TRƯỚC, theo trạng thái */
export async function getOrdersSummaryLastMonth(db: D1Database): Promise<OrderPeriodSummary> {
  return summarizeOrdersWhere(db, `strftime('%Y-%m', created_at) = strftime('%Y-%m', 'now', '-1 month')`)
}

/** Tổng quan doanh thu (toàn bộ đơn, không tính đơn đã hủy) — hiển thị ở panel "Tổng quan doanh thu" */
export interface RevenueOverview {
  totalRevenue: number
  paidRevenue: number // các phương thức khác COD -> coi như đã thanh toán trước
  unpaidRevenue: number // COD -> thu tiền khi giao, coi như chưa thanh toán
  avgOrderValue: number
  orderCount: number
}

export async function getRevenueOverview(db: D1Database): Promise<RevenueOverview> {
  const row = await db
    .prepare(
      `SELECT
         COUNT(*) as order_count,
         COALESCE(SUM(total_amount), 0) as total_revenue,
         COALESCE(SUM(CASE WHEN payment_method != 'cod' THEN total_amount ELSE 0 END), 0) as paid_revenue,
         COALESCE(SUM(CASE WHEN payment_method = 'cod' THEN total_amount ELSE 0 END), 0) as unpaid_revenue
       FROM orders WHERE status != 'huy'`
    )
    .first<{ order_count: number; total_revenue: number; paid_revenue: number; unpaid_revenue: number }>()

  const orderCount = row?.order_count || 0
  const totalRevenue = row?.total_revenue || 0
  return {
    totalRevenue,
    paidRevenue: row?.paid_revenue || 0,
    unpaidRevenue: row?.unpaid_revenue || 0,
    orderCount,
    avgOrderValue: orderCount > 0 ? Math.round(totalRevenue / orderCount) : 0
  }
}

/** Các kênh đặt hàng thực tế đang có trong dữ liệu (website / tại quầy...) — dùng cho dropdown lọc */
export const ORDER_SOURCE_LABELS: Record<string, string> = {
  website: 'Website',
  admin: 'Tại quầy (Admin tạo)'
}

export interface OrderListFilters {
  status?: string
  paymentMethod?: string
  source?: string
  customerQuery?: string
  fromDate?: string // YYYY-MM-DD
  toDate?: string
  page?: number
  pageSize?: number
}

export interface OrderListResult {
  orders: OrderRow[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

/** Danh sách đơn hàng có lọc + phân trang — dùng cho trang quản trị /admin/don-hang */
export async function listOrdersFiltered(db: D1Database, filters: OrderListFilters): Promise<OrderListResult> {
  const conditions: string[] = []
  const binds: any[] = []

  if (filters.status && (ORDER_STATUSES as readonly string[]).includes(filters.status)) {
    conditions.push('status = ?')
    binds.push(filters.status)
  }
  if (filters.paymentMethod) {
    conditions.push('payment_method = ?')
    binds.push(filters.paymentMethod)
  }
  if (filters.source) {
    conditions.push('source = ?')
    binds.push(filters.source)
  }
  if (filters.customerQuery) {
    conditions.push('(customer_name LIKE ? OR phone LIKE ? OR order_code LIKE ?)')
    const q = `%${filters.customerQuery}%`
    binds.push(q, q, q)
  }
  if (filters.fromDate) {
    conditions.push('date(created_at) >= ?')
    binds.push(filters.fromDate)
  }
  if (filters.toDate) {
    conditions.push('date(created_at) <= ?')
    binds.push(filters.toDate)
  }

  const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

  const countRow = await db
    .prepare(`SELECT COUNT(*) as cnt FROM orders ${whereSql}`)
    .bind(...binds)
    .first<{ cnt: number }>()
  const total = countRow?.cnt || 0

  const pageSize = filters.pageSize && filters.pageSize > 0 ? filters.pageSize : 10
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const page = filters.page && filters.page > 0 ? Math.min(filters.page, totalPages) : 1
  const offset = (page - 1) * pageSize

  const { results } = await db
    .prepare(`SELECT * FROM orders ${whereSql} ORDER BY created_at DESC LIMIT ? OFFSET ?`)
    .bind(...binds, pageSize, offset)
    .all<OrderRow>()

  return { orders: results || [], total, page, pageSize, totalPages }
}

/** Xuất CSV đơn hàng (tương tự customersToCsv) — mở được đúng dấu tiếng Việt trong Excel (UTF-8 BOM) */
function csvEscapeOrder(value: string | number | null | undefined): string {
  const s = value === null || value === undefined ? '' : String(value)
  if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"'
  return s
}

export function ordersToCsv(orders: OrderRow[], paymentLabels: Record<string, string> = {}): string {
  const headers = [
    'Ma don hang',
    'Khach hang',
    'Dien thoai',
    'Email',
    'Dia chi',
    'So luong SP',
    'Tong tien (VND)',
    'Phuong thuc thanh toan',
    'Kenh dat hang',
    'Trang thai',
    'Ngay dat'
  ]
  const lines = [headers.map(csvEscapeOrder).join(',')]
  for (const o of orders) {
    lines.push(
      [
        csvEscapeOrder(o.order_code),
        csvEscapeOrder(o.customer_name),
        csvEscapeOrder(o.phone),
        csvEscapeOrder(o.email || ''),
        csvEscapeOrder(o.address),
        csvEscapeOrder(o.total_quantity),
        csvEscapeOrder(o.total_amount),
        csvEscapeOrder(paymentLabels[o.payment_method] || o.payment_method),
        csvEscapeOrder(ORDER_SOURCE_LABELS[o.source || 'website'] || o.source || ''),
        csvEscapeOrder(ORDER_STATUS_LABELS[o.status as OrderStatus] || o.status),
        csvEscapeOrder(o.created_at)
      ].join(',')
    )
  }
  return '\uFEFF' + lines.join('\r\n') + '\r\n'
}

/** Sinh mã đơn hàng — dùng chung cho cả checkout website và Admin tạo đơn thủ công */
export function generateOrderCode(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const h = String(now.getHours()).padStart(2, '0')
  const mi = String(now.getMinutes()).padStart(2, '0')
  const s = String(now.getSeconds()).padStart(2, '0')
  const r = String(Math.floor(Math.random() * 1000)).padStart(3, '0')
  return `HLA-${y}${m}${d}-${h}${mi}${s}-${r}`
}

export interface CreateManualOrderInput {
  customer_name: string
  phone: string
  email?: string | null
  address: string
  note?: string | null
  payment_method: string
  status?: OrderStatus
  items: Array<{ sku: string; product_name: string; price: number; quantity: number }>
}

/** Admin tạo đơn hàng thủ công (ví dụ khách gọi điện/đặt tại quầy) — source = 'admin' để phân biệt với đơn website */
export async function createManualOrder(db: D1Database, input: CreateManualOrderInput): Promise<{ id: number; order_code: string }> {
  const orderCode = generateOrderCode()
  const totalQuantity = input.items.reduce((sum, it) => sum + it.quantity, 0)
  const totalAmount = input.items.reduce((sum, it) => sum + it.price * it.quantity, 0)

  const insertOrder = await db
    .prepare(
      `INSERT INTO orders (order_code, customer_name, phone, email, address, note, total_quantity, total_amount, source, payment_method, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'admin', ?, ?)`
    )
    .bind(
      orderCode,
      input.customer_name,
      input.phone,
      input.email || null,
      input.address,
      input.note || null,
      totalQuantity,
      totalAmount,
      input.payment_method,
      input.status || 'moi'
    )
    .run()

  const orderId = Number(insertOrder.meta.last_row_id)

  const itemStatements = input.items.map((item) =>
    db
      .prepare(`INSERT INTO order_items (order_id, sku, product_name, price, quantity, subtotal) VALUES (?, ?, ?, ?, ?, ?)`)
      .bind(orderId, item.sku, item.product_name, item.price, item.quantity, item.price * item.quantity)
  )
  if (itemStatements.length > 0) await db.batch(itemStatements)

  return { id: orderId, order_code: orderCode }
}
