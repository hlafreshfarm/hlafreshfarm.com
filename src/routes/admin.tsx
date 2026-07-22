import { Hono } from 'hono'
import type { Bindings, Variables } from '../index'
import { requireAuth, requireAdmin } from '../middleware/auth'
import { getSessionCookie } from '../lib/auth'
import { Dashboard } from '../pages/admin/Dashboard'
import { OrdersPage } from '../pages/admin/Orders'
import { OrderDetailPage } from '../pages/admin/OrderDetail'
import { OrderFormPage } from '../pages/admin/OrderForm'
import { ProductsAdminPage } from '../pages/admin/ProductsAdmin'
import { ProductFormPage } from '../pages/admin/ProductForm'
import { CategoriesPage } from '../pages/admin/Categories'
import { CategoryFormPage } from '../pages/admin/CategoryForm'
import { StaffPage } from '../pages/admin/Staff'
import { StaffFormPage } from '../pages/admin/StaffForm'
import { SettingsPage, ChangePasswordPage, SessionsPage } from '../pages/admin/Settings'
import { CustomersPage } from '../pages/admin/Customers'
import { CustomerDetailPage } from '../pages/admin/CustomerDetail'
import { PaymentMethodsPage } from '../pages/admin/PaymentMethods'
import { PaymentMethodFormPage } from '../pages/admin/PaymentMethodForm'
import { InventoryPage } from '../pages/admin/Inventory'
import { InventoryFormPage } from '../pages/admin/InventoryForm'
import { InventoryTransactionsPage } from '../pages/admin/InventoryTransactions'
import { ReportsPage } from '../pages/admin/Reports'
import { PromotionsPage } from '../pages/admin/Promotions'
import { PromotionFormPage } from '../pages/admin/PromotionForm'
import {
  listOrders,
  listOrdersByPhone,
  listOrdersFiltered,
  getOrderById,
  getOrderItems,
  countNewOrders,
  countTodayOrders,
  countYesterdayOrders,
  getTodayRevenue,
  getYesterdayRevenue,
  getBestSellers,
  getBestSellersDetailed,
  countNewCustomersToday,
  countNewCustomersYesterday,
  getRevenueSeries,
  getOrdersSummaryAllTime,
  getOrdersSummaryToday,
  getOrdersSummaryYesterday,
  getOrdersSummaryThisMonth,
  getOrdersSummaryLastMonth,
  getRevenueOverview,
  ordersToCsv,
  createManualOrder,
  updateOrderStatus,
  ORDER_STATUSES,
  type OrderStatus
} from '../lib/db-orders'
import {
  listCustomers,
  getCustomerByPhone,
  computeCustomerStats,
  customersToCsv,
  getCustomersSummaryThisMonth,
  getCustomersSummaryLastMonth,
  getCustomerNote,
  saveCustomerNote,
  type CustomerSegment
} from '../lib/db-customers'
import {
  listAllProducts,
  listActiveProducts,
  listCategories,
  getProductById,
  createProduct,
  updateProduct,
  toggleProductActive,
  deleteProduct,
  countLowStockProducts,
  listLowStockProducts,
  listProductsFiltered,
  getProductsSummary,
  getCategoryStats,
  productsToCsv,
  importProductsFromCsv,
  type ProductStatus,
  listCategoriesWithCounts,
  getCategoryById,
  countProductsInCategory,
  getCategoriesSummary,
  getPopularCategories,
  createCategory,
  updateCategory,
  toggleCategoryActive,
  deleteCategory,
  slugifyCategorySlug,
  type CategoryListFilters
} from '../lib/db-products'
import {
  listStaffUsers,
  getStaffUserById,
  getStaffUserByUsername,
  countActiveAdmins,
  createStaffUser,
  updateStaffUser,
  toggleStaffActive,
  deleteStaffUser,
  changeOwnPassword
} from '../lib/db-staff'
import { getSettings, setSetting, setSettings } from '../lib/db-settings'
import type { SettingsTab, ActivityItem } from '../pages/admin/Settings'
import { sendOrderNotificationEmail, sendTelegramTestMessage } from '../lib/notify'
import {
  listAllPaymentMethods,
  listActivePaymentMethods,
  getPaymentMethodById,
  countActivePaymentMethods,
  createPaymentMethod,
  updatePaymentMethod,
  togglePaymentMethodActive,
  deletePaymentMethod,
  slugifyCode
} from '../lib/db-payment-methods'
import {
  listInventory,
  getInventorySummary,
  getInventoryByCategory,
  getLowStockItems,
  listRecentTransactions,
  listTransactionsFiltered,
  createStockTransaction,
  inventoryToCsv,
  transactionsToCsv,
  STOCK_TXN_LABELS,
  STOCK_TXN_ICONS,
  type StockTxnType
} from '../lib/db-inventory'
import {
  resolveReportRange,
  previousRange,
  getReportOverview,
  getNewCustomersCount,
  getRevenueSeriesRange,
  getRevenueByCategoryRange,
  getPaymentMethodBreakdownRange,
  getNewCustomersSeriesRange,
  getBestSellersRange,
  getCancelRate,
  getRepeatCustomerRate,
  estimateProfit,
  reportToCsv
} from '../lib/db-reports'
import {
  getPromotionsSummary,
  listPromotionsFiltered,
  getPromotionWithStatsById,
  getFeaturedPromotion,
  getPromotionById,
  createPromotion,
  updatePromotion,
  deletePromotion,
  promotionsToCsv,
  slugifyPromoCode,
  PROMOTION_TYPES,
  type PromotionInput
} from '../lib/db-promotions'

export const adminRoutes = new Hono<{ Bindings: Bindings; Variables: Variables }>()

adminRoutes.use('*', requireAuth)

// ==================== Dashboard ====================
adminRoutes.get('/', async (c) => {
  const db = c.env.DB
  const user = c.get('user')!

  const [
    newOrdersCount,
    todayOrdersCount,
    yesterdayOrdersCount,
    newCustomersToday,
    newCustomersYesterday,
    lowStockCount,
    recentOrders,
    revenueSeries,
    bestSellers,
    lowStockProducts
  ] = await Promise.all([
    countNewOrders(db),
    countTodayOrders(db),
    countYesterdayOrders(db),
    countNewCustomersToday(db),
    countNewCustomersYesterday(db),
    countLowStockProducts(db),
    listOrders(db, 5),
    getRevenueSeries(db, 7),
    getBestSellersDetailed(db, 5),
    listLowStockProducts(db, 5)
  ])

  const todayRevenue = user.role === 'admin' ? await getTodayRevenue(db) : 0
  const yesterdayRevenue = user.role === 'admin' ? await getYesterdayRevenue(db) : 0

  return c.html(
    <Dashboard
      user={user}
      newOrdersCount={newOrdersCount}
      todayRevenue={todayRevenue}
      yesterdayRevenue={yesterdayRevenue}
      todayOrdersCount={todayOrdersCount}
      yesterdayOrdersCount={yesterdayOrdersCount}
      newCustomersToday={newCustomersToday}
      newCustomersYesterday={newCustomersYesterday}
      lowStockCount={lowStockCount}
      recentOrders={recentOrders}
      revenueSeries={revenueSeries}
      bestSellers={bestSellers}
      lowStockProducts={lowStockProducts}
    />
  )
})

// ==================== Orders (admin + staff) ====================

/** Đọc & chuẩn hóa các query param lọc/phân trang dùng chung cho trang danh sách + xuất Excel */
function parseOrderFilters(c: any) {
  return {
    status: String(c.req.query('status') || '').trim(),
    paymentMethod: String(c.req.query('payment_method') || '').trim(),
    customerQuery: String(c.req.query('q') || '').trim(),
    fromDate: String(c.req.query('from') || '').trim(),
    toDate: String(c.req.query('to') || '').trim(),
    page: Number(c.req.query('page') || 1) || 1,
    pageSize: Number(c.req.query('page_size') || 10) || 10
  }
}

