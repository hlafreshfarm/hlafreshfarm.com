import { Hono } from 'hono'
import type { Bindings, Variables } from '../index'
import { LoginPage } from '../pages/admin/Login'
import { verifyPassword, createSession, destroySession, getSessionCookie, setSessionCookie, clearSessionCookie } from '../lib/auth'

export const authRoutes = new Hono<{ Bindings: Bindings; Variables: Variables }>()

authRoutes.get('/dang-nhap', async (c) => {
  const user = c.get('user')
  if (user) return c.redirect('/admin')
  return c.html(<LoginPage />)
})

authRoutes.post('/dang-nhap', async (c) => {
  const db = c.env.DB
  const body = await c.req.parseBody()
  const username = String(body.username || '').trim()
  const password = String(body.password || '')

  if (!username || !password) {
    return c.html(<LoginPage error="Vui lòng nhập đầy đủ tên đăng nhập và mật khẩu" />, 400)
  }

  if (!db) {
    return c.html(<LoginPage error="Hệ thống chưa được cấu hình cơ sở dữ liệu." />, 500)
  }

  const admin = await db
    .prepare(`SELECT * FROM admin_users WHERE username = ? AND is_active = 1`)
    .bind(username)
    .first<{ id: number; username: string; password_hash: string; full_name: string | null; role: string; is_active: number }>()

  if (!admin) {
    return c.html(<LoginPage error="Tên đăng nhập hoặc mật khẩu không đúng" />, 401)
  }

  const isValid = await verifyPassword(password, admin.password_hash)
  if (!isValid) {
    return c.html(<LoginPage error="Tên đăng nhập hoặc mật khẩu không đúng" />, 401)
  }

  const sessionId = await createSession(db, admin.id)
  setSessionCookie(c, sessionId)
  return c.redirect('/admin')
})

authRoutes.post('/dang-xuat', async (c) => {
  const db = c.env.DB
  const sessionId = getSessionCookie(c)
  if (db && sessionId) {
    await destroySession(db, sessionId)
  }
  clearSessionCookie(c)
  return c.redirect('/dang-nhap')
})
