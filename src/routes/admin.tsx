import { Hono } from 'hono'
import type { Bindings, Variables } from '../index'
import { requireAuth, requireAdmin } from '../middleware/auth'
import { Dashboard } from '../pages/admin/Dashboard'
import { OrdersPage } from '../pages/admin/Orders'
import { ProductsAdminPage } from '../pages/admin/ProductsAdmin'
import { ProductFormPage } from '../pages/admin/ProductForm'
import {
  listOrders,
  getOrderItems,
  countNewOrders,
  countTodayOrders,
  getTodayRevenue,
  getBestSellers,
  updateOrderStatus,
  ORDER_STATUSES,
  type OrderStatus
} from '../lib/db-orders'
import {
  listAllProducts,
  listCategories,
  getProductById,
  createProduct,
  updateProduct,
  toggleProductActive,
  deleteProduct
} from '../lib/db-products'

export const adminRoutes = new Hono<{ Bindings: Bindings; Variables: Variables }>()

adminRoutes.use('*', requireAuth)

// ==================== Dashboard ====================
adminRoutes.get('/', async (c) => {
  const db = c.env.DB
  const user = c.get('user')!

  const [newOrdersCount, todayOrdersCount, bestSellers] = await Promise.all([
    countNewOrders(db),
    countTodayOrders(db),
    getBestSellers(db, 5)
  ])
  const todayRevenue = user.role === 'admin' ? await getTodayRevenue(db) : 0

  return c.html(
    <Dashboard
      user={user}
      newOrdersCount={newOrdersCount}
      todayRevenue={todayRevenue}
      todayOrdersCount={todayOrdersCount}
      bestSellers={bestSellers}
    />
  )
})

// ==================== Orders (admin + staff) ====================
adminRoutes.get('/don-hang', async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const orders = await listOrders(db, 100)

  const itemsByOrderId: Record<number, any[]> = {}
  await Promise.all(
    orders.map(async (o) => {
      itemsByOrderId[o.id] = await getOrderItems(db, o.id)
    })
  )

  return c.html(<OrdersPage user={user} orders={orders} itemsByOrderId={itemsByOrderId} />)
})

adminRoutes.post('/don-hang/:id/trang-thai', async (c) => {
  const db = c.env.DB
  const id = Number(c.req.param('id'))
  const body = await c.req.parseBody()
  const status = String(body.status || '')

  if (!ORDER_STATUSES.includes(status as OrderStatus)) {
    return c.text('Trạng thái không hợp lệ', 400)
  }

  await updateOrderStatus(db, id, status as OrderStatus)
  return c.redirect('/admin/don-hang')
})

// ==================== Products (admin only) ====================
adminRoutes.get('/san-pham', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const products = await listAllProducts(db)
  return c.html(<ProductsAdminPage user={user} products={products} />)
})

adminRoutes.get('/san-pham/them', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const categories = await listCategories(db)
  return c.html(<ProductFormPage user={user} categories={categories} />)
})

adminRoutes.post('/san-pham/them', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const categories = await listCategories(db)
  const body = await c.req.parseBody()

  try {
    const input = parseProductForm(body)
    await createProduct(db, input)
    return c.redirect('/admin/san-pham')
  } catch (err: any) {
    return c.html(
      <ProductFormPage user={user} categories={categories} error={err?.message || 'Có lỗi xảy ra khi tạo sản phẩm.'} />
    )
  }
})

adminRoutes.get('/san-pham/:id/sua', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  const [product, categories] = await Promise.all([getProductById(db, id), listCategories(db)])
  if (!product) return c.text('Không tìm thấy sản phẩm', 404)
  return c.html(<ProductFormPage user={user} categories={categories} product={product} />)
})

adminRoutes.post('/san-pham/:id/sua', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  const categories = await listCategories(db)
  const body = await c.req.parseBody()

  try {
    const input = parseProductForm(body)
    await updateProduct(db, id, input)
    return c.redirect('/admin/san-pham')
  } catch (err: any) {
    const product = await getProductById(db, id)
    return c.html(
      <ProductFormPage
        user={user}
        categories={categories}
        product={product}
        error={err?.message || 'Có lỗi xảy ra khi lưu sản phẩm.'}
      />
    )
  }
})

adminRoutes.post('/san-pham/:id/an-hien', requireAdmin, async (c) => {
  const db = c.env.DB
  const id = Number(c.req.param('id'))
  const product = await getProductById(db, id)
  if (!product) return c.text('Không tìm thấy sản phẩm', 404)
  await toggleProductActive(db, id, !product.is_active)
  return c.redirect('/admin/san-pham')
})

adminRoutes.post('/san-pham/:id/xoa', requireAdmin, async (c) => {
  const db = c.env.DB
  const id = Number(c.req.param('id'))
  await deleteProduct(db, id)
  return c.redirect('/admin/san-pham')
})

function parseProductForm(body: Record<string, any>) {
  const name = String(body.name || '').trim()
  const slug = String(body.slug || '').trim()
  const sku = String(body.sku || '').trim()
  const categoryId = Number(body.category_id)
  const priceOriginal = Number(body.price_original)
  const priceSale = Number(body.price_sale)

  if (!name) throw new Error('Vui lòng nhập tên sản phẩm')
  if (!slug) throw new Error('Vui lòng nhập slug')
  if (!sku) throw new Error('Vui lòng nhập SKU')
  if (!categoryId) throw new Error('Vui lòng chọn danh mục')
  if (isNaN(priceOriginal) || priceOriginal < 0) throw new Error('Giá gốc không hợp lệ')
  if (isNaN(priceSale) || priceSale < 0) throw new Error('Giá bán không hợp lệ')

  const featuresRaw = String(body.features || '')
  const features = featuresRaw
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)

  return {
    name,
    slug,
    sku,
    category_id: categoryId,
    price_original: priceOriginal,
    price_sale: priceSale,
    unit: String(body.unit || '').trim() || undefined,
    badge: String(body.badge || '').trim() || undefined,
    icon: String(body.icon || '').trim() || undefined,
    theme: String(body.theme || '').trim() || undefined,
    image: String(body.image || '').trim() || undefined,
    short_desc: String(body.short_desc || '').trim() || undefined,
    features,
    is_active: body.is_active === 'on' || body.is_active === 'true'
  }
}
