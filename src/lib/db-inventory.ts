// ==================== Module "Kho hàng" (/admin/kho-hang) ====================
// HLA FreshFarm chỉ có 1 địa điểm lưu trữ thật (kho tại xưởng Quảng Trị), khác ảnh tham chiếu
// (mô hình chuỗi rau củ nhiều kho: Kho chính/Kho mát/Kho phụ) — nên module này quản lý tồn kho
// theo SẢN PHẨM, không theo warehouse giả. "Chuyển kho" trong ảnh mẫu được thay bằng "Kiểm kho"
// (điều chỉnh theo số đếm thực tế) vì phù hợp hơn với quy mô 1 kho duy nhất.
//
// LƯU Ý: Module Kho hàng dùng StockLevel (du_hang/sap_het/het_hang) — CHỈ dựa trên số lượng
// tồn kho so với mức tối thiểu, KHÁC với ProductStatus của module Sản phẩm (dang_ban/an/...)
// vốn còn phụ thuộc cờ is_active. Không dùng getProductStatus() ở đây để tránh nhãn sai
// (ví dụ 1 sản phẩm đang ẩn nhưng vẫn đủ hàng phải hiển thị "Đủ hàng", không phải "Đang ẩn").

export type StockTxnType = 'nhap' | 'xuat' | 'kiemke'

export const STOCK_TXN_LABELS: Record<StockTxnType, string> = {
  nhap: 'Nhập kho',
  xuat: 'Xuất kho',
  kiemke: 'Kiểm kho'
}

export const STOCK_TXN_ICONS: Record<StockTxnType, string> = {
  nhap: 'fa-arrow-down',
  xuat: 'fa-arrow-up',
  kiemke: 'fa-clipboard-check'
}

export interface StockTransactionRow {
  id: number
  product_id: number
  type: StockTxnType
  quantity: number
  stock_before: number
  stock_after: number
  note: string | null
  created_by: string | null
  created_at: string
  product_name?: string
  product_sku?: string
  product_unit?: string | null
  product_image?: string | null
}

/** 1 dòng trong bảng tồn kho — sản phẩm + trạng thái + giá trị tồn kho tính sẵn */
export interface InventoryItem {
  id: number
  sku: string
  name: string
  image: string | null
  category_id: number
  category_name: string
  unit: string | null
  stock_quantity: number
  stock_min: number
  price_sale: number
  is_active: number
  status: StockLevel
  inventory_value: number
}

export interface InventoryListFilters {
  categoryId?: number
  status?: 'du_hang' | 'sap_het' | 'het_hang'
  query?: string
}

/** Trạng thái tồn kho rút gọn dùng riêng cho module Kho hàng (chỉ 3 mức, không phân biệt is_active
 *  như ProductStatus của module Sản phẩm — vì kho quan tâm tới SỐ LƯỢNG thực tế bất kể có đang bán không) */
export type StockLevel = 'du_hang' | 'sap_het' | 'het_hang'

export const STOCK_LEVEL_LABELS: Record<StockLevel, string> = {
  du_hang: 'Đủ hàng',
  sap_het: 'Sắp hết',
  het_hang: 'Hết hàng'
}

export function getStockLevel(stockQuantity: number, stockMin: number): StockLevel {
  if (stockQuantity <= 0) return 'het_hang'
  if (stockQuantity <= stockMin) return 'sap_het'
  return 'du_hang'
}

const STOCK_LEVEL_CASE_SQL = `
  CASE
    WHEN p.stock_quantity <= 0 THEN 'het_hang'
    WHEN p.stock_quantity <= p.stock_min THEN 'sap_het'
    ELSE 'du_hang'
  END
`

