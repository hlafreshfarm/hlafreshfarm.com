import { Hono } from 'hono'
import type { Bindings } from '../index'
import { sendOrderNotificationEmail, sendCustomerOrderConfirmationEmail, sendOrderTelegramNotification } from '../lib/notify'
import { listActivePaymentMethods } from '../lib/db-payment-methods'

interface OrderPayload {
  order: {
    order_id: string
    customer_name: string
    phone: string
    email?: string
    address: string
    note?: string
    total_quantity: number
    total_amount: number
    source?: string
    payment_method?: string
  }
  items: Array<{
    sku: string
    product_name: string
    price: number
    quantity: number
    subtotal: number
  }>
}

export const orderRoutes = new Hono<{ Bindings: Bindings }>()

const phonePattern = /^[0-9]{10,11}$/
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

orderRoutes.post('/', async (c) => {
  let payload: OrderPayload
  try {
    payload = await c.req.json()
  } catch {
    return c.json({ error: 'Dữ liệu gửi lên không hợp lệ' }, 400)
  }

  const { order, items } = payload || ({} as OrderPayload)

  if (!order || !items || !Array.isArray(items) || items.length === 0) {
    return c.json({ error: 'Thiếu thông tin đơn hàng hoặc sản phẩm' }, 400)
  }

  if (!order.customer_name || !order.customer_name.trim()) {
    return c.json({ error: 'Vui lòng nhập họ tên' }, 400)
  }
  if (!order.phone || !phonePattern.test(order.phone)) {
    return c.json({ error: 'Số điện thoại không hợp lệ' }, 400)
  }
  if (order.email && !emailPattern.test(order.email)) {
    return c.json({ error: 'Email không hợp lệ' }, 400)
  }
  if (!order.address || !order.address.trim()) {
    return c.json({ error: 'Vui lòng nhập địa chỉ giao hàng' }, 400)
  }

  const orderCode = order.order_id && order.order_id.trim() ? order.order_id.trim() : generateOrderCode()

  try {
    const db = c.env.DB
    if (!db) {
      // Không có D1 binding (ví dụ đang chạy dev mà chưa cấu hình) -> vẫn trả về thành công để không chặn UX,
      // nhưng log lại để dev biết.
      console.warn('D1 binding "DB" chưa được cấu hình. Đơn hàng không được lưu:', orderCode)
      return c.json({ success: true, order_id: orderCode, warning: 'not_persisted' })
    }

    // Xác thực payment_method theo danh sách phương thức thanh toán đang hoạt động trong D1
    // (thay cho việc hardcode chỉ 2 giá trị 'cod'/'bank_transfer' như trước v2.5.0) — nếu khách gửi lên
    // mã không tồn tại hoặc đã bị ẩn, fallback về phương thức đầu tiên đang hoạt động để đơn hàng vẫn hợp lệ.
    const activeMethods = await listActivePaymentMethods(db)
    if (activeMethods.length === 0) {
      return c.json({ error: 'Hiện chưa có phương thức thanh toán nào khả dụng. Vui lòng liên hệ shop.' }, 400)
    }
    const matchedMethod = activeMethods.find((m) => m.code === order.payment_method)
    const paymentMethod = matchedMethod ? matchedMethod.code : activeMethods[0].code

    const totalQuantity =
      order.total_quantity ?? items.reduce((sum, it) => sum + (it.quantity || 0), 0)
    const totalAmount =
      order.total_amount ?? items.reduce((sum, it) => sum + (it.subtotal || 0), 0)

    const insertOrder = await db
      .prepare(
        `INSERT INTO orders (order_code, customer_name, phone, email, address, note, total_quantity, total_amount, source, payment_method, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'moi')`
      )
      .bind(
        orderCode,
        order.customer_name.trim(),
        order.phone.trim(),
        order.email?.trim() || null,
        order.address.trim(),
        order.note?.trim() || null,
        totalQuantity,
        totalAmount,
        order.source || 'website',
        paymentMethod
      )
      .run()

    const orderId = insertOrder.meta.last_row_id

    const itemStatements = items.map((item) =>
      db
        .prepare(
          `INSERT INTO order_items (order_id, sku, product_name, price, quantity, subtotal) VALUES (?, ?, ?, ?, ?, ?)`
        )
        .bind(orderId, item.sku, item.product_name, item.price, item.quantity, item.subtotal)
    )

    if (itemStatements.length > 0) {
      await db.batch(itemStatements)
    }

        // Gửi email thông báo đơn hàng mới cho shop — không chặn response nếu gửi lỗi (chỉ log lại)
        const emailData = {
          orderCode,
          customerName: order.customer_name.trim(),
          phone: order.phone.trim(),
          email: order.email?.trim() || null,
          address: order.address.trim(),
          note: order.note?.trim() || null,
          paymentMethod,
          totalAmount,
          totalQuantity,
          items
        }

        const notifyResult = await sendOrderNotificationEmail(db, emailData)
        if (!notifyResult.sent) {
          console.warn('Gửi email thông báo đơn hàng thất bại:', notifyResult.error)
        }

        // Gửi email xác nhận cho khách hàng nếu khách có điền email lúc đặt hàng — không chặn response nếu lỗi
        if (emailData.email) {
          const customerNotifyResult = await sendCustomerOrderConfirmationEmail(db, emailData)
          if (!customerNotifyResult.sent) {
            console.warn('Gửi email xác nhận cho khách thất bại:', customerNotifyResult.error)
          }
        }

        // Gửi thông báo đơn hàng mới tới Group Telegram (Admin + Nhân viên) — không chặn response nếu lỗi
        const telegramResult = await sendOrderTelegramNotification(db, emailData)
        if (!telegramResult.sent) {
          console.warn('Gửi thông báo Telegram thất bại:', telegramResult.error)
        }

    return c.json({ success: true, order_id: orderCode })
  } catch (err) {
    console.error('Order save error:', err)
    return c.json({ error: 'Có lỗi xảy ra khi lưu đơn hàng. Vui lòng thử lại sau.' }, 500)
  }
})

// Endpoint đơn giản để admin xem danh sách đơn hàng gần nhất (bảo vệ cơ bản, có thể mở rộng auth sau)
orderRoutes.get('/', async (c) => {
  const db = c.env.DB
  if (!db) return c.json({ orders: [] })

  const { results } = await db
    .prepare(`SELECT * FROM orders ORDER BY created_at DESC LIMIT 50`)
    .all()

  return c.json({ orders: results })
})

function generateOrderCode(): string {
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
