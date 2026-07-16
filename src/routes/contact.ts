import { Hono } from 'hono'
import type { Bindings } from '../index'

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

    return c.json({ success: true })
  } catch (err) {
    console.error('Contact save error:', err)
    return c.json({ error: 'Có lỗi xảy ra. Vui lòng thử lại sau.' }, 500)
  }
})
