import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import type { StaffUser } from '../../lib/db-staff'

interface StaffPageProps {
  user: AdminUser
  staffList: StaffUser[]
}

export const StaffPage: FC<StaffPageProps> = ({ user, staffList }) => {
  return (
    <AdminLayout title="Nhân viên" activePath="/admin/nhan-vien" user={user}>
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span><i class="fas fa-users mr-2" style="color:#66a530;"></i>Danh sách tài khoản ({staffList.length})</span>
          <a href="/admin/nhan-vien/them" class="admin-btn admin-btn-primary admin-btn-sm">
            <i class="fas fa-plus mr-1"></i>Thêm tài khoản
          </a>
        </div>
        {staffList.length === 0 ? (
          <div class="empty-state">
            <i class="fas fa-users"></i>
            Chưa có tài khoản nào
          </div>
        ) : (
          <table class="admin-table">
            <thead>
              <tr>
                <th>Tên đăng nhập</th>
                <th>Họ tên</th>
                <th>Vai trò</th>
                <th>Trạng thái</th>
                <th>Ngày tạo</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {staffList.map((s) => {
                const isSelf = s.id === user.id
                return (
                  <tr>
                    <td><strong>{s.username}</strong>{isSelf ? <span class="pm-badge" style="margin-left:0.4rem;">Bạn</span> : null}</td>
                    <td>{s.full_name || <span style="color:#9ca3af;">—</span>}</td>
                    <td>
                      <span class={`admin-role-tag ${s.role === 'admin' ? 'role-admin' : 'role-staff'}`}>
                        {s.role === 'admin' ? 'Quản trị viên' : 'Nhân viên'}
                      </span>
                    </td>
                    <td>
                      <form method="post" action={`/admin/nhan-vien/${s.id}/khoa-mo`}>
                        <button
                          type="submit"
                          class={`admin-btn admin-btn-sm ${s.is_active ? 'admin-btn-primary' : 'admin-btn-secondary'}`}
                          disabled={isSelf}
                          title={isSelf ? 'Không thể tự khoá tài khoản của mình' : ''}
                        >
                          <i class={`fas ${s.is_active ? 'fa-lock-open' : 'fa-lock'} mr-1`}></i>
                          {s.is_active ? 'Đang hoạt động' : 'Đã khoá'}
                        </button>
                      </form>
                    </td>
                    <td style="font-size:0.8rem;color:#6b7280;white-space:nowrap;">{s.created_at}</td>
                    <td>
                      <div style="display:flex;gap:0.5rem;">
                        <a href={`/admin/nhan-vien/${s.id}/sua`} class="admin-btn admin-btn-secondary admin-btn-sm">
                          <i class="fas fa-pen"></i>
                        </a>
                        <form
                          method="post"
                          action={`/admin/nhan-vien/${s.id}/xoa`}
                          onsubmit="return confirm('Xóa tài khoản này? Hành động không thể hoàn tác.')"
                        >
                          <button type="submit" class="admin-btn admin-btn-danger admin-btn-sm" disabled={isSelf} title={isSelf ? 'Không thể tự xoá tài khoản của mình' : ''}>
                            <i class="fas fa-trash"></i>
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  )
}
