// Data-access layer cho module "Báo cáo" (/admin/bao-cao) — tổng hợp doanh thu, đơn hàng, khách hàng mới,
// sản phẩm bán chạy, phương thức thanh toán theo khoảng thời gian tùy chọn (7/30/90/365 ngày hoặc tùy chỉnh).
//
// LƯU Ý QUAN TRỌNG về "Lợi nhuận ước tính" / "Tổng chi phí" / "Tỷ lệ lợi nhuận":
// Hệ thống hiện KHÔNG lưu giá vốn (cost price) cho từng sản phẩm — bảng products chỉ có price_original/
// price_sale, không có cost_price. Vì vậy các chỉ số lợi nhuận/chi phí dưới đây là ƯỚC TÍNH dựa trên một
// tỷ suất lợi nhuận trung bình giả định cho ngành hàng đặc sản khô (nhang, nụ hương, đặc sản quê) — KHÔNG
// phải số liệu giá vốn thực tế ghi nhận theo từng đơn hàng. Điều này được thể hiện rõ bằng nhãn "ước tính"
// trên toàn bộ UI, đúng theo tinh thần của ảnh giao diện tham chiếu (ảnh cũng ghi "Lợi nhuận ƯỚC TÍNH").
// Khi hệ thống bổ sung giá vốn thật (migration thêm cột cost_price vào products), có thể thay thế
// ASSUMED_MARGIN_RATIO bằng phép tính lợi nhuận thật từ dữ liệu giá vốn theo từng đơn hàng.
export const ASSUMED_MARGIN_RATIO = 0.35 // 35% lợi nhuận / 65% chi phí — giả định trung bình ngành, có thể tinh chỉnh sau

export interface ReportRangeInfo {
  from: string // YYYY-MM-DD
  to: string
  rangeKey: string // '7' | '30' | '90' | '365' | 'custom'
  days: number
}

const RANGE_DAYS: Record<string, number> = { '7': 7, '30': 30, '90': 90, '365': 365 }

function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10)
}

function isValidDate(s: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s + 'T00:00:00Z').getTime())
}

/** Xác định khoảng ngày báo cáo từ query params: ưu tiên from/to tùy chỉnh, nếu không dùng range nhanh (mặc định 7 ngày) */
export function resolveReportRange(rangeKey?: string, fromParam?: string, toParam?: string): ReportRangeInfo {
  if (fromParam && toParam && isValidDate(fromParam) && isValidDate(toParam) && fromParam <= toParam) {
    const days =
      Math.round((new Date(toParam + 'T00:00:00Z').getTime() - new Date(fromParam + 'T00:00:00Z').getTime()) / 86400000) + 1
    return { from: fromParam, to: toParam, rangeKey: 'custom', days }
  }
  const key = rangeKey && RANGE_DAYS[rangeKey] ? rangeKey : '7'
  const days = RANGE_DAYS[key]
  const now = new Date()
  const to = isoDate(now)
  const fromD = new Date(now)
  fromD.setUTCDate(fromD.getUTCDate() - (days - 1))
  return { from: isoDate(fromD), to, rangeKey: key, days }
}

/** Khoảng thời gian ngay trước đó, cùng độ dài — dùng để tính % thay đổi "so với kỳ trước" */
export function previousRange(range: ReportRangeInfo): { from: string; to: string } {
  const toD = new Date(range.from + 'T00:00:00Z')
  toD.setUTCDate(toD.getUTCDate() - 1)
  const fromD = new Date(toD)
  fromD.setUTCDate(fromD.getUTCDate() - (range.days - 1))
  return { from: isoDate(fromD), to: isoDate(toD) }
}

/** Định dạng ngày kiểu Việt Nam dd/mm/yyyy từ chuỗi YYYY-MM-DD */
export function formatDateVN(iso: string): string {
  const [y, m, d] = iso.split('-')
  return `${d}/${m}/${y}`
}

export interface ReportOverview {
  totalRevenue: number
  orderCount: number
  avgOrderValue: number
  soldQty: number
}

