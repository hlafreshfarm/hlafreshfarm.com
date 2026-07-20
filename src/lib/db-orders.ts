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