adminRoutes.get('/don-hang', async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const filters = parseOrderFilters(c)

  const [listResult, allMethods, summaryAllTime, summaryToday, summaryYesterday, summaryThisMonth, summaryLastMonth, revenue] =
    await Promise.all([
      listOrdersFiltered(db, filters),
      listAllPaymentMethods(db),
      getOrdersSummaryAllTime(db),
      getOrdersSummaryToday(db),
      getOrdersSummaryYesterday(db),
      getOrdersSummaryThisMonth(db),
      getOrdersSummaryLastMonth(db),
      getRevenueOverview(db)
    ])

  // Nhãn phương thức thanh toán lấy trực tiếp từ D1 (kể cả phương thức đã bị ẩn), giúp đơn hàng
  // cũ vẫn hiển thị đúng tên dù Admin đã tắt hiển thị phương thức đó trên trang đặt hàng.
  const paymentLabels: Record<string, string> = {}
  allMethods.forEach((m) => { paymentLabels[m.code] = m.name })
  const paymentMethodOptions = allMethods.map((m) => ({ code: m.code, name: m.name }))

  return c.html(
    <OrdersPage
      user={user}
      orders={listResult.orders}
      total={listResult.total}
      page={listResult.page}
      pageSize={listResult.pageSize}
      totalPages={listResult.totalPages}
      paymentLabels={paymentLabels}
      paymentMethodOptions={paymentMethodOptions}
      summaryAllTime={summaryAllTime}
      summaryToday={summaryToday}
      summaryYesterday={summaryYesterday}
      summaryThisMonth={summaryThisMonth}
      summaryLastMonth={summaryLastMonth}
      revenue={revenue}
      filters={{
        status: filters.status,
        paymentMethod: filters.paymentMethod,
        customerQuery: filters.customerQuery,
        fromDate: filters.fromDate,
        toDate: filters.toDate
      }}
    />
  )
})

adminRoutes.get('/don-hang/xuat-file', async (c) => {
  const db = c.env.DB
  const filters = parseOrderFilters(c)
  const [listResult, allMethods] = await Promise.all([
    listOrdersFiltered(db, { ...filters, page: 1, pageSize: 100000 }),
    listAllPaymentMethods(db)
  ])
  const paymentLabels: Record<string, string> = {}
  allMethods.forEach((m) => { paymentLabels[m.code] = m.name })

  const csv = ordersToCsv(listResult.orders, paymentLabels)
  const dateStr = new Date().toISOString().slice(0, 10)
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="don-hang-hlafreshfarm-${dateStr}.csv"`
    }
  })
})

adminRoutes.get('/don-hang/tao-moi', async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const [products, paymentMethods] = await Promise.all([listActiveProducts(db), listActivePaymentMethods(db)])
  return c.html(<OrderFormPage user={user} products={products} paymentMethods={paymentMethods} />)
})

adminRoutes.post('/don-hang/tao-moi', async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()

  try {
    const customerName = String(body.customer_name || '').trim()
    const phone = String(body.phone || '').trim()
    const address = String(body.address || '').trim()
    const paymentMethod = String(body.payment_method || '').trim()
    const status = String(body.status || 'moi').trim()

    if (!customerName || !phone || !address || !paymentMethod) {
      throw new Error('Vui lòng nhập đầy đủ thông tin khách hàng và phương thức thanh toán.')
    }
    if (!ORDER_STATUSES.includes(status as OrderStatus)) {
      throw new Error('Trạng thái không hợp lệ.')
    }

    const products = await listActiveProducts(db)
    const productBySku = new Map(products.map((p) => [p.sku, p]))

    const items: Array<{ sku: string; product_name: string; price: number; quantity: number }> = []
    for (const key of Object.keys(body)) {
      const m = key.match(/^item_sku_(\d+)$/)
      if (!m) continue
      const idx = m[1]
      const sku = String(body[`item_sku_${idx}`] || '').trim()
      const qty = Number(body[`item_qty_${idx}`] || 0)
      const product = productBySku.get(sku)
      if (!product || qty <= 0) continue
      items.push({ sku: product.sku, product_name: product.name, price: product.price_sale, quantity: qty })
    }

    if (items.length === 0) {
      throw new Error('Vui lòng thêm ít nhất 1 sản phẩm hợp lệ vào đơn hàng.')
    }

    const created = await createManualOrder(db, {
      customer_name: customerName,
      phone,
      email: String(body.email || '').trim() || null,
      address,
      note: String(body.note || '').trim() || null,
      payment_method: paymentMethod,
      status: status as OrderStatus,
      items
    })

    return c.redirect(`/admin/don-hang/${created.id}`)
  } catch (err: any) {
    const [products, paymentMethods] = await Promise.all([listActiveProducts(db), listActivePaymentMethods(db)])
    return c.html(
      <OrderFormPage
        user={user}
        products={products}
        paymentMethods={paymentMethods}
        error={err?.message || 'Có lỗi xảy ra khi tạo đơn hàng.'}
      />
    )
  }
})

adminRoutes.get('/don-hang/:id', async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  const [order, allMethods] = await Promise.all([getOrderById(db, id), listAllPaymentMethods(db)])
  if (!order) return c.text('Không tìm thấy đơn hàng', 404)

  const items = await getOrderItems(db, id)
  const paymentLabels: Record<string, string> = {}
  allMethods.forEach((m) => { paymentLabels[m.code] = m.name })

  return c.html(<OrderDetailPage user={user} order={order} items={items} paymentLabels={paymentLabels} />)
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
  return c.redirect(`/admin/don-hang/${id}`)
})

// ==================== Khách hàng (admin + staff) ====================
// Lọc theo TAB (Tất cả/Mới/Thân thiết/Tiềm năng — xem matchesTab() trong Customers.tsx) dùng chung
// cho cả trang danh sách và xuất CSV, để đảm bảo CSV xuất ra đúng với danh sách đang xem trên màn hình.
function filterAndSortCustomers(
  customers: import('../lib/db-customers').Customer[],
  query: string,
  tab: string,
  sort: string
) {
  let result = customers
  if (query) {
    const q = query.toLowerCase()
    result = result.filter(
      (c) =>
        c.customer_name.toLowerCase().includes(q) ||
        c.phone.includes(q) ||
        (c.email || '').toLowerCase().includes(q)
    )
  }
  if (tab) {
    result = result.filter((c) => (tab === 'thuong_xuyen' ? c.segment === 'thuong_xuyen' || c.segment === 'vip' : c.segment === (tab as CustomerSegment)))
  }
  if (sort === 'spent') result = [...result].sort((a, b) => b.total_spent - a.total_spent)
  else if (sort === 'orders') result = [...result].sort((a, b) => b.total_orders - a.total_orders)
  else if (sort === 'name') result = [...result].sort((a, b) => a.customer_name.localeCompare(b.customer_name, 'vi'))
  // 'recent' (mặc định) đã được sắp theo last_order_at DESC từ listCustomers()
  return result
}

adminRoutes.get('/khach-hang', async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const query = String(c.req.query('q') || '').trim()
  const tab = String(c.req.query('tab') || '').trim()
  const sort = String(c.req.query('sort') || 'recent').trim()
  const pageSize = Number(c.req.query('page_size') || 10) || 10

  const [allCustomers, summaryThisMonth, summaryLastMonth] = await Promise.all([
    listCustomers(db),
    getCustomersSummaryThisMonth(db),
    getCustomersSummaryLastMonth(db)
  ])
  const stats = computeCustomerStats(allCustomers)
  const filtered = filterAndSortCustomers(allCustomers, query, tab, sort)

  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const page = Math.min(Math.max(1, Number(c.req.query('page') || 1) || 1), totalPages)
  const pageCustomers = filtered.slice((page - 1) * pageSize, page * pageSize)

  return c.html(
    <CustomersPage
      user={user}
      customers={pageCustomers}
      total={total}
      page={page}
      pageSize={pageSize}
      totalPages={totalPages}
      stats={stats}
      summaryThisMonth={summaryThisMonth}
      summaryLastMonth={summaryLastMonth}
      query={query}
      tab={tab}
      sort={sort}
    />
  )
})

adminRoutes.get('/khach-hang/xuat-file', async (c) => {
  const db = c.env.DB
  const query = String(c.req.query('q') || '').trim()
  const tab = String(c.req.query('tab') || '').trim()
  const sort = String(c.req.query('sort') || 'recent').trim()

  const allCustomers = await listCustomers(db)
  const customers = filterAndSortCustomers(allCustomers, query, tab, sort)

  const csv = customersToCsv(customers)
  const dateStr = new Date().toISOString().slice(0, 10)
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="khach-hang-hlafreshfarm-${dateStr}.csv"`
    }
  })
})

