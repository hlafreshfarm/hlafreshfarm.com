// Data-access layer cho sản phẩm & danh mục — đọc/ghi trực tiếp từ Cloudflare D1.
// Thay thế cho src/data/products.ts (dữ liệu tĩnh cũ) để Admin có thể CRUD sản phẩm thật.

export interface Category {
  id: number
  slug: string
  name: string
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

/** Lấy tất cả danh mục, sắp theo sort_order */
export async function listCategories(db: D1Database): Promise<Category[]> {
  const { results } = await db.prepare(`SELECT * FROM categories ORDER BY sort_order ASC`).all<Category>()
  return results || []
}

/** Lấy sản phẩm đang hiển thị (is_active = 1), dùng cho trang public */
export async function listActiveProducts(db: D1Database): Promise<Product[]> {
  const { results } = await db
    .prepare(
      `SELECT p.*, c.slug as category_slug, c.name as category_name
       FROM products p JOIN categories c ON c.id = p.category_id
       WHERE p.is_active = 1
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

/** Lấy 1 sản phẩm theo slug (chỉ sản phẩm đang hiển thị) */
export async function getActiveProductBySlug(db: D1Database, slug: string): Promise<Product | null> {
  const row = await db
    .prepare(
      `SELECT p.*, c.slug as category_slug, c.name as category_name
       FROM products p JOIN categories c ON c.id = p.category_id
       WHERE p.slug = ? AND p.is_active = 1`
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