/** Danh sách tồn kho có lọc (danh mục / mức tồn / tìm kiếm) — dùng cho bảng chính /admin/kho-hang */
export async function listInventory(db: D1Database, filters: InventoryListFilters = {}): Promise<InventoryItem[]> {
  const conditions: string[] = []
  const binds: any[] = []

  if (filters.categoryId) {
    conditions.push('p.category_id = ?')
    binds.push(filters.categoryId)
  }
  if (filters.status) {
    conditions.push(`${STOCK_LEVEL_CASE_SQL} = ?`)
    binds.push(filters.status)
  }
  if (filters.query) {
    conditions.push('(p.name LIKE ? OR p.sku LIKE ?)')
    const q = `%${filters.query}%`
    binds.push(q, q)
  }

  const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

  const { results } = await db
    .prepare(
      `SELECT p.id, p.sku, p.name, p.image, p.category_id, c.name as category_name, p.unit,
              p.stock_quantity, p.stock_min, p.price_sale, p.is_active
       FROM products p JOIN categories c ON c.id = p.category_id
       ${whereSql}
       ORDER BY p.sort_order ASC, p.id ASC`
    )
    .bind(...binds)
    .all<{
      id: number
      sku: string
      name: string
      image: string | null
      category_id: number
      category_name: string
      unit: string | null
      stock_quantity: number
      stock_min: number
      price_sale: number
      is_active: number
    }>()

  return (results || []).map((r) => ({
    ...r,
    status: getStockLevel(r.stock_quantity, r.stock_min),
    inventory_value: r.stock_quantity * r.price_sale
  }))
}

export interface InventorySummary {
  totalValue: number
  totalQuantity: number
  lowStockCount: number
  outOfStockCount: number
  productCount: number
}

/** KPI tổng quan kho — số liệu THẬT tính trực tiếp từ D1 tại thời điểm tải trang */
export async function getInventorySummary(db: D1Database): Promise<InventorySummary> {
  const row = await db
    .prepare(
      `SELECT
         COUNT(*) as product_count,
         COALESCE(SUM(stock_quantity), 0) as total_quantity,
         COALESCE(SUM(stock_quantity * price_sale), 0) as total_value,
         SUM(CASE WHEN stock_quantity > 0 AND stock_quantity <= stock_min THEN 1 ELSE 0 END) as low_stock,
         SUM(CASE WHEN stock_quantity <= 0 THEN 1 ELSE 0 END) as out_of_stock
       FROM products`
    )
    .first<{ product_count: number; total_quantity: number; total_value: number; low_stock: number; out_of_stock: number }>()

  return {
    totalValue: row?.total_value || 0,
    totalQuantity: row?.total_quantity || 0,
    lowStockCount: row?.low_stock || 0,
    outOfStockCount: row?.out_of_stock || 0,
    productCount: row?.product_count || 0
  }
}

/** Phân bổ giá trị tồn kho theo danh mục — thay cho donut "theo kho" trong ảnh mẫu (HLA chỉ có 1 kho),
 *  dùng đúng dữ liệu thật (3 danh mục sản phẩm) để vẽ biểu đồ tròn "Tổng quan tồn kho" */
export interface InventoryByCategory {
  id: number
  name: string
  value: number
  percent: number
}

export async function getInventoryByCategory(db: D1Database): Promise<InventoryByCategory[]> {
  const { results } = await db
    .prepare(
      `SELECT c.id as id, c.name as name, COALESCE(SUM(p.stock_quantity * p.price_sale), 0) as value
       FROM categories c LEFT JOIN products p ON p.category_id = c.id
       GROUP BY c.id ORDER BY c.sort_order ASC`
    )
    .all<{ id: number; name: string; value: number }>()

  const rows = results || []
  const totalValue = rows.reduce((sum, r) => sum + r.value, 0)
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    value: r.value,
    percent: totalValue > 0 ? Math.round((r.value / totalValue) * 1000) / 10 : 0
  }))
}