adminRoutes.get('/khach-hang/:phone/xuat-file', async (c) => {
  const db = c.env.DB
  const phone = decodeURIComponent(c.req.param('phone'))
  const customer = await getCustomerByPhone(db, phone)
  if (!customer) return c.text('Không tìm thấy khách hàng', 404)

  const csv = customersToCsv([customer])
  const dateStr = new Date().toISOString().slice(0, 10)
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="khach-hang-${phone}-${dateStr}.csv"`
    }
  })
})

adminRoutes.get('/khach-hang/:phone', async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const phone = decodeURIComponent(c.req.param('phone'))
  const [customer, orders, allMethods, note] = await Promise.all([
    getCustomerByPhone(db, phone),
    listOrdersByPhone(db, phone),
    listAllPaymentMethods(db),
    getCustomerNote(db, phone)
  ])
  if (!customer) return c.text('Không tìm thấy khách hàng', 404)

  const paymentLabels: Record<string, string> = {}
  allMethods.forEach((m) => { paymentLabels[m.code] = m.name })

  return c.html(<CustomerDetailPage user={user} customer={customer} orders={orders} paymentLabels={paymentLabels} note={note} />)
})

adminRoutes.post('/khach-hang/:phone/ghi-chu', async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const phone = decodeURIComponent(c.req.param('phone'))
  const form = await c.req.formData()
  const note = String(form.get('note') || '').trim()

  await saveCustomerNote(db, phone, note, user.full_name || user.username)
  return c.redirect(`/admin/khach-hang/${encodeURIComponent(phone)}`)
})

// ==================== Products (admin only) ====================

/** Đọc & chuẩn hóa các query param lọc/phân trang dùng chung cho trang danh sách + xuất Excel */
function parseProductFilters(c: any) {
  return {
    categoryId: Number(c.req.query('category_id') || 0) || undefined,
    status: (String(c.req.query('status') || '').trim() || undefined) as ProductStatus | undefined,
    priceMin: c.req.query('price_min') ? Number(c.req.query('price_min')) : undefined,
    priceMax: c.req.query('price_max') ? Number(c.req.query('price_max')) : undefined,
    query: String(c.req.query('q') || '').trim(),
    page: Number(c.req.query('page') || 1) || 1,
    pageSize: Number(c.req.query('page_size') || 10) || 10
  }
}

adminRoutes.get('/san-pham', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const filters = parseProductFilters(c)
  const importMessage = String(c.req.query('imported') || '').trim()

  const [listResult, categories, summary, categoryStats] = await Promise.all([
    listProductsFiltered(db, filters),
    listCategories(db),
    getProductsSummary(db),
    getCategoryStats(db)
  ])

  return c.html(
    <ProductsAdminPage
      user={user}
      products={listResult.products}
      categories={categories}
      summary={summary}
      categoryStats={categoryStats}
      total={listResult.total}
      page={listResult.page}
      pageSize={listResult.pageSize}
      totalPages={listResult.totalPages}
      filters={{
        categoryId: filters.categoryId ? String(filters.categoryId) : '',
        status: filters.status || '',
        priceMin: filters.priceMin !== undefined ? String(filters.priceMin) : '',
        priceMax: filters.priceMax !== undefined ? String(filters.priceMax) : '',
        query: filters.query
      }}
      importMessage={importMessage || null}
    />
  )
})

adminRoutes.get('/san-pham/xuat-file', requireAdmin, async (c) => {
  const db = c.env.DB
  const filters = parseProductFilters(c)
  const listResult = await listProductsFiltered(db, { ...filters, page: 1, pageSize: 100000 })

  const csv = productsToCsv(listResult.products)
  const dateStr = new Date().toISOString().slice(0, 10)
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="san-pham-hlafreshfarm-${dateStr}.csv"`
    }
  })
})

adminRoutes.post('/san-pham/nhap-file', requireAdmin, async (c) => {
  const db = c.env.DB
  const body = await c.req.parseBody()
  const file = body.file as File | undefined

  if (!file || typeof file === 'string' || file.size === 0) {
    return c.redirect(`/admin/san-pham?imported=${encodeURIComponent('Vui lòng chọn file CSV hợp lệ để nhập.')}`)
  }

  const text = await file.text()
  const results = await importProductsFromCsv(db, text)
  const okCount = results.filter((r) => r.ok).length
  const failCount = results.length - okCount

  const message =
    results.length === 0
      ? 'File không có dữ liệu hợp lệ để nhập.'
      : `Đã cập nhật ${okCount} sản phẩm từ file Excel/CSV${failCount > 0 ? `, ${failCount} dòng không khớp SKU hoặc thiếu dữ liệu` : ''}.`

  return c.redirect(`/admin/san-pham?imported=${encodeURIComponent(message)}`)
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

// ==================== Danh mục (admin only) ====================

/** Đọc & chuẩn hóa các query param lọc dùng cho trang danh sách danh mục */
function parseCategoryFilters(c: any): CategoryListFilters {
  const status = String(c.req.query('status') || '').trim()
  return {
    status: status === 'hien' || status === 'an' ? status : undefined,
    query: String(c.req.query('q') || '').trim()
  }
}

adminRoutes.get('/danh-muc', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const filters = parseCategoryFilters(c)

  const [categories, popularCategories, summary] = await Promise.all([
    listCategoriesWithCounts(db, filters),
    getPopularCategories(db, 5),
    getCategoriesSummary(db)
  ])

  return c.html(
    <CategoriesPage
      user={user}
      categories={categories}
      popularCategories={popularCategories}
      summary={summary}
      status={filters.status || ''}
      query={filters.query || ''}
    />
  )
})

adminRoutes.get('/danh-muc/them', requireAdmin, async (c) => {
  const user = c.get('user')!
  return c.html(<CategoryFormPage user={user} />)
})

adminRoutes.post('/danh-muc/them', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()

  try {
    const input = await parseNewCategoryForm(db, body)
    await createCategory(db, input)
    return c.redirect('/admin/danh-muc')
  } catch (err: any) {
    return c.html(<CategoryFormPage user={user} error={err?.message || 'Có lỗi xảy ra khi tạo danh mục.'} />)
  }
})

adminRoutes.get('/danh-muc/:id/sua', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  const [category, productCount] = await Promise.all([getCategoryById(db, id), countProductsInCategory(db, id)])
  if (!category) return c.text('Không tìm thấy danh mục', 404)
  return c.html(<CategoryFormPage user={user} category={category} productCount={productCount} />)
})

adminRoutes.post('/danh-muc/:id/sua', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  const body = await c.req.parseBody()

  try {
    const input = await parseCategoryEditForm(db, id, body)
    await updateCategory(db, id, input)
    return c.redirect('/admin/danh-muc')
  } catch (err: any) {
    const [category, productCount] = await Promise.all([getCategoryById(db, id), countProductsInCategory(db, id)])
    return c.html(
      <CategoryFormPage
        user={user}
        category={category}
        productCount={productCount}
        error={err?.message || 'Có lỗi xảy ra khi lưu danh mục.'}
      />
    )
  }
})

adminRoutes.post('/danh-muc/:id/an-hien', requireAdmin, async (c) => {
  const db = c.env.DB
  const id = Number(c.req.param('id'))
  const category = await getCategoryById(db, id)
  if (!category) return c.text('Không tìm thấy danh mục', 404)

  await toggleCategoryActive(db, id, !category.is_active)
  return c.redirect('/admin/danh-muc')
})

adminRoutes.post('/danh-muc/:id/xoa', requireAdmin, async (c) => {
  const db = c.env.DB
  const id = Number(c.req.param('id'))
  const category = await getCategoryById(db, id)
  if (!category) return c.text('Không tìm thấy danh mục', 404)

  // Chặn xóa danh mục còn sản phẩm — products.category_id không có ON DELETE CASCADE
  const productCount = await countProductsInCategory(db, id)
  if (productCount > 0) {
    const [categories, popularCategories, summary] = await Promise.all([
      listCategoriesWithCounts(db, {}),
      getPopularCategories(db, 5),
      getCategoriesSummary(db)
    ])
    const user = c.get('user')!
    return c.html(
      <CategoriesPage
        user={user}
        categories={categories}
        popularCategories={popularCategories}
        summary={summary}
        status=""
        query=""
        error={`Không thể xóa danh mục "${category.name}" vì vẫn còn ${productCount} sản phẩm. Vui lòng chuyển hoặc xóa các sản phẩm này trước.`}
      />
    )
  }

  await deleteCategory(db, id)
  return c.redirect('/admin/danh-muc')
})

