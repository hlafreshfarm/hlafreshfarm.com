import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import type { StaffUser } from '../../lib/db-staff'

interface StaffFormProps {
  user: AdminUser
  staffUser?: StaffUser | null
  error?: string
}

export const StaffFormPage: FC<StaffFormProps> = ({ user, staffUser, error }) => {
  const isEdit = !!staffUser
  const action = isEdit ? `/admin/nhan-vien/${staffUser!.id}/sua` : '/admin/nhan-vien/them'
  const isSelf = isEdit && staffUser!.id === user.id

  return (
    <AdminLayout title={isEdit ? 'Sửa tài khoản' : 'Thêm tài khoản'} activePath="/admin/nhan-vien" user={user}>
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span>
            <i class="fas fa-user-plus mr-2" style="color:#66a530;"></i>
            {isEdit ? `Sửa tài khoản: ${staffUser!.username}` : 'Thêm tài khoản mới'}
          </span>
          <a href="/admin/nhan-vien" class="admin-btn admin-btn-secondary admin-btn-sm">
            <i class="fas fa-arrow-left mr-1"></i>Quay lại
          </a>
        </div>
        <div style="padding:1.5rem;">
          {error ? <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>{error}</div> : null}

          <form method="post" action={action}>
            <div class="admin-form-grid">
              <div class="admin-form-group">
                <label>Tên đăng nhập *</label>
                {isEdit ? (
                  <input type="text" value={staffUser!.username} disabled style="background:#f3f4f6;color:#6b7280;" />
                ) : (
                  <input type="text" name="username" required placeholder="ví dụ: nguyenvana" autocomplete="username" />
                )}
              </div>
              <div class="admin-form-group">
                <label>Họ tên</label>
                <input type="text" name="full_name" value={staffUser?.full_name || ''} placeholder="Nguyễn Văn A" />
              </div>
              <div class="admin-form-group">
                <label>Vai trò *</label>
                <select name="role" required disabled={isSelf} title={isSelf ? 'Không thể tự đổi vai trò của mình' : ''}>
                  <option value="staff" selected={!staffUser || staffUser.role === 'staff'}>Nhân viên</option>
                  <option value="admin" selected={staffUser?.role === 'admin'}>Quản trị viên</option>
                </select>
                {isSelf ? <input type="hidden" name="role" value={staffUser!.role} /> : null}
              </div>
              <div class="admin-form-group">
                <label>{isEdit ? 'Mật khẩu mới (để trống nếu không đổi)' : 'Mật khẩu *'}</label>
                <input
                  type="password"
                  name="password"
                  required={!isEdit}
                  minlength={6}
                  autocomplete="new-password"
                  placeholder={isEdit ? '••••••••' : 'Tối thiểu 6 ký tự'}
                />
              </div>
              {isEdit ? (
                <div class="admin-form-group admin-form-grid-full admin-checkbox-row">
                  <input
                    type="checkbox"
                    name="is_active"
                    id="is_active"
                    checked={!!staffUser!.is_active}
                    disabled={isSelf}
                    title={isSelf ? 'Không thể tự khoá tài khoản của mình' : ''}
                  />
                  <label for="is_active" style="margin-bottom:0;">Tài khoản đang hoạt động</label>
                  {isSelf ? <input type="hidden" name="is_active" value="on" /> : null}
                </div>
              ) : null}
            </div>

            <div style="margin-top:1.5rem;display:flex;gap:0.75rem;">
              <button type="submit" class="admin-btn admin-btn-primary">
                <i class="fas fa-save mr-1"></i>{isEdit ? 'Lưu thay đổi' : 'Tạo tài khoản'}
              </button>
              <a href="/admin/nhan-vien" class="admin-btn admin-btn-secondary">Hủy</a>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  )
}