/** Top N sản phẩm sắp hết/hết hàng, sắp theo mức độ khan hiếm nhất trước — dùng cho sidebar "Sản phẩm sắp hết" */
export async function getLowStockItems(db: D1Database, limit = 5): Promise<InventoryItem[]> {
  const { results } = await db
    .prepare(
      `SELECT p.id, p.sku, p.name, p.image, p.category_id, c.name as category_name, p.unit,
              p.stock_quantity, p.stock_min, p.price_sale, p.is_active
       FROM products p JOIN categories c ON c.id = p.category_id
       WHERE p.stock_quantity <= p.stock_min
       ORDER BY (CAST(p.stock_quantity AS REAL) / p.stock_min) ASC, p.stock_quantity ASC
       LIMIT ?`
    )
    .bind(limit)
    .all<{
      id: number
      sku: string
      name: string
      image: string | null
      category_id: number
      category_name: string
      unit: string | null
      stock_quantity: number
      stock_min: number
      price_sale: number
      is_active: number
    }>()

  return (results || []).map((r) => ({
    ...r,
    status: getStockLevel(r.stock_quantity, r.stock_min),
    inventory_value: r.stock_quantity * r.price_sale
  }))
}

/** Giao dịch kho gần đây (nhập/xuất/kiểm kho) kèm thông tin sản phẩm — dùng cho sidebar "Giao dịch kho gần đây" và tab lịch sử */
export async function listRecentTransactions(db: D1Database, limit = 5): Promise<StockTransactionRow[]> {
  const { results } = await db
    .prepare(
      `SELECT t.*, p.name as product_name, p.sku as product_sku, p.unit as product_unit, p.image as product_image
       FROM stock_transactions t JOIN products p ON p.id = t.product_id
       ORDER BY t.created_at DESC, t.id DESC
       LIMIT ?`
    )
    .bind(limit)
    .all<StockTransactionRow>()
  return results || []
}

export interface TransactionListFilters {
  type?: StockTxnType
  productId?: number
  query?: string
}

/** Toàn bộ lịch sử giao dịch kho có lọc — dùng cho các tab Nhập kho/Xuất kho/Kiểm kho (mỗi tab lọc theo type) */
export async function listTransactionsFiltered(db: D1Database, filters: TransactionListFilters = {}): Promise<StockTransactionRow[]> {
  const conditions: string[] = []
  const binds: any[] = []

  if (filters.type) {
    conditions.push('t.type = ?')
    binds.push(filters.type)
  }
  if (filters.productId) {
    conditions.push('t.product_id = ?')
    binds.push(filters.productId)
  }
  if (filters.query) {
    conditions.push('(p.name LIKE ? OR p.sku LIKE ?)')
    const q = `%${filters.query}%`
    binds.push(q, q)
  }

  const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

  const { results } = await db
    .prepare(
      `SELECT t.*, p.name as product_name, p.sku as product_sku, p.unit as product_unit, p.image as product_image
       FROM stock_transactions t JOIN products p ON p.id = t.product_id
       ${whereSql}
       ORDER BY t.created_at DESC, t.id DESC`
    )
    .bind(...binds)
    .all<StockTransactionRow>()
  return results || []
}

export interface CreateStockTransactionInput {
  productId: number
  type: StockTxnType
  /** Số lượng thao tác, LUÔN dương từ form nhập liệu — hàm tự quy đổi dấu theo loại giao dịch.
   *  Với 'kiemke', đây là SỐ LƯỢNG THỰC TẾ đếm được (không phải chênh lệch) — hàm tự tính quantity = actual - current */
  qty: number
  note?: string | null
  createdBy?: string | null
}

/** Ghi nhận 1 giao dịch kho (nhập/xuất/kiểm kho) VÀ cập nhật stock_quantity của sản phẩm tương ứng —
 *  đảm bảo bảng products và lịch sử stock_transactions luôn đồng bộ trong 1 lần gọi.
 *  - nhap: stock_after = stock_before + qty
 *  - xuat: stock_after = stock_before - qty (chặn ở tầng route nếu xuat > tồn kho hiện có)
 *  - kiemke: input.qty là SỐ LƯỢNG THỰC TẾ đếm được, quantity lưu = qty - stock_before (có thể âm/dương/0) */