// ==================== Kho hàng (admin only) ====================
// HLA FreshFarm chỉ có 1 kho lưu trữ thật nên module này quản lý tồn kho theo sản phẩm,
// không mô phỏng nhiều kho (Kho chính/mát/phụ) như ảnh tham chiếu.

adminRoutes.get('/kho-hang', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const categoryId = Number(c.req.query('category_id') || 0) || undefined
  const status = (String(c.req.query('status') || '').trim() || undefined) as 'du_hang' | 'sap_het' | 'het_hang' | undefined
  const query = String(c.req.query('q') || '').trim()
  const message = String(c.req.query('msg') || '').trim()

  const [items, categories, summary, byCategory, lowStockItems, recentTransactions] = await Promise.all([
    listInventory(db, { categoryId, status, query }),
    listCategories(db),
    getInventorySummary(db),
    getInventoryByCategory(db),
    getLowStockItems(db, 5),
    listRecentTransactions(db, 5)
  ])

  return c.html(
    <InventoryPage
      user={user}
      items={items}
      categories={categories}
      summary={summary}
      byCategory={byCategory}
      lowStockItems={lowStockItems}
      recentTransactions={recentTransactions}
      filters={{ categoryId: categoryId ? String(categoryId) : '', status: status || '', query }}
      message={message || null}
    />
  )
})

adminRoutes.get('/kho-hang/xuat-file', requireAdmin, async (c) => {
  const db = c.env.DB
  const categoryId = Number(c.req.query('category_id') || 0) || undefined
  const status = (String(c.req.query('status') || '').trim() || undefined) as 'du_hang' | 'sap_het' | 'het_hang' | undefined
  const query = String(c.req.query('q') || '').trim()

  const items = await listInventory(db, { categoryId, status, query })
  const csv = inventoryToCsv(items)
  const dateStr = new Date().toISOString().slice(0, 10)
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="ton-kho-hlafreshfarm-${dateStr}.csv"`
    }
  })
})

/** Trang danh sách lịch sử giao dịch dùng chung cho 3 tab: nhap-kho / xuat-kho / kiem-kho */
async function renderTransactionListPage(c: any, type: StockTxnType) {
  const db = c.env.DB
  const user = c.get('user')!
  const query = String(c.req.query('q') || '').trim()
  const message = String(c.req.query('msg') || '').trim()
  const transactions = await listTransactionsFiltered(db, { type, query })
  return c.html(<InventoryTransactionsPage user={user} type={type} transactions={transactions} query={query} message={message || null} />)
}

adminRoutes.get('/kho-hang/nhap-kho', requireAdmin, (c) => renderTransactionListPage(c, 'nhap'))
adminRoutes.get('/kho-hang/xuat-kho', requireAdmin, (c) => renderTransactionListPage(c, 'xuat'))
adminRoutes.get('/kho-hang/kiem-kho', requireAdmin, (c) => renderTransactionListPage(c, 'kiemke'))

/** Trang form tạo giao dịch dùng chung cho 3 loại: nhap-kho / xuat-kho / kiem-kho */
async function renderTransactionFormPage(c: any, type: StockTxnType, error?: string) {
  const db = c.env.DB
  const user = c.get('user')!
  const productId = Number(c.req.query('product_id') || 0) || undefined
  const products = await listAllProducts(db)
  return c.html(<InventoryFormPage user={user} type={type} products={products} selectedProductId={productId} error={error} />)
}

adminRoutes.get('/kho-hang/nhap-kho/them', requireAdmin, (c) => renderTransactionFormPage(c, 'nhap'))
adminRoutes.get('/kho-hang/xuat-kho/them', requireAdmin, (c) => renderTransactionFormPage(c, 'xuat'))
adminRoutes.get('/kho-hang/kiem-kho/them', requireAdmin, (c) => renderTransactionFormPage(c, 'kiemke'))

/** Xử lý tạo giao dịch kho dùng chung — chặn xuất kho vượt tồn kho hiện có, redirect kèm thông báo thành công */
async function handleCreateTransaction(c: any, type: StockTxnType) {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()
  const productId = Number(body.product_id || 0)
  const qty = Number(body.qty || 0)
  const note = String(body.note || '').trim() || null
  const createdBy = String(body.created_by || '').trim() || user.full_name || user.username

  const tabPath = type === 'nhap' ? 'nhap-kho' : type === 'xuat' ? 'xuat-kho' : 'kiem-kho'

  if (!productId || !Number.isFinite(qty) || qty < 0) {
    return renderTransactionFormPage(c, type, 'Vui lòng chọn sản phẩm và nhập số lượng hợp lệ.')
  }

  try {
    if (type === 'xuat') {
      const product = await getProductById(db, productId)
      if (!product) throw new Error('Không tìm thấy sản phẩm')
      if (qty > product.stock_quantity) {
        throw new Error(`Số lượng xuất (${qty}) vượt quá tồn kho hiện tại (${product.stock_quantity}).`)
      }
    }
    await createStockTransaction(db, { productId, type, qty, note, createdBy })
    const msg =
      type === 'nhap' ? 'Đã ghi nhận nhập kho thành công.' : type === 'xuat' ? 'Đã ghi nhận xuất kho thành công.' : 'Đã cập nhật số liệu kiểm kho thành công.'
    return c.redirect(`/admin/kho-hang/${tabPath}?msg=${encodeURIComponent(msg)}`)
  } catch (err: any) {
    return renderTransactionFormPage(c, type, err?.message || 'Có lỗi xảy ra khi ghi nhận giao dịch.')
  }
}

adminRoutes.post('/kho-hang/nhap-kho/them', requireAdmin, (c) => handleCreateTransaction(c, 'nhap'))
adminRoutes.post('/kho-hang/xuat-kho/them', requireAdmin, (c) => handleCreateTransaction(c, 'xuat'))
adminRoutes.post('/kho-hang/kiem-kho/them', requireAdmin, (c) => handleCreateTransaction(c, 'kiemke'))

// ==================== Phương thức thanh toán (admin only) ====================
adminRoutes.get('/phuong-thuc-thanh-toan', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const methods = await listAllPaymentMethods(db)
  return c.html(<PaymentMethodsPage user={user} methods={methods} />)
})

adminRoutes.get('/phuong-thuc-thanh-toan/them', requireAdmin, async (c) => {
  const user = c.get('user')!
  return c.html(<PaymentMethodFormPage user={user} />)
})

adminRoutes.post('/phuong-thuc-thanh-toan/them', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()

  try {
    const input = await parseNewPaymentMethodForm(db, body)
    await createPaymentMethod(db, input)
    return c.redirect('/admin/phuong-thuc-thanh-toan')
  } catch (err: any) {
    return c.html(
      <PaymentMethodFormPage user={user} error={err?.message || 'Có lỗi xảy ra khi tạo phương thức thanh toán.'} />
    )
  }
})

adminRoutes.get('/phuong-thuc-thanh-toan/:id/sua', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  const method = await getPaymentMethodById(db, id)
  if (!method) return c.text('Không tìm thấy phương thức thanh toán', 404)
  return c.html(<PaymentMethodFormPage user={user} method={method} />)
})

adminRoutes.post('/phuong-thuc-thanh-toan/:id/sua', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  const body = await c.req.parseBody()

  try {
    const input = parsePaymentMethodEditForm(body)
    await updatePaymentMethod(db, id, input)
    return c.redirect('/admin/phuong-thuc-thanh-toan')
  } catch (err: any) {
    const method = await getPaymentMethodById(db, id)
    return c.html(
      <PaymentMethodFormPage
        user={user}
        method={method}
        error={err?.message || 'Có lỗi xảy ra khi lưu phương thức thanh toán.'}
      />
    )
  }
})

adminRoutes.post('/phuong-thuc-thanh-toan/:id/an-hien', requireAdmin, async (c) => {
  const db = c.env.DB
  const id = Number(c.req.param('id'))
  const method = await getPaymentMethodById(db, id)
  if (!method) return c.text('Không tìm thấy phương thức thanh toán', 404)

  // Chặn ẩn phương thức đang hoạt động nếu đó là phương thức cuối cùng còn hiển thị cho khách
  if (method.is_active) {
    const activeCount = await countActivePaymentMethods(db)
    if (activeCount <= 1) {
      const methods = await listAllPaymentMethods(db)
      const user = c.get('user')!
      return c.html(
        <PaymentMethodsPage user={user} methods={methods} error="Không thể ẩn phương thức thanh toán cuối cùng đang hoạt động. Vui lòng bật ít nhất 1 phương thức khác trước." />
      )
    }
  }

  await togglePaymentMethodActive(db, id, !method.is_active)
  return c.redirect('/admin/phuong-thuc-thanh-toan')
})

adminRoutes.post('/phuong-thuc-thanh-toan/:id/xoa', requireAdmin, async (c) => {
  const db = c.env.DB
  const id = Number(c.req.param('id'))
  const method = await getPaymentMethodById(db, id)
  if (!method) return c.text('Không tìm thấy phương thức thanh toán', 404)

  if (method.is_active) {
    const activeCount = await countActivePaymentMethods(db)
    if (activeCount <= 1) {
      const methods = await listAllPaymentMethods(db)
      const user = c.get('user')!
      return c.html(
        <PaymentMethodsPage user={user} methods={methods} error="Không thể xóa phương thức thanh toán cuối cùng đang hoạt động. Vui lòng bật ít nhất 1 phương thức khác trước." />
      )
    }
  }

  await deletePaymentMethod(db, id)
  return c.redirect('/admin/phuong-thuc-thanh-toan')
})

// ==================== Khuyến mãi (admin only) ====================

/** Parse form Thêm/Sửa khuyến mãi thành PromotionInput, kiểm tra các ràng buộc bắt buộc */
function parsePromotionForm(body: Record<string, any>): PromotionInput {
  const name = String(body.name || '').trim()
  if (!name) throw new Error('Vui lòng nhập tên khuyến mãi.')

  const type = String(body.type || '').trim()
  if (!(PROMOTION_TYPES as readonly string[]).includes(type)) throw new Error('Loại khuyến mãi không hợp lệ.')

  const start_date = String(body.start_date || '').trim()
  const end_date = String(body.end_date || '').trim()
  if (!start_date || !end_date) throw new Error('Vui lòng nhập đầy đủ ngày bắt đầu và ngày kết thúc.')
  if (end_date < start_date) throw new Error('Ngày kết thúc phải sau ngày bắt đầu.')

  const value = Number(body.value || 0)
  const min_order_amount = Number(body.min_order_amount || 0)
  const max_discount_amount = body.max_discount_amount ? Number(body.max_discount_amount) : null
  const usage_limit = body.usage_limit ? Number(body.usage_limit) : null
  const applies_to_category_id = body.applies_to_category_id ? Number(body.applies_to_category_id) : null

  return {
    code: String(body.code || '').trim(),
    name,
    description: String(body.description || '').trim() || undefined,
    type,
    value: type === 'freeship' || type === 'points' ? 0 : value,
    min_order_amount,
    max_discount_amount,
    applies_to_category_id,
    start_date,
    end_date,
    usage_limit,
    is_active: body.is_active === 'on' || body.is_active === 'true',
    image: String(body.image || '').trim() || undefined
  }
}

adminRoutes.get('/khuyen-mai', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const status = String(c.req.query('status') || '')
  const query = String(c.req.query('q') || '')
  const page = Number(c.req.query('page') || 1)
  const pageSize = Number(c.req.query('page_size') || 10)

  const [summary, listResult, featured] = await Promise.all([
    getPromotionsSummary(db),
    listPromotionsFiltered(db, { status, query, page, pageSize }),
    getFeaturedPromotion(db)
  ])

  return c.html(
    <PromotionsPage
      user={user}
      promotions={listResult.promotions}
      total={listResult.total}
      page={listResult.page}
      pageSize={listResult.pageSize}
      totalPages={listResult.totalPages}
      summary={summary}
      featured={featured}
      filters={{ status, query }}
    />
  )
})

adminRoutes.get('/khuyen-mai/xuat-file', requireAdmin, async (c) => {
  const db = c.env.DB
  const status = String(c.req.query('status') || '')
  const query = String(c.req.query('q') || '')
  const listResult = await listPromotionsFiltered(db, { status, query, page: 1, pageSize: 100000 })

  const csv = promotionsToCsv(listResult.promotions)
  const dateStr = new Date().toISOString().slice(0, 10)
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="khuyen-mai-hlafreshfarm-${dateStr}.csv"`
    }
  })
})

