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

export type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

// Static assets
app.use('/static/*', serveStatic({ root: './public' }))

// ==================== PAGE ROUTES ====================
app.get('/', (c) => c.html(<Home />))
app.get('/about', (c) => c.html(<About />))
app.get('/products', (c) => c.html(<Products />))
app.get('/contact', (c) => c.html(<Contact />))
app.get('/video', (c) => c.html(<Video />))
app.get('/chinh-sach-bao-mat', (c) => c.html(<Privacy />))
app.get('/thanks', (c) => {
  const orderId = c.req.query('order_id')
  return c.html(<Thanks orderId={orderId} />)
})

// Product detail pages
app.get('/products/nhang-vetiver', (c) => c.html(<NhangVetiverPage />))
app.get('/products/nu-vetiver', (c) => c.html(<NuVetiverPage />))
app.get('/products/nu-thao-moc', (c) => c.html(<NuThaoMocPage />))
app.get('/products/nu-tram', (c) => c.html(<NuTramPage />))
app.get('/products/hong-treo-gio', (c) => c.html(<HongTreoGioPage />))
app.get('/products/khoai-deo-quang-binh', (c) => c.html(<KhoaiDeoPage />))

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
