// Data-access layer cho quản lý tài khoản Admin/Nhân viên (admin_users) — dùng cho UI "Quản lý nhân viên"
// và cho tính năng "Đổi mật khẩu" tự phục vụ ở tab Bảo mật (/admin/cai-dat, tab "Thông tin chung").
// Mỗi nhân viên có tài khoản riêng (không dùng tài khoản chung).

import { hashPassword, verifyPassword } from './auth'

export interface StaffUser {
  id: number
  username: string
  full_name: string | null
  role: 'admin' | 'staff'
  is_active: number
  created_at: string
}

/** Lấy tất cả tài khoản quản trị (admin + staff), mới nhất trước */
export async function listStaffUsers(db: D1Database): Promise<StaffUser[]> {
  const { results } = await db
    .prepare(`SELECT id, username, full_name, role, is_active, created_at FROM admin_users ORDER BY created_at DESC`)
    .all<StaffUser>()
  return results || []
}

export async function getStaffUserById(db: D1Database, id: number): Promise<StaffUser | null> {
  const row = await db
    .prepare(`SELECT id, username, full_name, role, is_active, created_at FROM admin_users WHERE id = ?`)
    .bind(id)
    .first<StaffUser>()
  return row || null
}

export async function getStaffUserByUsername(db: D1Database, username: string): Promise<StaffUser | null> {
  const row = await db
    .prepare(`SELECT id, username, full_name, role, is_active, created_at FROM admin_users WHERE username = ?`)
    .bind(username)
    .first<StaffUser>()
  return row || null
}

/** Đếm số tài khoản admin còn active — dùng để chặn xoá/khoá admin cuối cùng */
export async function countActiveAdmins(db: D1Database): Promise<number> {
  const row = await db
    .prepare(`SELECT COUNT(*) as cnt FROM admin_users WHERE role = 'admin' AND is_active = 1`)
    .first<{ cnt: number }>()
  return row?.cnt ?? 0
}

export interface StaffInput {
  username: string
  password: string
  full_name?: string
  role: 'admin' | 'staff'
  is_active?: boolean
}

export async function createStaffUser(db: D1Database, input: StaffInput): Promise<number> {
  const passwordHash = await hashPassword(input.password)
  const result = await db
    .prepare(
      `INSERT INTO admin_users (username, password_hash, full_name, role, is_active) VALUES (?, ?, ?, ?, ?)`
    )
    .bind(input.username, passwordHash, input.full_name || null, input.role, input.is_active === false ? 0 : 1)
    .run()
  return Number(result.meta.last_row_id)
}

export interface StaffUpdateInput {
  full_name?: string
  role: 'admin' | 'staff'
  is_active?: boolean
  password?: string // nếu có -> đổi mật khẩu, nếu rỗng/undefined -> giữ mật khẩu cũ
}

export async function updateStaffUser(db: D1Database, id: number, input: StaffUpdateInput): Promise<void> {
  if (input.password) {
    const passwordHash = await hashPassword(input.password)
    await db
      .prepare(`UPDATE admin_users SET full_name = ?, role = ?, is_active = ?, password_hash = ? WHERE id = ?`)
      .bind(input.full_name || null, input.role, input.is_active === false ? 0 : 1, passwordHash, id)
      .run()
  } else {
    await db
      .prepare(`UPDATE admin_users SET full_name = ?, role = ?, is_active = ? WHERE id = ?`)
      .bind(input.full_name || null, input.role, input.is_active === false ? 0 : 1, id)
      .run()
  }
}

export async function toggleStaffActive(db: D1Database, id: number, isActive: boolean): Promise<void> {
  await db.prepare(`UPDATE admin_users SET is_active = ? WHERE id = ?`).bind(isActive ? 1 : 0, id).run()
}

/** Xoá tài khoản — dọn session liên quan trước để tránh lỗi FOREIGN KEY constraint */
export async function deleteStaffUser(db: D1Database, id: number): Promise<void> {
  await db.prepare(`DELETE FROM sessions WHERE user_id = ?`).bind(id).run()
  await db.prepare(`DELETE FROM admin_users WHERE id = ?`).bind(id).run()
}

/** Đổi mật khẩu TỰ PHỤC VỤ (dùng ở tab Bảo mật /admin/cai-dat) — yêu cầu nhập đúng mật khẩu hiện
 * tại trước khi đổi, khác với updateStaffUser() ở trang "Nhân viên" (admin có thể đặt lại mật khẩu
 * người khác mà không cần biết mật khẩu cũ). Trả về mã lỗi để hiển thị thông báo phù hợp, không throw. */
export async function changeOwnPassword(
  db: D1Database,
  userId: number,
  currentPassword: string,
  newPassword: string
): Promise<{ ok: true } | { ok: false; error: 'wrong_current' | 'not_found' | 'too_short' }> {
  if (!newPassword || newPassword.length < 6) return { ok: false, error: 'too_short' }

  const row = await db.prepare(`SELECT password_hash FROM admin_users WHERE id = ?`).bind(userId).first<{ password_hash: string }>()
  if (!row) return { ok: false, error: 'not_found' }

  const matches = await verifyPassword(currentPassword, row.password_hash)
  if (!matches) return { ok: false, error: 'wrong_current' }

  const newHash = await hashPassword(newPassword)
  await db.prepare(`UPDATE admin_users SET password_hash = ? WHERE id = ?`).bind(newHash, userId).run()
  return { ok: true }
}