adminRoutes.get('/khuyen-mai/them', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const categories = await listCategories(db)
  return c.html(<PromotionFormPage user={user} categories={categories} />)
})

adminRoutes.post('/khuyen-mai/them', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()

  try {
    const input = parsePromotionForm(body)
    if (!input.code) input.code = slugifyPromoCode(input.name)
    if (!input.code) throw new Error('Vui lòng nhập mã khuyến mãi.')
    await createPromotion(db, input)
    return c.redirect('/admin/khuyen-mai')
  } catch (err: any) {
    const categories = await listCategories(db)
    return c.html(
      <PromotionFormPage user={user} categories={categories} error={err?.message || 'Có lỗi xảy ra khi tạo khuyến mãi. Mã khuyến mãi có thể đã tồn tại.'} />
    )
  }
})

adminRoutes.get('/khuyen-mai/:id/sua', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  const [promotion, categories] = await Promise.all([getPromotionById(db, id), listCategories(db)])
  if (!promotion) return c.text('Không tìm thấy khuyến mãi', 404)
  return c.html(<PromotionFormPage user={user} categories={categories} promotion={promotion} />)
})

adminRoutes.post('/khuyen-mai/:id/sua', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  const body = await c.req.parseBody()

  try {
    const input = parsePromotionForm(body)
    await updatePromotion(db, id, input)
    return c.redirect('/admin/khuyen-mai')
  } catch (err: any) {
    const [promotion, categories] = await Promise.all([getPromotionById(db, id), listCategories(db)])
    return c.html(
      <PromotionFormPage
        user={user}
        categories={categories}
        promotion={promotion}
        error={err?.message || 'Có lỗi xảy ra khi lưu khuyến mãi.'}
      />
    )
  }
})

adminRoutes.post('/khuyen-mai/:id/xoa', requireAdmin, async (c) => {
  const db = c.env.DB
  const id = Number(c.req.param('id'))
  const promotion = await getPromotionById(db, id)
  if (!promotion) return c.text('Không tìm thấy khuyến mãi', 404)

  if (promotion.used_count > 0) {
    const user = c.get('user')!
    const [summary, listResult, featured] = await Promise.all([
      getPromotionsSummary(db),
      listPromotionsFiltered(db, { page: 1, pageSize: 10 }),
      getFeaturedPromotion(db)
    ])
    return c.html(
      <PromotionsPage
        user={user}
        promotions={listResult.promotions}
        total={listResult.total}
        page={listResult.page}
        pageSize={listResult.pageSize}
        totalPages={listResult.totalPages}
        summary={summary}
        featured={featured}
        filters={{ status: '', query: '' }}
        error="Không thể xóa khuyến mãi đã có lượt sử dụng thật. Vui lòng bấm Sửa và tắt Kích hoạt thay vì xóa."
      />
    )
  }

  await deletePromotion(db, id)
  return c.redirect('/admin/khuyen-mai')
})

// ==================== Nhân viên (admin only) ====================
adminRoutes.get('/nhan-vien', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const staffList = await listStaffUsers(db)
  return c.html(<StaffPage user={user} staffList={staffList} />)
})

adminRoutes.get('/nhan-vien/them', requireAdmin, async (c) => {
  const user = c.get('user')!
  return c.html(<StaffFormPage user={user} />)
})

