import { Hono } from 'hono'
import type { Bindings } from '../index'
import { sendContactNotificationEmail, sendContactTelegramNotification } from '../lib/notify'

export const contactRoutes = new Hono<{ Bindings: Bindings }>()

interface ContactPayload {
  name: string
  phone?: string
  email?: string
  subject?: string
  message: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

contactRoutes.post('/', async (c) => {
  let payload: ContactPayload
  try {
    payload = await c.req.json()
  } catch {
    return c.json({ error: 'Dữ liệu gửi lên không hợp lệ' }, 400)
  }

  if (!payload.name || !payload.name.trim()) {
    return c.json({ error: 'Vui lòng nhập họ tên' }, 400)
  }
  if (!payload.message || !payload.message.trim()) {
    return c.json({ error: 'Vui lòng nhập nội dung liên hệ' }, 400)
  }
  if (payload.email && !emailPattern.test(payload.email)) {
    return c.json({ error: 'Email không hợp lệ' }, 400)
  }

  try {
    const db = c.env.DB
    if (!db) {
      console.warn('D1 binding "DB" chưa được cấu hình. Liên hệ không được lưu.')
      return c.json({ success: true, warning: 'not_persisted' })
    }

    await db
      .prepare(
        `INSERT INTO contact_messages (name, phone, email, subject, message) VALUES (?, ?, ?, ?, ?)`
      )
      .bind(
        payload.name.trim(),
        payload.phone?.trim() || null,
        payload.email?.trim() || null,
        payload.subject?.trim() || null,
        payload.message.trim()
      )
      .run()

    // Gửi email thông báo qua Resend + tin nhắn Telegram tới Group đã khai báo trong
    // Cài đặt thông báo (/admin/cai-dat) để Admin/Nhân viên biết ngay có người liên hệ —
    // không chặn response nếu gửi lỗi (chỉ log lại), liên hệ vẫn được lưu và trả về thành công.
    const notifyData = {
      name: payload.name.trim(),
      phone: payload.phone?.trim() || null,
      email: payload.email?.trim() || null,
      subject: payload.subject?.trim() || null,
      message: payload.message.trim()
    }

    const emailResult = await sendContactNotificationEmail(db, notifyData)
    if (!emailResult.sent) {
      console.warn('Gửi email thông báo liên hệ thất bại:', emailResult.error)
    }

    const telegramResult = await sendContactTelegramNotification(db, notifyData)
    if (!telegramResult.sent) {
      console.warn('Gửi thông báo Telegram liên hệ thất bại:', telegramResult.error)
    }

    return c.json({ success: true })
  } catch (err) {
    console.error('Contact save error:', err)
    return c.json({ error: 'Có lỗi xảy ra. Vui lòng thử lại sau.' }, 500)
  }
})
