import type { Context, Next } from 'hono'
import { getSessionCookie, getUserBySession, type AdminUser } from '../lib/auth'
import type { Bindings, Variables } from '../index'

type Ctx = Context<{ Bindings: Bindings; Variables: Variables }>

/** Gắn user hiện tại (nếu có session hợp lệ) vào context. Áp dụng cho toàn app. */
export async function attachUser(c: Ctx, next: Next) {
  const db = c.env.DB
  const sessionId = getSessionCookie(c)
  let user: AdminUser | null = null
  if (db && sessionId) {
    user = await getUserBySession(db, sessionId)
  }
  c.set('user', user)
  await next()
}

/** Bắt buộc đăng nhập (admin hoặc staff) để vào route quản trị */
export async function requireAuth(c: Ctx, next: Next) {
  const user = c.get('user')
  if (!user) {
    return c.redirect('/dang-nhap')
  }
  await next()
}

/** Bắt buộc vai trò admin (chặn staff) - dùng cho quản lý sản phẩm, báo cáo doanh thu */
export async function requireAdmin(c: Ctx, next: Next) {
  const user = c.get('user')
  if (!user) {
    return c.redirect('/dang-nhap')
  }
  if (user.role !== 'admin') {
    return c.text('Bạn không có quyền truy cập trang này.', 403)
  }
  await next()
}