adminRoutes.post('/nhan-vien/them', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()

  try {
    const input = await parseStaffCreateForm(db, body)
    await createStaffUser(db, input)
    return c.redirect('/admin/nhan-vien')
  } catch (err: any) {
    return c.html(<StaffFormPage user={user} error={err?.message || 'Có lỗi xảy ra khi tạo tài khoản.'} />)
  }
})

adminRoutes.get('/nhan-vien/:id/sua', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  const staffUser = await getStaffUserById(db, id)
  if (!staffUser) return c.text('Không tìm thấy tài khoản', 404)
  return c.html(<StaffFormPage user={user} staffUser={staffUser} />)
})

adminRoutes.post('/nhan-vien/:id/sua', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  const body = await c.req.parseBody()
  const staffUser = await getStaffUserById(db, id)
  if (!staffUser) return c.text('Không tìm thấy tài khoản', 404)

  try {
    const input = parseStaffUpdateForm(body)
    const isSelf = id === user.id

    // Không cho tự đổi vai trò hoặc tự khoá tài khoản của chính mình
    const finalRole = isSelf ? staffUser.role : input.role
    const finalIsActive = isSelf ? true : input.is_active

    // Nếu đây là admin cuối cùng đang active, không cho hạ role hoặc khoá tài khoản
    if (staffUser.role === 'admin' && (finalRole !== 'admin' || finalIsActive === false)) {
      const activeAdmins = await countActiveAdmins(db)
      if (activeAdmins <= 1) {
        throw new Error('Không thể hạ quyền hoặc khoá tài khoản Quản trị viên cuối cùng.')
      }
    }

    await updateStaffUser(db, id, { ...input, role: finalRole, is_active: finalIsActive })
    return c.redirect('/admin/nhan-vien')
  } catch (err: any) {
    return c.html(
      <StaffFormPage user={user} staffUser={staffUser} error={err?.message || 'Có lỗi xảy ra khi lưu tài khoản.'} />
    )
  }
})

adminRoutes.post('/nhan-vien/:id/khoa-mo', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  if (id === user.id) return c.text('Không thể tự khoá tài khoản của mình', 400)

  const staffUser = await getStaffUserById(db, id)
  if (!staffUser) return c.text('Không tìm thấy tài khoản', 404)

  const nextActive = !staffUser.is_active
  if (staffUser.role === 'admin' && !nextActive) {
    const activeAdmins = await countActiveAdmins(db)
    if (activeAdmins <= 1) {
      return c.text('Không thể khoá tài khoản Quản trị viên cuối cùng.', 400)
    }
  }

  await toggleStaffActive(db, id, nextActive)
  return c.redirect('/admin/nhan-vien')
})

adminRoutes.post('/nhan-vien/:id/xoa', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const id = Number(c.req.param('id'))
  if (id === user.id) return c.text('Không thể tự xoá tài khoản của mình', 400)

  const staffUser = await getStaffUserById(db, id)
  if (!staffUser) return c.text('Không tìm thấy tài khoản', 404)

  if (staffUser.role === 'admin') {
    const activeAdmins = await countActiveAdmins(db)
    if (activeAdmins <= 1 && staffUser.is_active) {
      return c.text('Không thể xoá tài khoản Quản trị viên cuối cùng.', 400)
    }
  }

  await deleteStaffUser(db, id)
  return c.redirect('/admin/nhan-vien')
})

// ==================== Cài đặt (module nhiều tab, xây lại theo ảnh tham chiếu ở v2.7.0) ====================
// Tab hiện tại chọn qua query ?tab=... (mặc định "thong-tin-chung"), giữ nguyên toàn bộ route POST
// cũ (/cai-dat, /cai-dat/gui-test, /cai-dat/telegram, /cai-dat/telegram/gui-test) từ v2.1 cho tab
// "Email & Thông báo" để không phá vỡ liên kết cũ.
const VALID_TABS: SettingsTab[] = ['thong-tin-chung', 'cua-hang', 'thanh-toan', 'van-chuyen', 'email-thong-bao', 'phan-quyen', 'nhat-ky']

function resolveTab(raw: string | undefined): SettingsTab {
  return (VALID_TABS as string[]).includes(raw || '') ? (raw as SettingsTab) : 'thong-tin-chung'
}

/** Nạp dữ liệu phụ theo tab đang xem (staffList cho Phân quyền, activity cho Nhật ký) — tránh query dư cho các tab không cần */
async function loadTabExtras(db: D1Database, tab: SettingsTab) {
  if (tab === 'phan-quyen') {
    return { staffList: await listStaffUsers(db) }
  }
  if (tab === 'nhat-ky') {
    const [recentOrders, recentTxns] = await Promise.all([listOrders(db, 8), listRecentTransactions(db, 8)])
    const activity: ActivityItem[] = [
      ...recentOrders.map((o) => ({
        type: 'order' as const,
        icon: 'fa-receipt',
        iconClass: 'txn-nhap',
        text: `Đơn hàng mới ${o.order_code} — ${o.customer_name} (${o.total_amount.toLocaleString('vi-VN')}đ)`,
        time: new Date(o.created_at).toLocaleString('vi-VN')
      })),
      ...recentTxns.map((t) => ({
        type: 'stock' as const,
        icon: STOCK_TXN_ICONS[t.type],
        iconClass: `txn-${t.type}`,
        text: `${STOCK_TXN_LABELS[t.type]}: ${t.product_name} (${t.quantity > 0 ? '+' : ''}${t.quantity}) ${t.created_by ? 'bởi ' + t.created_by : ''}`,
        time: new Date(t.created_at).toLocaleString('vi-VN')
      }))
    ].sort((a, b) => (a.time < b.time ? 1 : -1))
    return { activity }
  }
  return {}
}

adminRoutes.get('/cai-dat', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const activeTab = resolveTab(c.req.query('tab'))
  const settings = await getSettings(db)
  const extras = await loadTabExtras(db, activeTab)
  return c.html(<SettingsPage user={user} settings={settings} activeTab={activeTab} {...extras} />)
})

// ---------- Tab "Thông tin chung": Cài đặt kinh doanh ----------
adminRoutes.post('/cai-dat/thong-tin-chung', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()

  await setSettings(db, {
    biz_currency: 'VND',
    biz_date_format: 'DD/MM/YYYY',
    biz_language: 'vi',
    biz_timezone: 'Asia/Ho_Chi_Minh',
    biz_show_stock: body.biz_show_stock === '1' ? '1' : '0',
    biz_allow_out_of_stock_order: body.biz_allow_out_of_stock_order === '1' ? '1' : '0',
    biz_auto_confirm_order: body.biz_auto_confirm_order === '1' ? '1' : '0',
    biz_enable_reviews: body.biz_enable_reviews === '1' ? '1' : '0'
  })

  const settings = await getSettings(db)
  return c.html(<SettingsPage user={user} settings={settings} activeTab="thong-tin-chung" bizSuccess="Đã lưu cài đặt kinh doanh thành công." />)
})

// ---------- Tab "Cửa hàng": Thông tin cửa hàng ----------
adminRoutes.post('/cai-dat/cua-hang', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()

  const storeName = String(body.store_name || '').trim()
  if (!storeName) {
    const settings = await getSettings(db)
    return c.html(<SettingsPage user={user} settings={settings} activeTab="cua-hang" storeError="Vui lòng nhập tên cửa hàng" />)
  }

  await setSettings(db, {
    store_name: storeName,
    store_slogan: String(body.store_slogan || '').trim(),
    store_description: String(body.store_description || '').trim(),
    store_logo: String(body.store_logo || '').trim(),
    store_email: String(body.store_email || '').trim(),
    store_phone: String(body.store_phone || '').trim(),
    store_address: String(body.store_address || '').trim()
  })

  const settings = await getSettings(db)
  return c.html(<SettingsPage user={user} settings={settings} activeTab="cua-hang" storeSuccess="Đã lưu thông tin cửa hàng thành công." />)
})

// ---------- Tab "Cửa hàng": Mạng xã hội ----------
adminRoutes.post('/cai-dat/mang-xa-hoi', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()

  await setSettings(db, {
    social_facebook: String(body.social_facebook || '').trim(),
    social_instagram: String(body.social_instagram || '').trim(),
    social_zalo: String(body.social_zalo || '').trim(),
    social_youtube: String(body.social_youtube || '').trim()
  })

  const settings = await getSettings(db)
  return c.html(<SettingsPage user={user} settings={settings} activeTab="cua-hang" socialSuccess="Đã lưu liên kết mạng xã hội thành công." />)
})

