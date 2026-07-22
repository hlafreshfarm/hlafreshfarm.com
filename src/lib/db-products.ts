// Data-access layer cho sản phẩm & danh mục — đọc/ghi trực tiếp từ Cloudflare D1.
// Thay thế cho src/data/products.ts (dữ liệu tĩnh cũ) để Admin có thể CRUD sản phẩm thật.

export interface Category {
  id: number
  slug: string
  name: string
  description: string | null
  is_active: number
  sort_order: number
}

export interface ProductRow {
  id: number
  slug: string
  sku: string
  category_id: number
  category_slug?: string
  category_name?: string
  name: string
  short_desc: string | null
  image: string | null
  badge: string | null
  features: string | null // JSON string
  price_original: number
  price_sale: number
  unit: string | null
  theme: string | null
  icon: string | null
  is_active: number
  sort_order: number
  stock_quantity: number
  stock_min: number
}

export interface Product extends Omit<ProductRow, 'features'> {
  features: string[]
}

function parseFeatures(row: ProductRow): Product {
  let features: string[] = []
  try {
    features = row.features ? JSON.parse(row.features) : []
  } catch {
    features = []
  }
  return { ...row, features }
}

export function formatPrice(value: number): string {
  return value.toLocaleString('vi-VN') + 'đ'
}

/** Lấy tất cả danh mục (kể cả đang ẩn), sắp theo sort_order — dùng cho dropdown chọn danh mục trong form sản phẩm */
export async function listCategories(db: D1Database): Promise<Category[]> {
  const { results } = await db.prepare(`SELECT * FROM categories ORDER BY sort_order ASC`).all<Category>()
  return results || []
}

/** Lấy các danh mục đang hiển thị (is_active = 1), dùng cho nút lọc danh mục ở trang public /products */
export async function listActiveCategories(db: D1Database): Promise<Category[]> {
  const { results } = await db
    .prepare(`SELECT * FROM categories WHERE is_active = 1 ORDER BY sort_order ASC`)
    .all<Category>()
  return results || []
}

/** Lấy sản phẩm đang hiển thị (is_active = 1), dùng cho trang public.
 *  Ẩn cả sản phẩm thuộc danh mục đang bị ẩn (c.is_active = 0), dù sản phẩm đó tự nó vẫn is_active = 1. */
export async function listActiveProducts(db: D1Database): Promise<Product[]> {
  const { results } = await db
    .prepare(
      `SELECT p.*, c.slug as category_slug, c.name as category_name
       FROM products p JOIN categories c ON c.id = p.category_id
       WHERE p.is_active = 1 AND c.is_active = 1
       ORDER BY p.sort_order ASC`
    )
    .all<ProductRow>()
  return (results || []).map(parseFeatures)
}

/** Lấy TẤT CẢ sản phẩm (kể cả đang ẩn), dùng cho trang quản trị */
export async function listAllProducts(db: D1Database): Promise<Product[]> {
  const { results } = await db
    .prepare(
      `SELECT p.*, c.slug as category_slug, c.name as category_name
       FROM products p JOIN categories c ON c.id = p.category_id
       ORDER BY p.sort_order ASC`
    )
    .all<ProductRow>()
  return (results || []).map(parseFeatures)
}

/** Lấy 1 sản phẩm theo slug (chỉ sản phẩm đang hiển thị, và danh mục của nó cũng phải đang hiển thị) */
export async function getActiveProductBySlug(db: D1Database, slug: string): Promise<Product | null> {
  const row = await db
    .prepare(
      `SELECT p.*, c.slug as category_slug, c.name as category_name
       FROM products p JOIN categories c ON c.id = p.category_id
       WHERE p.slug = ? AND p.is_active = 1 AND c.is_active = 1`
    )
    .bind(slug)
    .first<ProductRow>()
  return row ? parseFeatures(row) : null
}

/** Lấy 1 sản phẩm theo id (dùng cho trang quản trị, có thể đang ẩn) */
export async function getProductById(db: D1Database, id: number): Promise<Product | null> {
  const row = await db
    .prepare(
      `SELECT p.*, c.slug as category_slug, c.name as category_name
       FROM products p JOIN categories c ON c.id = p.category_id
       WHERE p.id = ?`
    )
    .bind(id)
    .first<ProductRow>()
  return row ? parseFeatures(row) : null
}

