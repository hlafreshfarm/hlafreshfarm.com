// Xác thực Admin/Nhân viên: hash mật khẩu (PBKDF2-SHA256 qua Web Crypto API - chạy được cả trên
// Cloudflare Workers và Node local), quản lý session lưu trong D1, đọc/ghi cookie.
//
// Lưu ý: Cloudflare Workers không có bộ nhớ dùng chung giữa các request nên session phải lưu ở D1,
// không dùng in-memory map.

import type { Context } from 'hono'

const PBKDF2_ITERATIONS = 100_000
const HASH_LENGTH_BITS = 256
const SALT_LENGTH_BYTES = 16
const SESSION_COOKIE_NAME = 'hla_session'
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000 // 7 ngày

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function hexToBytes(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2)
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(hex.substr(i * 2, 2), 16)
  }
  return bytes
}

async function deriveKey(password: string, salt: Uint8Array): Promise<Uint8Array> {
  const enc = new TextEncoder()
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, [
    'deriveBits'
  ])
  const derived = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations: PBKDF2_ITERATIONS, hash: 'SHA-256' },
    keyMaterial,
    HASH_LENGTH_BITS
  )
  return new Uint8Array(derived)
}

/** Hash mật khẩu, trả về chuỗi dạng "saltHex:hashHex" để lưu vào cột password_hash */
export async function hashPassword(password: string): Promise<string> {
  const salt = new Uint8Array(SALT_LENGTH_BYTES)
  crypto.getRandomValues(salt)
  const hash = await deriveKey(password, salt)
  return `${bytesToHex(salt)}:${bytesToHex(hash)}`
}

/** So khớp mật khẩu người dùng nhập với hash đã lưu */
export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [saltHex, hashHex] = stored.split(':')
  if (!saltHex || !hashHex) return false
  const salt = hexToBytes(saltHex)
  const computed = await deriveKey(password, salt)
  const computedHex = bytesToHex(computed)
  return timingSafeEqual(computedHex, hashHex)
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let result = 0
  for (let i = 0; i < a.length; i++) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return result === 0
}

function generateSessionId(): string {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  return bytesToHex(bytes)
}

export interface AdminUser {
  id: number
  username: string
  full_name: string | null
  role: 'admin' | 'staff'
  is_active: number
}

/** Tạo session mới sau khi đăng nhập thành công, trả về session id để set cookie */
export async function createSession(db: D1Database, userId: number): Promise<string> {
  const sessionId = generateSessionId()
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS).toISOString()
  await db
    .prepare(`INSERT INTO sessions (id, user_id, expires_at) VALUES (?, ?, ?)`)
    .bind(sessionId, userId, expiresAt)
    .run()
  return sessionId
}

/** Xoá session (đăng xuất) */
export async function destroySession(db: D1Database, sessionId: string): Promise<void> {
  await db.prepare(`DELETE FROM sessions WHERE id = ?`).bind(sessionId).run()
}

/** Lấy user hiện tại từ session id (đã kiểm tra hết hạn + is_active) */
export async function getUserBySession(db: D1Database, sessionId: string): Promise<AdminUser | null> {
  if (!sessionId) return null
  const row = await db
    .prepare(
      `SELECT u.id, u.username, u.full_name, u.role, u.is_active
       FROM sessions s
       JOIN admin_users u ON u.id = s.user_id
       WHERE s.id = ? AND s.expires_at > CURRENT_TIMESTAMP AND u.is_active = 1`
    )
    .bind(sessionId)
    .first<AdminUser>()
  return row || null
}

/** Đọc session cookie thô từ request */
export function getSessionCookie(c: Context): string | null {
  const cookieHeader = c.req.header('Cookie') || ''
  const match = cookieHeader.match(new RegExp(`${SESSION_COOKIE_NAME}=([^;]+)`))
  return match ? match[1] : null
}

/** Set cookie session (HttpOnly, Secure, SameSite=Lax) */
export function setSessionCookie(c: Context, sessionId: string) {
  const maxAge = Math.floor(SESSION_TTL_MS / 1000)
  c.header(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=${sessionId}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`
  )
}

/** Xoá cookie session (đăng xuất) */
export function clearSessionCookie(c: Context) {
  c.header('Set-Cookie', `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`)
}