// ---------- Tab "Vận chuyển" ----------
adminRoutes.post('/cai-dat/van-chuyen', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()

  await setSettings(db, {
    shipping_default_fee: String(body.shipping_default_fee || '').trim(),
    shipping_freeship_threshold: String(body.shipping_freeship_threshold || '').trim()
  })

  const settings = await getSettings(db)
  return c.html(<SettingsPage user={user} settings={settings} activeTab="van-chuyen" shippingSuccess="Đã lưu cấu hình vận chuyển thành công." />)
})

// ---------- Tab "Thông tin chung": Đổi mật khẩu tự phục vụ ----------
adminRoutes.get('/cai-dat/doi-mat-khau', requireAdmin, async (c) => {
  const user = c.get('user')!
  return c.html(<ChangePasswordPage user={user} />)
})

adminRoutes.post('/cai-dat/doi-mat-khau', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()

  const currentPassword = String(body.current_password || '')
  const newPassword = String(body.new_password || '')
  const confirmPassword = String(body.confirm_password || '')

  if (newPassword !== confirmPassword) {
    return c.html(<ChangePasswordPage user={user} error="Mật khẩu mới nhập lại không khớp" />)
  }

  const result = await changeOwnPassword(db, user.id, currentPassword, newPassword)
  if (!result.ok) {
    const msg =
      result.error === 'wrong_current' ? 'Mật khẩu hiện tại không đúng' :
      result.error === 'too_short' ? 'Mật khẩu mới phải có ít nhất 6 ký tự' :
      'Không tìm thấy tài khoản'
    return c.html(<ChangePasswordPage user={user} error={msg} />)
  }

  return c.html(<ChangePasswordPage user={user} success="Đã đổi mật khẩu thành công." />)
})

// ---------- Tab "Thông tin chung": Phiên đăng nhập (danh sách thật từ bảng sessions) ----------
adminRoutes.get('/cai-dat/phien-dang-nhap', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const currentSessionId = getSessionCookie(c)
  const { results } = await db
    .prepare(`SELECT id, created_at, expires_at FROM sessions WHERE user_id = ? ORDER BY created_at DESC`)
    .bind(user.id)
    .all<{ id: string; created_at: string; expires_at: string }>()
  return c.html(<SessionsPage user={user} sessions={results || []} currentSessionId={currentSessionId} />)
})

adminRoutes.post('/cai-dat/phien-dang-nhap/:id/thu-hoi', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const sessionId = c.req.param('id')
  const currentSessionId = getSessionCookie(c)

  if (sessionId === currentSessionId) {
    return c.text('Không thể thu hồi phiên đang dùng để đăng nhập — vui lòng dùng nút Đăng xuất.', 400)
  }
  await db.prepare(`DELETE FROM sessions WHERE id = ? AND user_id = ?`).bind(sessionId, user.id).run()
  return c.redirect('/admin/cai-dat/phien-dang-nhap')
})

// ---------- Tab "Email & Thông báo" — giữ nguyên toàn bộ route từ v2.1, chỉ đổi cách render (kèm activeTab) ----------
adminRoutes.post('/cai-dat', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()

  const notificationEmail = String(body.notification_email || '').trim()
  const newApiKey = String(body.resend_api_key || '').trim()

  if (!notificationEmail) {
    const settings = await getSettings(db)
    return c.html(<SettingsPage user={user} settings={settings} activeTab="email-thong-bao" error="Vui lòng nhập email nhận thông báo" />)
  }

  await setSetting(db, 'notification_email', notificationEmail)
  if (newApiKey) {
    await setSetting(db, 'resend_api_key', newApiKey)
  }

  const settings = await getSettings(db)
  return c.html(<SettingsPage user={user} settings={settings} activeTab="email-thong-bao" success="Đã lưu cài đặt thông báo thành công." />)
})

adminRoutes.post('/cai-dat/gui-test', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const settings = await getSettings(db)

  const testResult = await sendOrderNotificationEmail(db, {
    orderCode: 'HLA-TEST-' + Date.now(),
    customerName: 'Khách hàng thử nghiệm',
    phone: '0900000000',
    email: null,
    address: '123 Đường Test, Quảng Bình',
    note: 'Đây là email test từ trang Cài đặt — không phải đơn hàng thật.',
    paymentMethod: 'cod',
    totalAmount: 150000,
    totalQuantity: 2,
    items: [
      { product_name: 'Nhang Vetiver (sản phẩm mẫu)', price: 75000, quantity: 2, subtotal: 150000 }
    ]
  })

  return c.html(<SettingsPage user={user} settings={settings} activeTab="email-thong-bao" testResult={testResult} />)
})

adminRoutes.post('/cai-dat/telegram', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const body = await c.req.parseBody()

  const newBotToken = String(body.telegram_bot_token || '').trim()
  const chatId = String(body.telegram_chat_id || '').trim()

  if (!chatId) {
    const settings = await getSettings(db)
    return c.html(<SettingsPage user={user} settings={settings} activeTab="email-thong-bao" telegramError="Vui lòng nhập Chat ID của Group Telegram" />)
  }

  await setSetting(db, 'telegram_chat_id', chatId)
  if (newBotToken) {
    await setSetting(db, 'telegram_bot_token', newBotToken)
  }

  const settings = await getSettings(db)
  if (!settings.telegram_bot_token) {
    return c.html(
      <SettingsPage user={user} settings={settings} activeTab="email-thong-bao" telegramError="Đã lưu Chat ID, nhưng chưa có Bot Token — vui lòng nhập Bot Token để có thể gửi thông báo." />
    )
  }

  return c.html(<SettingsPage user={user} settings={settings} activeTab="email-thong-bao" telegramSuccess="Đã lưu cài đặt Telegram thành công." />)
})

adminRoutes.post('/cai-dat/telegram/gui-test', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const settings = await getSettings(db)

  const telegramTestResult = await sendTelegramTestMessage(settings.telegram_bot_token, settings.telegram_chat_id)

  return c.html(<SettingsPage user={user} settings={settings} activeTab="email-thong-bao" telegramTestResult={telegramTestResult} />)
})

async function parseStaffCreateForm(db: D1Database, body: Record<string, any>) {
  const username = String(body.username || '').trim()
  const password = String(body.password || '')
  const fullName = String(body.full_name || '').trim()
  const role = String(body.role || 'staff') === 'admin' ? 'admin' : 'staff'
  const isActive = body.is_active === undefined ? true : body.is_active === 'on' || body.is_active === 'true'

  if (!username) throw new Error('Vui lòng nhập tên đăng nhập')
  if (!/^[a-zA-Z0-9_.]+$/.test(username)) throw new Error('Tên đăng nhập chỉ được chứa chữ, số, gạch dưới, dấu chấm')
  if (!password || password.length < 6) throw new Error('Mật khẩu phải có ít nhất 6 ký tự')

  const existing = await getStaffUserByUsername(db, username)
  if (existing) throw new Error('Tên đăng nhập đã tồn tại, vui lòng chọn tên khác')

  return {
    username,
    password,
    full_name: fullName || undefined,
    role: role as 'admin' | 'staff',
    is_active: isActive
  }
}

function parseStaffUpdateForm(body: Record<string, any>) {
  const password = String(body.password || '')
  const fullName = String(body.full_name || '').trim()
  const role = String(body.role || 'staff') === 'admin' ? 'admin' : 'staff'
  const isActive = body.is_active === 'on' || body.is_active === 'true'

  if (password && password.length < 6) throw new Error('Mật khẩu mới phải có ít nhất 6 ký tự')

  return {
    full_name: fullName || undefined,
    role: role as 'admin' | 'staff',
    is_active: isActive,
    password: password || undefined
  }
}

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
    is_active: body.is_active === 'on' || body.is_active === 'true',
    stock_quantity: body.stock_quantity !== undefined && body.stock_quantity !== '' ? Number(body.stock_quantity) : undefined,
    stock_min: body.stock_min !== undefined && body.stock_min !== '' ? Number(body.stock_min) : undefined
  }
}