/** Tổng quan doanh thu/đơn hàng/sản phẩm đã bán trong khoảng [from, to] — không tính đơn đã hủy */
export async function getReportOverview(db: D1Database, from: string, to: string): Promise<ReportOverview> {
  const row = await db
    .prepare(
      `SELECT
         COUNT(*) as order_count,
         COALESCE(SUM(total_amount), 0) as total_revenue,
         COALESCE(SUM(total_quantity), 0) as sold_qty
       FROM orders
       WHERE status != 'huy' AND date(created_at) BETWEEN ? AND ?`
    )
    .bind(from, to)
    .first<{ order_count: number; total_revenue: number; sold_qty: number }>()

  const orderCount = row?.order_count || 0
  const totalRevenue = row?.total_revenue || 0
  return {
    totalRevenue,
    orderCount,
    soldQty: row?.sold_qty || 0,
    avgOrderValue: orderCount > 0 ? Math.round(totalRevenue / orderCount) : 0
  }
}

/** Số khách hàng MỚI (đơn hàng đầu tiên rơi vào khoảng [from, to]) — theo số điện thoại */
export async function getNewCustomersCount(db: D1Database, from: string, to: string): Promise<number> {
  const row = await db
    .prepare(
      `SELECT COUNT(*) as cnt FROM (
         SELECT phone, MIN(date(created_at)) as first_date FROM orders GROUP BY phone
       ) t WHERE t.first_date BETWEEN ? AND ?`
    )
    .bind(from, to)
    .first<{ cnt: number }>()
  return row?.cnt || 0
}

export interface RevenuePointRange {
  date: string
  revenue: number
}

/** Chuỗi doanh thu theo từng ngày trong khoảng [from, to], điền 0 cho ngày không có đơn */
export async function getRevenueSeriesRange(db: D1Database, from: string, to: string): Promise<RevenuePointRange[]> {
  const { results } = await db
    .prepare(
      `SELECT date(created_at) as date, COALESCE(SUM(total_amount), 0) as revenue
       FROM orders WHERE status != 'huy' AND date(created_at) BETWEEN ? AND ?
       GROUP BY date(created_at)`
    )
    .bind(from, to)
    .all<RevenuePointRange>()

  const byDate = new Map<string, number>()
  for (const r of results || []) byDate.set(r.date, r.revenue)

  const series: RevenuePointRange[] = []
  const cur = new Date(from + 'T00:00:00Z')
  const end = new Date(to + 'T00:00:00Z')
  while (cur.getTime() <= end.getTime()) {
    const key = isoDate(cur)
    series.push({ date: key, revenue: byDate.get(key) || 0 })
    cur.setUTCDate(cur.getUTCDate() + 1)
  }
  return series
}

export interface CategoryRevenueStat {
  id: number
  name: string
  revenue: number
  percent: number
}

/** Doanh thu theo danh mục thực tế của HLA (Nhang Thơm / Nụ Hương Thảo Mộc / Đặc Sản Quê) trong khoảng [from, to] */
export async function getRevenueByCategoryRange(db: D1Database, from: string, to: string): Promise<CategoryRevenueStat[]> {
  const { results } = await db
    .prepare(
      `SELECT c.id as id, c.name as name, COALESCE(SUM(oi.subtotal), 0) as revenue
       FROM categories c
       LEFT JOIN products p ON p.category_id = c.id
       LEFT JOIN order_items oi ON oi.sku = p.sku
       LEFT JOIN orders o ON o.id = oi.order_id AND o.status != 'huy' AND date(o.created_at) BETWEEN ? AND ?
       GROUP BY c.id ORDER BY c.sort_order ASC`
    )
    .bind(from, to)
    .all<{ id: number; name: string; revenue: number }>()

  const rows = results || []
  const total = rows.reduce((s, r) => s + r.revenue, 0)
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    revenue: r.revenue,
    percent: total > 0 ? Math.round((r.revenue / total) * 1000) / 10 : 0
  }))
}

export interface PaymentMethodStat {
  code: string
  name: string
  count: number
  percent: number
}

/** Tỉ lệ đơn hàng theo phương thức thanh toán trong khoảng [from, to] — ghép tên hiển thị từ bảng payment_methods */
export async function getPaymentMethodBreakdownRange(db: D1Database, from: string, to: string): Promise<PaymentMethodStat[]> {
  const { results } = await db
    .prepare(
      `SELECT o.payment_method as code, COUNT(*) as cnt
       FROM orders o
       WHERE o.status != 'huy' AND date(o.created_at) BETWEEN ? AND ?
       GROUP BY o.payment_method ORDER BY cnt DESC`
    )
    .bind(from, to)
    .all<{ code: string; cnt: number }>()

  const rows = results || []
  const total = rows.reduce((s, r) => s + r.cnt, 0)

  const { results: methodRows } = await db.prepare(`SELECT code, name FROM payment_methods`).all<{ code: string; name: string }>()
  const nameMap = new Map<string, string>()
  for (const m of methodRows || []) nameMap.set(m.code, m.name)

  // Với các mã thanh toán cũ/phát sinh không còn trong bảng payment_methods (ví dụ đơn "momo" tạo trước khi
  // Admin cấu hình phương thức này), hiển thị tên viết hoa chữ đầu thay vì để nguyên mã kỹ thuật khó đọc
  const prettify = (code: string) => code.charAt(0).toUpperCase() + code.slice(1).replace(/_/g, ' ')

  return rows.map((r) => ({
    code: r.code,
    name: nameMap.get(r.code) || prettify(r.code),
    count: r.cnt,
    percent: total > 0 ? Math.round((r.cnt / total) * 1000) / 10 : 0
  }))
}

