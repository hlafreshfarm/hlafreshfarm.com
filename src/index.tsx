import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'
import { Home } from './pages/Home'
import { About } from './pages/About'
import { Products } from './pages/Products'
import { Contact } from './pages/Contact'
import { Video } from './pages/Video'
import { Privacy } from './pages/Privacy'
import { Thanks } from './pages/Thanks'
import { NhangVetiverPage } from './pages/products/NhangVetiver'
import { NuVetiverPage } from './pages/products/NuVetiver'
import { NuThaoMocPage } from './pages/products/NuThaoMoc'
import { NuTramPage } from './pages/products/NuTram'
import { HongTreoGioPage } from './pages/products/HongTreoGio'
import { KhoaiDeoPage } from './pages/products/KhoaiDeo'
import { orderRoutes } from './routes/order'
import { contactRoutes } from './routes/contact'
import { authRoutes } from './routes/auth'
import { adminRoutes } from './routes/admin'
import { attachUser } from './middleware/auth'
import { listActiveProducts, listActiveCategories, getActiveProductBySlug, type Product } from './lib/db-products'
import { listActivePaymentMethods, getPaymentMethodByCode, type PaymentMethod } from './lib/db-payment-methods'
import type { NavProduct } from './components/Layout'
import type { AdminUser } from './lib/auth'

export type Bindings = {
  DB: D1Database
}

export type Variables = {
  user: AdminUser | null
}

const app = new Hono<{ Bindings: Bindings; Variables: Variables }>()

// Static assets
app.use('/static/*', serveStatic({ root: './public' }))

// Gắn thông tin user (nếu đã đăng nhập) vào mọi request
app.use('*', attachUser)

// Helper: lấy danh sách sản phẩm dùng cho menu điều hướng, fallback về [] nếu chưa có D1 (dev chưa cấu hình)
async function getNavProducts(db: D1Database | undefined): Promise<NavProduct[]> {
  if (!db) return []
  try {
    const products = await listActiveProducts(db)
    return products.map((p) => ({ slug: p.slug, name: p.name, icon: p.icon }))
  } catch {
    return []
  }
}

// ==================== PAGE ROUTES ====================
app.get('/', async (c) => {
  const navProducts = await getNavProducts(c.env.DB)
  return c.html(<Home navProducts={navProducts} />)
})

app.get('/about', async (c) => {
  const navProducts = await getNavProducts(c.env.DB)
  return c.html(<About navProducts={navProducts} />)
})

app.get('/products', async (c) => {
  const db = c.env.DB
  let products: Product[] = []
  let categories: Awaited<ReturnType<typeof listActiveCategories>> = []
  let paymentMethods: PaymentMethod[] = []
  if (db) {
    ;[products, categories, paymentMethods] = await Promise.all([
      listActiveProducts(db),
      listActiveCategories(db),
      listActivePaymentMethods(db)
    ])
  }
  const navProducts = products.map((p) => ({ slug: p.slug, name: p.name, icon: p.icon }))
  return c.html(
    <Products products={products} categories={categories} navProducts={navProducts} paymentMethods={paymentMethods} />
  )
})

app.get('/contact', async (c) => {
  const navProducts = await getNavProducts(c.env.DB)
  return c.html(<Contact navProducts={navProducts} />)
})

app.get('/video', async (c) => {
  const navProducts = await getNavProducts(c.env.DB)
  return c.html(<Video navProducts={navProducts} />)
})

app.get('/chinh-sach-bao-mat', async (c) => {
  const navProducts = await getNavProducts(c.env.DB)
  return c.html(<Privacy navProducts={navProducts} />)
})

app.get('/thanks', async (c) => {
  const orderId = c.req.query('order_id')
  const paymentMethod = c.req.query('payment_method')
  const db = c.env.DB as D1Database | undefined
  const navProducts = await getNavProducts(db)
  let bankInfo: { bank_name: string; bank_account_number: string; bank_account_holder: string } | null = null
  if (db && paymentMethod) {
    try {
      const method = await getPaymentMethodByCode(db, paymentMethod)
      if (method && method.show_bank_info && method.bank_name && method.bank_account_number && method.bank_account_holder) {
        bankInfo = {
          bank_name: method.bank_name,
          bank_account_number: method.bank_account_number,
          bank_account_holder: method.bank_account_holder
        }
      }
    } catch {
      bankInfo = null
    }
  }
  return c.html(
    <Thanks orderId={orderId} paymentMethod={paymentMethod} navProducts={navProducts} bankInfo={bankInfo} />
  )
})

// Product detail pages — fetch sản phẩm từ D1, trả 404 nếu không tồn tại hoặc đang ẩn
async function renderProductPage(
  c: any,
  slug: string,
  Page: (props: { product: Product; navProducts?: NavProduct[]; paymentMethods?: PaymentMethod[] }) => any
) {
  const db = c.env.DB as D1Database | undefined
  if (!db) return c.notFound()

  const [product, navProductsRaw, paymentMethods] = await Promise.all([
    getActiveProductBySlug(db, slug),
    listActiveProducts(db),
    listActivePaymentMethods(db)
  ])
  if (!product) return c.notFound()

  const navProducts = navProductsRaw.map((p) => ({ slug: p.slug, name: p.name, icon: p.icon }))
  return c.html(<Page product={product} navProducts={navProducts} paymentMethods={paymentMethods} />)
}

app.get('/products/nhang-vetiver', (c) => renderProductPage(c, 'nhang-vetiver', NhangVetiverPage))
app.get('/products/nu-vetiver', (c) => renderProductPage(c, 'nu-vetiver', NuVetiverPage))
app.get('/products/nu-thao-moc', (c) => renderProductPage(c, 'nu-thao-moc', NuThaoMocPage))
app.get('/products/nu-tram', (c) => renderProductPage(c, 'nu-tram', NuTramPage))
app.get('/products/hong-treo-gio', (c) => renderProductPage(c, 'hong-treo-gio', HongTreoGioPage))
app.get('/products/khoai-deo-quang-binh', (c) => renderProductPage(c, 'khoai-deo-quang-binh', KhoaiDeoPage))

// ==================== AUTH & ADMIN ROUTES ====================
app.route('/', authRoutes)
app.route('/admin', adminRoutes)

// ==================== API ROUTES ====================
app.route('/api/order', orderRoutes)
app.route('/api/contact', contactRoutes)

// 404 fallback
app.notFound((c) => {
  return c.html(
    `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"/><title>404 - Không tìm thấy trang | HLA FreshFarm</title>
    <script src="https://cdn.tailwindcss.com"></script></head>
    <body class="min-h-screen flex items-center justify-center bg-gray-50">
      <div class="text-center">
        <h1 class="text-6xl font-black text-gray-300 mb-4">404</h1>
        <p class="text-xl text-gray-600 mb-6">Không tìm thấy trang bạn yêu cầu</p>
        <a href="/" class="inline-block bg-green-600 text-white px-6 py-3 rounded-full font-semibold">Về trang chủ</a>
      </div>
    </body></html>`,
    404
  )
})

export default app