export interface ProductInput {
  slug: string
  sku: string
  category_id: number
  name: string
  short_desc?: string
  image?: string
  badge?: string
  features?: string[]
  price_original: number
  price_sale: number
  unit?: string
  theme?: string
  icon?: string
  is_active?: boolean
  sort_order?: number
  stock_quantity?: number
  stock_min?: number
}

export async function createProduct(db: D1Database, input: ProductInput): Promise<number> {
  const result = await db
    .prepare(
      `INSERT INTO products
        (slug, sku, category_id, name, short_desc, image, badge, features, price_original, price_sale, unit, theme, icon, is_active, sort_order, stock_quantity, stock_min)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      input.slug,
      input.sku,
      input.category_id,
      input.name,
      input.short_desc || null,
      input.image || null,
      input.badge || null,
      JSON.stringify(input.features || []),
      input.price_original,
      input.price_sale,
      input.unit || null,
      input.theme || null,
      input.icon || null,
      input.is_active === false ? 0 : 1,
      input.sort_order ?? 0,
      input.stock_quantity ?? 50,
      input.stock_min ?? 10
    )
    .run()
  return Number(result.meta.last_row_id)
}

export async function updateProduct(db: D1Database, id: number, input: ProductInput): Promise<void> {
  await db
    .prepare(
      `UPDATE products SET
        slug = ?, sku = ?, category_id = ?, name = ?, short_desc = ?, image = ?, badge = ?,
        features = ?, price_original = ?, price_sale = ?, unit = ?, theme = ?, icon = ?,
        is_active = ?, sort_order = ?, stock_quantity = ?, stock_min = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`
    )
    .bind(
      input.slug,
      input.sku,
      input.category_id,
      input.name,
      input.short_desc || null,
      input.image || null,
      input.badge || null,
      JSON.stringify(input.features || []),
      input.price_original,
      input.price_sale,
      input.unit || null,
      input.theme || null,
      input.icon || null,
      input.is_active === false ? 0 : 1,
      input.sort_order ?? 0,
      input.stock_quantity ?? 50,
      input.stock_min ?? 10,
      id
    )
    .run()
}

export async function toggleProductActive(db: D1Database, id: number, isActive: boolean): Promise<void> {
  await db
    .prepare(`UPDATE products SET is_active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`)
    .bind(isActive ? 1 : 0, id)
    .run()
}

export async function deleteProduct(db: D1Database, id: number): Promise<void> {
  await db.prepare(`DELETE FROM products WHERE id = ?`).bind(id).run()
}

/** Số sản phẩm đang hiển thị có tồn kho <= ngưỡng tối thiểu (sắp hết hàng) */
export async function countLowStockProducts(db: D1Database): Promise<number> {
  const row = await db
    .prepare(`SELECT COUNT(*) as cnt FROM products WHERE is_active = 1 AND stock_quantity <= stock_min`)
    .first<{ cnt: number }>()
  return row?.cnt || 0
}

/** Danh sách sản phẩm sắp hết / tồn kho thấp, sắp theo mức độ khan hiếm (tồn kho ít nhất trước) */
export async function listLowStockProducts(db: D1Database, limit = 5): Promise<Product[]> {
  const { results } = await db
    .prepare(
      `SELECT p.*, c.slug as category_slug, c.name as category_name
       FROM products p JOIN categories c ON c.id = p.category_id
       WHERE p.is_active = 1 AND p.stock_quantity <= p.stock_min * 1.5
       ORDER BY (CAST(p.stock_quantity AS REAL) / p.stock_min) ASC
       LIMIT ?`
    )
    .bind(limit)
    .all<ProductRow>()
  return (results || []).map(parseFeatures)
}

// ==================== Module "Sản phẩm" — trang quản trị /admin/san-pham ====================

/** Trạng thái hiển thị của 1 sản phẩm, dùng cho badge cột "Trạng thái" + bộ lọc.
 *  - Sản phẩm đang ẩn (is_active = 0) luôn hiển thị "an", bất kể tồn kho
 *  - Sản phẩm đang hiển thị (is_active = 1) chia theo tồn kho: het_hang / sap_het / dang_ban */
export type ProductStatus = 'dang_ban' | 'sap_het' | 'het_hang' | 'an'

export const PRODUCT_STATUS_LABELS: Record<ProductStatus, string> = {
  dang_ban: 'Đang bán',
  sap_het: 'Sắp hết',
  het_hang: 'Hết hàng',
  an: 'Đang ẩn'
}

export function getProductStatus(p: { is_active: number; stock_quantity: number; stock_min: number }): ProductStatus {
  if (!p.is_active) return 'an'
  if (p.stock_quantity <= 0) return 'het_hang'
  if (p.stock_quantity <= p.stock_min) return 'sap_het'
  return 'dang_ban'
}

/** SQL rút gọn để phân loại trạng thái ngay trong câu truy vấn (dùng cho lọc + đếm KPI) */
const STATUS_CASE_SQL = `
  CASE
    WHEN p.is_active = 0 THEN 'an'
    WHEN p.stock_quantity <= 0 THEN 'het_hang'
    WHEN p.stock_quantity <= p.stock_min THEN 'sap_het'
    ELSE 'dang_ban'
  END
`

export interface ProductsSummary {
  total: number
  dangBan: number
  hetHang: number
  sapHet: number
  an: number
  /** Tổng giá trị tồn kho = SUM(tồn kho * giá bán) toàn bộ sản phẩm */
  inventoryValue: number
}

/** Tổng hợp KPI cho trang /admin/san-pham — số liệu THẬT tính trực tiếp từ D1 tại thời điểm tải trang */
export async function getProductsSummary(db: D1Database): Promise<ProductsSummary> {
  const row = await db
    .prepare(
      `SELECT
         COUNT(*) as total,
         SUM(CASE WHEN ${STATUS_CASE_SQL} = 'dang_ban' THEN 1 ELSE 0 END) as dang_ban,
         SUM(CASE WHEN ${STATUS_CASE_SQL} = 'het_hang' THEN 1 ELSE 0 END) as het_hang,
         SUM(CASE WHEN ${STATUS_CASE_SQL} = 'sap_het' THEN 1 ELSE 0 END) as sap_het,
         SUM(CASE WHEN ${STATUS_CASE_SQL} = 'an' THEN 1 ELSE 0 END) as an,
         COALESCE(SUM(stock_quantity * price_sale), 0) as inventory_value
       FROM products p`
    )
    .first<{ total: number; dang_ban: number; het_hang: number; sap_het: number; an: number; inventory_value: number }>()

  return {
    total: row?.total || 0,
    dangBan: row?.dang_ban || 0,
    hetHang: row?.het_hang || 0,
    sapHet: row?.sap_het || 0,
    an: row?.an || 0,
    inventoryValue: row?.inventory_value || 0
  }
}

export interface CategoryStat {
  id: number
  name: string
  count: number
  percent: number
}

/** Thống kê tỉ lệ số sản phẩm theo từng danh mục — dùng cho biểu đồ tròn "Thống kê danh mục" */
export async function getCategoryStats(db: D1Database): Promise<CategoryStat[]> {
  const { results } = await db
    .prepare(
      `SELECT c.id as id, c.name as name, COUNT(p.id) as count
       FROM categories c LEFT JOIN products p ON p.category_id = c.id
       GROUP BY c.id ORDER BY c.sort_order ASC`
    )
    .all<{ id: number; name: string; count: number }>()

  const rows = results || []
  const totalCount = rows.reduce((sum, r) => sum + r.count, 0)
  return rows.map((r) => ({
    id: r.id,
    name: r.name,
    count: r.count,
    percent: totalCount > 0 ? Math.round((r.count / totalCount) * 1000) / 10 : 0
  }))
}

/** Số lượng đã bán (không tính đơn đã hủy) theo từng SKU — dùng để LEFT JOIN vào danh sách sản phẩm */
async function getSoldQuantityBySku(db: D1Database): Promise<Map<string, number>> {
  const { results } = await db
    .prepare(
      `SELECT oi.sku as sku, SUM(oi.quantity) as qty
       FROM order_items oi JOIN orders o ON o.id = oi.order_id
       WHERE o.status != 'huy'
       GROUP BY oi.sku`
    )
    .all<{ sku: string; qty: number }>()
  const map = new Map<string, number>()
  for (const r of results || []) map.set(r.sku, r.qty)
  return map
}

export interface ProductListFilters {
  categoryId?: number
  status?: ProductStatus
  priceMin?: number
  priceMax?: number
  query?: string
  page?: number
  pageSize?: number
}

export interface ProductListItem extends Product {
  sold_quantity: number
  status: ProductStatus
}

export interface ProductListResult {
  products: ProductListItem[]
  total: number
  page: number
  pageSize: number
  totalPages: number
}

/** Danh sách sản phẩm có lọc + phân trang — dùng cho trang quản trị /admin/san-pham */
export async function listProductsFiltered(db: D1Database, filters: ProductListFilters): Promise<ProductListResult> {
  const conditions: string[] = []
  const binds: any[] = []

  if (filters.categoryId) {
    conditions.push('p.category_id = ?')
    binds.push(filters.categoryId)
  }
  if (filters.status) {
    conditions.push(`${STATUS_CASE_SQL} = ?`)
    binds.push(filters.status)
  }
  if (filters.priceMin !== undefined && !isNaN(filters.priceMin)) {
    conditions.push('p.price_sale >= ?')
    binds.push(filters.priceMin)
  }
  if (filters.priceMax !== undefined && !isNaN(filters.priceMax)) {
    conditions.push('p.price_sale <= ?')
    binds.push(filters.priceMax)
  }
  if (filters.query) {
    conditions.push('(p.name LIKE ? OR p.sku LIKE ?)')
    const q = `%${filters.query}%`
    binds.push(q, q)
  }

  const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

  const countRow = await db
    .prepare(`SELECT COUNT(*) as cnt FROM products p ${whereSql}`)
    .bind(...binds)
    .first<{ cnt: number }>()
  const total = countRow?.cnt || 0

  const pageSize = filters.pageSize && filters.pageSize > 0 ? filters.pageSize : 10
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const page = filters.page && filters.page > 0 ? Math.min(filters.page, totalPages) : 1
  const offset = (page - 1) * pageSize

  const [{ results }, soldMap] = await Promise.all([
    db
      .prepare(
        `SELECT p.*, c.slug as category_slug, c.name as category_name
         FROM products p JOIN categories c ON c.id = p.category_id
         ${whereSql}
         ORDER BY p.sort_order ASC, p.id ASC
         LIMIT ? OFFSET ?`
      )
      .bind(...binds, pageSize, offset)
      .all<ProductRow>(),
    getSoldQuantityBySku(db)
  ])

  const products: ProductListItem[] = (results || []).map((row) => {
    const p = parseFeatures(row)
    return { ...p, sold_quantity: soldMap.get(p.sku) || 0, status: getProductStatus(p) }
  })

  return { products, total, page, pageSize, totalPages }
}

/** Xuất CSV danh sách sản phẩm — mở đúng dấu tiếng Việt trong Excel (UTF-8 BOM) */
function csvEscapeProduct(value: string | number | null | undefined): string {
  const s = value === null || value === undefined ? '' : String(value)
  if (/[",\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"'
  return s
}

export function productsToCsv(products: ProductListItem[]): string {
  const headers = [
    'SKU',
    'Ten san pham',
    'Danh muc',
    'Gia goc (VND)',
    'Gia ban (VND)',
    'Don vi',
    'Ton kho',
    'Ton kho toi thieu',
    'Da ban',
    'Trang thai'
  ]
  const lines = [headers.map(csvEscapeProduct).join(',')]
  for (const p of products) {
    lines.push(
      [
        csvEscapeProduct(p.sku),
        csvEscapeProduct(p.name),
        csvEscapeProduct(p.category_name || ''),
        csvEscapeProduct(p.price_original),
        csvEscapeProduct(p.price_sale),
        csvEscapeProduct(p.unit || ''),
        csvEscapeProduct(p.stock_quantity),
        csvEscapeProduct(p.stock_min),
        csvEscapeProduct(p.sold_quantity),
        csvEscapeProduct(PRODUCT_STATUS_LABELS[p.status])
      ].join(',')
    )
  }
  return '\uFEFF' + lines.join('\r\n') + '\r\n'
}

export interface ProductImportRowResult {
  sku: string
  ok: boolean
  message: string
}

/**
 * Nhập Excel/CSV — cập nhật GIÁ BÁN, GIÁ GỐC và TỒN KHO cho sản phẩm đã có sẵn (khớp theo SKU).
 * Không tạo sản phẩm mới từ file nhập (tạo sản phẩm mới cần đầy đủ slug/ảnh/mô tả... nên dùng form "Thêm sản phẩm"),
 * giúp tránh phát sinh dữ liệu rác/không đầy đủ khi nhập file. Định dạng cột theo đúng thứ tự xuất ra ở productsToCsv().
 */
export async function importProductsFromCsv(db: D1Database, csvText: string): Promise<ProductImportRowResult[]> {
  const lines = csvText.replace(/^\uFEFF/, '').split(/\r\n|\n/).filter((l) => l.trim().length > 0)
  if (lines.length <= 1) return []

  // Parser CSV đơn giản, có hỗ trợ giá trị chứa dấu phẩy trong ngoặc kép
  function parseCsvLine(line: string): string[] {
    const out: string[] = []
    let cur = ''
    let inQuotes = false
    for (let i = 0; i < line.length; i++) {
      const ch = line[i]
      if (inQuotes) {
        if (ch === '"') {
          if (line[i + 1] === '"') { cur += '"'; i++ } else inQuotes = false
        } else cur += ch
      } else {
        if (ch === '"') inQuotes = true
        else if (ch === ',') { out.push(cur); cur = '' }
        else cur += ch
      }
    }
    out.push(cur)
    return out
  }

  const results: ProductImportRowResult[] = []
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i])
    const sku = (cols[0] || '').trim()
    if (!sku) continue

    const priceOriginal = Number(String(cols[3] || '').replace(/[^\d.-]/g, ''))
    const priceSale = Number(String(cols[4] || '').replace(/[^\d.-]/g, ''))
    const stockQuantity = Number(String(cols[6] || '').replace(/[^\d.-]/g, ''))
    const stockMin = Number(String(cols[7] || '').replace(/[^\d.-]/g, ''))

    const existing = await db.prepare(`SELECT id FROM products WHERE sku = ?`).bind(sku).first<{ id: number }>()
    if (!existing) {
      results.push({ sku, ok: false, message: 'Không tìm thấy SKU trong hệ thống — bỏ qua' })
      continue
    }

    const sets: string[] = []
    const binds: any[] = []
    if (!isNaN(priceOriginal) && priceOriginal >= 0) { sets.push('price_original = ?'); binds.push(priceOriginal) }
    if (!isNaN(priceSale) && priceSale >= 0) { sets.push('price_sale = ?'); binds.push(priceSale) }
    if (!isNaN(stockQuantity) && stockQuantity >= 0) { sets.push('stock_quantity = ?'); binds.push(stockQuantity) }
    if (!isNaN(stockMin) && stockMin >= 0) { sets.push('stock_min = ?'); binds.push(stockMin) }

    if (sets.length === 0) {
      results.push({ sku, ok: false, message: 'Không có dữ liệu hợp lệ để cập nhật' })
      continue
    }

    sets.push('updated_at = CURRENT_TIMESTAMP')
    await db.prepare(`UPDATE products SET ${sets.join(', ')} WHERE id = ?`).bind(...binds, existing.id).run()
    results.push({ sku, ok: true, message: 'Đã cập nhật giá / tồn kho' })
  }
  return results
}

// ==================== Module "Danh mục" — trang quản trị /admin/danh-muc ====================

export interface CategoryWithCount extends Category {
  /** Số sản phẩm thuộc danh mục này (kể cả sản phẩm đang ẩn) */
  product_count: number
}

/** Danh sách đầy đủ danh mục kèm số sản phẩm — dùng cho bảng chính của trang quản trị /admin/danh-muc.
 *  Hỗ trợ lọc theo trạng thái (hien/an) và tìm kiếm theo tên/mô tả. */
export interface CategoryListFilters {
  status?: 'hien' | 'an'
  query?: string
}

export async function listCategoriesWithCounts(db: D1Database, filters: CategoryListFilters = {}): Promise<CategoryWithCount[]> {
  const conditions: string[] = []
  const binds: any[] = []

  if (filters.status === 'hien') conditions.push('c.is_active = 1')
  else if (filters.status === 'an') conditions.push('c.is_active = 0')

  if (filters.query) {
    conditions.push('(c.name LIKE ? OR c.description LIKE ?)')
    const q = `%${filters.query}%`
    binds.push(q, q)
  }

  const whereSql = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : ''

  const { results } = await db
    .prepare(
      `SELECT c.*, COUNT(p.id) as product_count
       FROM categories c LEFT JOIN products p ON p.category_id = c.id
       ${whereSql}
       GROUP BY c.id
       ORDER BY c.sort_order ASC, c.id ASC`
    )
    .bind(...binds)
    .all<CategoryWithCount>()
  return results || []
}

export async function getCategoryById(db: D1Database, id: number): Promise<Category | null> {
  return (await db.prepare(`SELECT * FROM categories WHERE id = ?`).bind(id).first<Category>()) || null
}

export async function getCategoryBySlug(db: D1Database, slug: string): Promise<Category | null> {
  return (await db.prepare(`SELECT * FROM categories WHERE slug = ?`).bind(slug).first<Category>()) || null
}

/** Số sản phẩm hiện đang thuộc 1 danh mục — dùng để chặn ẩn/xóa danh mục còn sản phẩm */
export async function countProductsInCategory(db: D1Database, categoryId: number): Promise<number> {
  const row = await db
    .prepare(`SELECT COUNT(*) as cnt FROM products WHERE category_id = ?`)
    .bind(categoryId)
    .first<{ cnt: number }>()
  return row?.cnt || 0
}

export interface CategoriesSummary {
  total: number
  dangHienThi: number
  an: number
}

/** Tổng hợp KPI cho thẻ "Tổng quan danh mục" — số liệu THẬT tính trực tiếp từ D1 tại thời điểm tải trang */
export async function getCategoriesSummary(db: D1Database): Promise<CategoriesSummary> {
  const row = await db
    .prepare(
      `SELECT
         COUNT(*) as total,
         SUM(CASE WHEN is_active = 1 THEN 1 ELSE 0 END) as dang_hien_thi,
         SUM(CASE WHEN is_active = 0 THEN 1 ELSE 0 END) as an
       FROM categories`
    )
    .first<{ total: number; dang_hien_thi: number; an: number }>()
  return {
    total: row?.total || 0,
    dangHienThi: row?.dang_hien_thi || 0,
    an: row?.an || 0
  }
}

/** Top danh mục có nhiều sản phẩm nhất — dùng cho thẻ "Danh mục phổ biến" ở sidebar */
export async function getPopularCategories(db: D1Database, limit = 5): Promise<CategoryWithCount[]> {
  const { results } = await db
    .prepare(
      `SELECT c.*, COUNT(p.id) as product_count
       FROM categories c LEFT JOIN products p ON p.category_id = c.id
       GROUP BY c.id
       ORDER BY product_count DESC, c.sort_order ASC
       LIMIT ?`
    )
    .bind(limit)
    .all<CategoryWithCount>()
  return results || []
}

export interface CategoryInput {
  slug: string
  name: string
  description?: string
  is_active?: boolean
  sort_order?: number
}

export async function createCategory(db: D1Database, input: CategoryInput): Promise<number> {
  const result = await db
    .prepare(`INSERT INTO categories (slug, name, description, is_active, sort_order) VALUES (?, ?, ?, ?, ?)`)
    .bind(input.slug, input.name, input.description || null, input.is_active === false ? 0 : 1, input.sort_order ?? 0)
    .run()
  return Number(result.meta.last_row_id)
}

export async function updateCategory(db: D1Database, id: number, input: CategoryInput): Promise<void> {
  await db
    .prepare(
      `UPDATE categories SET slug = ?, name = ?, description = ?, is_active = ?, sort_order = ? WHERE id = ?`
    )
    .bind(input.slug, input.name, input.description || null, input.is_active === false ? 0 : 1, input.sort_order ?? 0, id)
    .run()
}

export async function toggleCategoryActive(db: D1Database, id: number, isActive: boolean): Promise<void> {
  await db.prepare(`UPDATE categories SET is_active = ? WHERE id = ?`).bind(isActive ? 1 : 0, id).run()
}

export async function deleteCategory(db: D1Database, id: number): Promise<void> {
  await db.prepare(`DELETE FROM categories WHERE id = ?`).bind(id).run()
}

/** Sinh slug danh mục từ tên, dùng khi Admin thêm danh mục mới không tự nhập slug:
 *  bỏ dấu tiếng Việt, chuyển thường, thay khoảng trắng bằng "-", chỉ giữ chữ/số/gạch ngang
 *  (khác với slugifyCode() của Phương thức thanh toán vốn dùng "_" — danh mục theo đúng quy ước slug hiện có: nhang-thom, dac-san-que...) */
export function slugifyCategorySlug(name: string): string {
  const noDiacritics = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/gi, 'd')
  return noDiacritics
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
}