export interface NewCustomerPoint {
  date: string
  count: number
}

/** Số khách hàng mới theo từng ngày trong khoảng [from, to] — dùng cho biểu đồ cột "Khách hàng mới theo ngày" */
export async function getNewCustomersSeriesRange(db: D1Database, from: string, to: string): Promise<NewCustomerPoint[]> {
  const { results } = await db
    .prepare(
      `SELECT first_date as date, COUNT(*) as cnt FROM (
         SELECT phone, MIN(date(created_at)) as first_date FROM orders GROUP BY phone
       ) t WHERE t.first_date BETWEEN ? AND ?
       GROUP BY first_date`
    )
    .bind(from, to)
    .all<{ date: string; cnt: number }>()

  const byDate = new Map<string, number>()
  for (const r of results || []) byDate.set(r.date, r.cnt)

  const series: NewCustomerPoint[] = []
  const cur = new Date(from + 'T00:00:00Z')
  const end = new Date(to + 'T00:00:00Z')
  while (cur.getTime() <= end.getTime()) {
    const key = isoDate(cur)
    series.push({ date: key, count: byDate.get(key) || 0 })
    cur.setUTCDate(cur.getUTCDate() + 1)
  }
  return series
}

export interface ReportBestSeller {
  product_name: string
  category_name: string | null
  unit: string | null
  image: string | null
  total_qty: number
  total_revenue: number
}

/** Top sản phẩm bán chạy trong khoảng [from, to] — kèm đơn vị tính thật (hộp/túi...) của HLA */
export async function getBestSellersRange(db: D1Database, from: string, to: string, limit = 5): Promise<ReportBestSeller[]> {
  const { results } = await db
    .prepare(
      `SELECT
         oi.product_name as product_name,
         MAX(c.name) as category_name,
         MAX(p.unit) as unit,
         MAX(p.image) as image,
         SUM(oi.quantity) as total_qty,
         SUM(oi.subtotal) as total_revenue
       FROM order_items oi
       JOIN orders o ON o.id = oi.order_id
       LEFT JOIN products p ON p.sku = oi.sku
       LEFT JOIN categories c ON c.id = p.category_id
       WHERE o.status != 'huy' AND date(o.created_at) BETWEEN ? AND ?
       GROUP BY oi.product_name
       ORDER BY total_qty DESC
       LIMIT ?`
    )
    .bind(from, to, limit)
    .all<ReportBestSeller>()
  return results || []
}

/** Tỉ lệ đơn bị hủy trong khoảng [from, to] (huy / tổng số đơn tạo trong khoảng, kể cả đơn hủy) */
export async function getCancelRate(
  db: D1Database,
  from: string,
  to: string
): Promise<{ rate: number; cancelCount: number; totalCount: number }> {
  const row = await db
    .prepare(
      `SELECT COUNT(*) as total, SUM(CASE WHEN status = 'huy' THEN 1 ELSE 0 END) as cancelled
       FROM orders WHERE date(created_at) BETWEEN ? AND ?`
    )
    .bind(from, to)
    .first<{ total: number; cancelled: number }>()
  const total = row?.total || 0
  const cancelled = row?.cancelled || 0
  return { rate: total > 0 ? Math.round((cancelled / total) * 1000) / 10 : 0, cancelCount: cancelled, totalCount: total }
}

/**
 * Tỉ lệ khách hàng quay lại (mua ≥ 2 đơn, tính đến hết ngày `to`) trên tổng số khách có đơn trong khoảng [from, to].
 * Thay cho "Tỷ lệ hoàn đơn" ở ảnh tham chiếu — vì hệ thống hiện chưa có khái niệm/ trạng thái "hoàn đơn" (chỉ có
 * moi/dang_xu_ly/dang_giao/da_giao/huy), nên dùng chỉ số THẬT và có ý nghĩa tương đương (đo lường sức khỏe kinh
 * doanh) thay vì bịa số liệu hoàn đơn không tồn tại.
 */