/** Chuẩn hóa các trường chung của form Danh mục (Thêm/Sửa đều dùng phần này) */
function parseCategoryFieldsCommon(body: Record<string, any>) {
  const name = String(body.name || '').trim()
  if (!name) throw new Error('Vui lòng nhập tên danh mục')

  return {
    name,
    description: String(body.description || '').trim() || undefined,
    is_active: body.is_active === 'on' || body.is_active === 'true',
    sort_order: body.sort_order !== undefined && body.sort_order !== '' ? Number(body.sort_order) : 0
  }
}

/** Form Thêm mới: cần sinh/kiểm tra slug (mã định danh duy nhất, dùng trong URL lọc trang public /products) */
async function parseNewCategoryForm(db: D1Database, body: Record<string, any>) {
  const common = parseCategoryFieldsCommon(body)
  let slug = String(body.slug || '').trim()
  if (!slug) slug = slugifyCategorySlug(common.name)
  if (!slug) throw new Error('Không thể tạo slug từ tên danh mục, vui lòng nhập slug thủ công')

  const existing = await db.prepare(`SELECT id FROM categories WHERE slug = ?`).bind(slug).first()
  if (existing) throw new Error(`Slug "${slug}" đã được sử dụng, vui lòng chọn tên khác hoặc nhập slug khác`)

  return { ...common, slug }
}

/** Form Sửa: cho phép đổi slug nhưng phải kiểm tra trùng với danh mục khác (loại trừ chính nó) */
async function parseCategoryEditForm(db: D1Database, id: number, body: Record<string, any>) {
  const common = parseCategoryFieldsCommon(body)
  let slug = String(body.slug || '').trim()
  if (!slug) slug = slugifyCategorySlug(common.name)
  if (!slug) throw new Error('Không thể tạo slug từ tên danh mục, vui lòng nhập slug thủ công')

  const existing = await db.prepare(`SELECT id FROM categories WHERE slug = ? AND id != ?`).bind(slug, id).first()
  if (existing) throw new Error(`Slug "${slug}" đã được sử dụng bởi danh mục khác, vui lòng chọn slug khác`)

  return { ...common, slug }
}

/** Chuẩn hóa các trường chung của form Phương thức thanh toán (Thêm/Sửa đều dùng phần này) */
function parsePaymentMethodFieldsCommon(body: Record<string, any>) {
  const name = String(body.name || '').trim()
  if (!name) throw new Error('Vui lòng nhập tên phương thức thanh toán')

  const showBankInfo = body.show_bank_info === 'on' || body.show_bank_info === 'true'
  const bankName = String(body.bank_name || '').trim()
  const bankAccountNumber = String(body.bank_account_number || '').trim()
  const bankAccountHolder = String(body.bank_account_holder || '').trim()

  if (showBankInfo && (!bankName || !bankAccountNumber || !bankAccountHolder)) {
    throw new Error('Vui lòng điền đầy đủ Ngân hàng, Số tài khoản và Chủ tài khoản khi bật hiển thị thông tin chuyển khoản')
  }

  let icon = String(body.icon || '').trim() || 'wallet'
  icon = icon.replace(/^fa-/, '')

  return {
    name,
    description: String(body.description || '').trim() || undefined,
    icon: `fa-${icon}`,
    show_bank_info: showBankInfo,
    bank_name: showBankInfo ? bankName : undefined,
    bank_account_number: showBankInfo ? bankAccountNumber : undefined,
    bank_account_holder: showBankInfo ? bankAccountHolder : undefined,
    is_active: body.is_active === 'on' || body.is_active === 'true',
    sort_order: body.sort_order !== undefined && body.sort_order !== '' ? Number(body.sort_order) : 0
  }
}

/** Form Thêm mới: cần sinh/kiểm tra code (mã định danh duy nhất, lưu vào orders.payment_method) */
async function parseNewPaymentMethodForm(db: D1Database, body: Record<string, any>) {
  const common = parsePaymentMethodFieldsCommon(body)
  let code = String(body.code || '').trim()
  if (!code) code = slugifyCode(common.name)
  if (!code) throw new Error('Không thể tạo mã (code) từ tên phương thức, vui lòng nhập mã thủ công')

  const existing = await db.prepare(`SELECT id FROM payment_methods WHERE code = ?`).bind(code).first()
  if (existing) throw new Error(`Mã "${code}" đã được sử dụng, vui lòng chọn tên khác hoặc nhập mã khác`)

  return { ...common, code }
}

/** Form Sửa: giữ nguyên code cũ, không cho đổi (đã dùng trong orders.payment_method) */
function parsePaymentMethodEditForm(body: Record<string, any>) {
  const common = parsePaymentMethodFieldsCommon(body)
  const code = String(body.code || '').trim()
  if (!code) throw new Error('Thiếu mã phương thức thanh toán')
  return { ...common, code }
}

// ==================== Báo cáo (/admin/bao-cao) ====================

/** Tải toàn bộ dữ liệu báo cáo cho 1 khoảng ngày (dùng chung cho trang xem + xuất CSV) */
async function loadReportData(db: D1Database, range: ReturnType<typeof resolveReportRange>) {
  const prev = previousRange(range)
  const [
    overview,
    prevOverview,
    newCustomers,
    prevNewCustomers,
    revenueSeries,
    categoryStats,
    bestSellers,
    paymentStats,
    newCustomersSeries,
    cancelInfo,
    prevCancelInfo,
    repeatInfo,
    prevRepeatInfo
  ] = await Promise.all([
    getReportOverview(db, range.from, range.to),
    getReportOverview(db, prev.from, prev.to),
    getNewCustomersCount(db, range.from, range.to),
    getNewCustomersCount(db, prev.from, prev.to),
    getRevenueSeriesRange(db, range.from, range.to),
    getRevenueByCategoryRange(db, range.from, range.to),
    getBestSellersRange(db, range.from, range.to, 5),
    getPaymentMethodBreakdownRange(db, range.from, range.to),
    getNewCustomersSeriesRange(db, range.from, range.to),
    getCancelRate(db, range.from, range.to),
    getCancelRate(db, prev.from, prev.to),
    getRepeatCustomerRate(db, range.from, range.to),
    getRepeatCustomerRate(db, prev.from, prev.to)
  ])

  const { profit: estimatedProfit, cost: estimatedCost } = estimateProfit(overview.totalRevenue)
  const { profit: prevEstimatedProfit, cost: prevEstimatedCost } = estimateProfit(prevOverview.totalRevenue)

  return {
    overview,
    prevOverview,
    newCustomers,
    prevNewCustomers,
    revenueSeries,
    categoryStats,
    bestSellers,
    paymentStats,
    newCustomersSeries,
    estimatedProfit,
    estimatedCost,
    prevEstimatedProfit,
    prevEstimatedCost,
    cancelRate: cancelInfo.rate,
    prevCancelRate: prevCancelInfo.rate,
    repeatRate: repeatInfo.rate,
    prevRepeatRate: prevRepeatInfo.rate
  }
}

adminRoutes.get('/bao-cao', requireAdmin, async (c) => {
  const db = c.env.DB
  const user = c.get('user')!
  const range = resolveReportRange(
    String(c.req.query('range') || ''),
    String(c.req.query('from') || ''),
    String(c.req.query('to') || '')
  )
  const data = await loadReportData(db, range)

  return c.html(<ReportsPage user={user} range={range} {...data} />)
})

adminRoutes.get('/bao-cao/xuat-file', requireAdmin, async (c) => {
  const db = c.env.DB
  const range = resolveReportRange(
    String(c.req.query('range') || ''),
    String(c.req.query('from') || ''),
    String(c.req.query('to') || '')
  )
  const data = await loadReportData(db, range)

  const csv = reportToCsv({
    from: range.from,
    to: range.to,
    overview: data.overview,
    newCustomers: data.newCustomers,
    estimatedProfit: data.estimatedProfit,
    estimatedCost: data.estimatedCost,
    categoryStats: data.categoryStats,
    bestSellers: data.bestSellers,
    paymentStats: data.paymentStats,
    cancelRate: data.cancelRate,
    repeatRate: data.repeatRate
  })
  const dateStr = new Date().toISOString().slice(0, 10)
  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="bao-cao-hlafreshfarm-${range.from}-${range.to}-${dateStr}.csv"`
    }
  })
})
