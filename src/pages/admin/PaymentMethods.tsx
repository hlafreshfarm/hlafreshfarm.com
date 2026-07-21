import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import type { PaymentMethod } from '../../lib/db-payment-methods'

interface PaymentMethodsPageProps {
  user: AdminUser
  methods: PaymentMethod[]
  error?: string
}

export const PaymentMethodsPage: FC<PaymentMethodsPageProps> = ({ user, methods, error }) => {
  const activeCount = methods.filter((m) => m.is_active).length

  return (
    <AdminLayout title="Phương thức thanh toán" activePath="/admin/phuong-thuc-thanh-toan" user={user}>
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span>
            <i class="fas fa-credit-card mr-2" style="color:#66a530;"></i>
            Danh sách phương thức thanh toán ({methods.length})
          </span>
          <a href="/admin/phuong-thuc-thanh-toan/them" class="admin-btn admin-btn-primary admin-btn-sm">
            <i class="fas fa-plus mr-1"></i>Thêm phương thức
          </a>
        </div>
        <div style="padding:1.25rem 1.5rem 0;">
          {error ? (
            <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>{error}</div>
          ) : null}
          <p style="color:#6b7280;font-size:0.85rem;margin-bottom:0.5rem;">
            Đây là các phương thức thanh toán hiển thị cho khách khi đặt hàng trên website. Gạt nút{' '}
            <strong>Hiện/Ẩn</strong> để tạm ẩn 1 phương thức mà không cần xóa. Với phương thức chuyển khoản,
            bấm <strong>Sửa</strong> để đổi Ngân hàng / Số tài khoản / Chủ tài khoản.
          </p>
        </div>
        {methods.length === 0 ? (
          <div class="empty-state">
            <i class="fas fa-credit-card"></i>
            Chưa có phương thức thanh toán nào
          </div>
        ) : (
          <table class="admin-table">
            <thead>
              <tr>
                <th>Phương thức</th>
                <th>Mô tả</th>
                <th>Thông tin chuyển khoản</th>
                <th>Hiện/Ẩn</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {methods.map((m) => (
                <tr>
                  <td>
                    <div style="display:flex;align-items:center;gap:0.6rem;">
                      <i class={`fas ${m.icon} pm-row-icon`}></i>
                      <div>
                        <div style="font-weight:600;">{m.name}</div>
                        <div style="font-size:0.75rem;color:#9ca3af;">{m.code}</div>
                      </div>
                    </div>
                  </td>
                  <td style="max-width:220px;color:#6b7280;font-size:0.82rem;">{m.description || '—'}</td>
                  <td style="font-size:0.8rem;color:#374151;">
                    {m.show_bank_info ? (
                      <>
                        <div>{m.bank_name || '—'}</div>
                        <div style="color:#66a530;font-weight:700;">{m.bank_account_number || '—'}</div>
                        <div style="color:#6b7280;">{m.bank_account_holder || '—'}</div>
                      </>
                    ) : (
                      <span style="color:#9ca3af;">Không áp dụng</span>
                    )}
                  </td>
                  <td>
                    <form method="post" action={`/admin/phuong-thuc-thanh-toan/${m.id}/an-hien`}>
                      <button type="submit" class={`pm-toggle-switch ${m.is_active ? 'active' : ''}`} title={m.is_active ? 'Bấm để ẩn' : 'Bấm để hiện'}>
                        <span class="pm-toggle-knob"></span>
                      </button>
                    </form>
                  </td>
                  <td>
                    <div style="display:flex;gap:0.5rem;">
                      <a href={`/admin/phuong-thuc-thanh-toan/${m.id}/sua`} class="admin-btn admin-btn-secondary admin-btn-sm">
                        <i class="fas fa-pen"></i>
                      </a>
                      <form
                        method="post"
                        action={`/admin/phuong-thuc-thanh-toan/${m.id}/xoa`}
                        onsubmit="return confirm('Xóa phương thức thanh toán này? Đơn hàng cũ đã dùng phương thức này vẫn được giữ lại, nhưng khách sẽ không thể chọn lại nữa.')"
                      >
                        <button type="submit" class="admin-btn admin-btn-danger admin-btn-sm" disabled={activeCount <= 1 && !!m.is_active}>
                          <i class="fas fa-trash"></i>
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  )
}