export async function getRepeatCustomerRate(
  db: D1Database,
  from: string,
  to: string
): Promise<{ rate: number; repeatCount: number; totalCustomers: number }> {
  const row = await db
    .prepare(
      `SELECT
         COUNT(*) as total_customers,
         SUM(CASE WHEN order_cnt >= 2 THEN 1 ELSE 0 END) as repeat_customers
       FROM (
         SELECT phone, COUNT(*) as order_cnt FROM orders
         WHERE status != 'huy' AND phone IN (
           SELECT DISTINCT phone FROM orders WHERE date(created_at) BETWEEN ? AND ?
         )
         GROUP BY phone
       )`
    )
    .bind(from, to)
    .first<{ total_customers: number; repeat_customers: number }>()
  const total = row?.total_customers || 0
  const repeatCount = row?.repeat_customers || 0
  return { rate: total > 0 ? Math.round((repeatCount / total) * 1000) / 10 : 0, repeatCount, totalCustomers: total }
}

/** Tính lợi nhuận/chi phí ƯỚC TÍNH từ doanh thu, dựa trên tỷ suất lợi nhuận giả định ASSUMED_MARGIN_RATIO (xem giải thích đầu file) */
export function estimateProfit(revenue: number): { cost: number; profit: number } {
  const profit = Math.round(revenue * ASSUMED_MARGIN_RATIO)
  return { cost: revenue - profit, profit }
}

/** Xuất CSV báo cáo tổng hợp (tương tự ordersToCsv/customersToCsv) — UTF-8 BOM để mở đúng dấu tiếng Việt trong Excel */
function csvEscape(value: string | number | null | undefined): string {
  const s = value === null || value === undefined ? '' : String(value)
  if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"'
  return s
}

export function reportToCsv(params: {
  from: string
  to: string
  overview: ReportOverview
  newCustomers: number
  estimatedProfit: number
  estimatedCost: number
  categoryStats: CategoryRevenueStat[]
  bestSellers: ReportBestSeller[]
  paymentStats: PaymentMethodStat[]
  cancelRate: number
  repeatRate: number
}): string {
  const lines: string[] = []
  lines.push(`Bao cao HLA FreshFarm,${csvEscape(params.from)} den ${csvEscape(params.to)}`)
  lines.push('')
  lines.push('Chi tieu,Gia tri')
  lines.push(`${csvEscape('Tong doanh thu (VND)')},${params.overview.totalRevenue}`)
  lines.push(`${csvEscape('So don hang')},${params.overview.orderCount}`)
  lines.push(`${csvEscape('Khach hang moi')},${params.newCustomers}`)
  lines.push(`${csvEscape('Gia tri don trung binh (VND)')},${params.overview.avgOrderValue}`)
  lines.push(`${csvEscape('San pham da ban (san pham)')},${params.overview.soldQty}`)
  lines.push(`${csvEscape('Loi nhuan uoc tinh (VND)')},${params.estimatedProfit}`)
  lines.push(`${csvEscape('Tong chi phi uoc tinh (VND)')},${params.estimatedCost}`)
  lines.push(`${csvEscape('Ty le huy don (%)')},${params.cancelRate}`)
  lines.push(`${csvEscape('Ty le khach hang mua lai (%)')},${params.repeatRate}`)
  lines.push('')
  lines.push('Doanh thu theo danh muc')
  lines.push('Danh muc,Ty le (%),Doanh thu (VND)')
  for (const cItem of params.categoryStats) lines.push(`${csvEscape(cItem.name)},${cItem.percent},${cItem.revenue}`)
  lines.push('')
  lines.push('San pham ban chay')
  lines.push('San pham,Danh muc,Da ban,Doanh thu (VND)')
  for (const b of params.bestSellers)
    lines.push(`${csvEscape(b.product_name)},${csvEscape(b.category_name || '')},${b.total_qty},${b.total_revenue}`)
  lines.push('')
  lines.push('Phuong thuc thanh toan')
  lines.push('Phuong thuc,Ty le (%),So don')
  for (const p of params.paymentStats) lines.push(`${csvEscape(p.name)},${p.percent},${p.count}`)

  return '\uFEFF' + lines.join('\r\n') + '\r\n'
}