export async function createStockTransaction(
  db: D1Database,
  input: CreateStockTransactionInput
): Promise<{ stockBefore: number; stockAfter: number }> {
  const product = await db
    .prepare(`SELECT stock_quantity FROM products WHERE id = ?`)
    .bind(input.productId)
    .first<{ stock_quantity: number }>()
  if (!product) throw new Error('Không tìm thấy sản phẩm')

  const stockBefore = product.stock_quantity
  let signedQty: number
  let stockAfter: number

  if (input.type === 'nhap') {
    signedQty = Math.abs(input.qty)
    stockAfter = stockBefore + signedQty
  } else if (input.type === 'xuat') {
    signedQty = -Math.abs(input.qty)
    stockAfter = stockBefore + signedQty
  } else {
    // kiemke: input.qty là số lượng thực tế đếm được
    stockAfter = Math.max(0, Math.round(input.qty))
    signedQty = stockAfter - stockBefore
  }

  if (stockAfter < 0) stockAfter = 0

  await db.batch([
    db.prepare(`UPDATE products SET stock_quantity = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`).bind(stockAfter, input.productId),
    db
      .prepare(
        `INSERT INTO stock_transactions (product_id, type, quantity, stock_before, stock_after, note, created_by)
         VALUES (?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(input.productId, input.type, signedQty, stockBefore, stockAfter, input.note || null, input.createdBy || null)
  ])

  return { stockBefore, stockAfter }
}

/** Xuất CSV lịch sử giao dịch kho — UTF-8 BOM để Excel hiển thị đúng tiếng Việt */
function csvEscapeInv(value: string | number | null | undefined): string {
  const s = value === null || value === undefined ? '' : String(value)
  if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"'
  return s
}

export function transactionsToCsv(rows: StockTransactionRow[]): string {
  const headers = ['Ngay', 'Loai giao dich', 'San pham', 'SKU', 'So luong thay doi', 'Ton truoc', 'Ton sau', 'Ghi chu', 'Nguoi thuc hien']
  const lines = [headers.map(csvEscapeInv).join(',')]
  for (const t of rows) {
    lines.push(
      [
        csvEscapeInv(new Date(t.created_at).toLocaleString('vi-VN')),
        csvEscapeInv(STOCK_TXN_LABELS[t.type]),
        csvEscapeInv(t.product_name || ''),
        csvEscapeInv(t.product_sku || ''),
        csvEscapeInv(t.quantity),
        csvEscapeInv(t.stock_before),
        csvEscapeInv(t.stock_after),
        csvEscapeInv(t.note || ''),
        csvEscapeInv(t.created_by || '')
      ]
        .map(csvEscapeInv)
        .join(',')
    )
  }
  return '\uFEFF' + lines.join('\n')
}

/** Xuất CSV tồn kho hiện tại — UTF-8 BOM */
export function inventoryToCsv(items: InventoryItem[]): string {
  const headers = ['SKU', 'Ten san pham', 'Danh muc', 'Ton kho', 'Don vi', 'Gia ban', 'Gia tri ton', 'Trang thai']
  const lines = [headers.map(csvEscapeInv).join(',')]
  for (const it of items) {
    const statusLabel = STOCK_LEVEL_LABELS[it.status] ? { du_hang: 'Du hang', sap_het: 'Sap het', het_hang: 'Het hang' }[it.status] : 'Du hang'
    lines.push(
      [
        csvEscapeInv(it.sku),
        csvEscapeInv(it.name),
        csvEscapeInv(it.category_name),
        csvEscapeInv(it.stock_quantity),
        csvEscapeInv(it.unit || ''),
        csvEscapeInv(it.price_sale),
        csvEscapeInv(it.inventory_value),
        csvEscapeInv(statusLabel)
      ]
        .map(csvEscapeInv)
        .join(',')
    )
  }
  return '\uFEFF' + lines.join('\n')
}
