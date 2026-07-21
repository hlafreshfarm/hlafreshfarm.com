import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import type { PaymentMethod } from '../../lib/db-payment-methods'

interface PaymentMethodFormProps {
  user: AdminUser
  method?: PaymentMethod | null
  error?: string
}

export const PaymentMethodFormPage: FC<PaymentMethodFormProps> = ({ user, method, error }) => {
  const isEdit = !!method
  const action = isEdit ? `/admin/phuong-thuc-thanh-toan/${method!.id}/sua` : '/admin/phuong-thuc-thanh-toan/them'
  // show_bank_info mặc định bật khi Sửa 1 phương thức đã có sẵn khối chuyển khoản, hoặc khi Thêm mới (để admin điền luôn nếu cần)
  const showBankChecked = method ? !!method.show_bank_info : false

  return (
    <AdminLayout title={isEdit ? 'Sửa phương thức thanh toán' : 'Thêm phương thức thanh toán'} activePath="/admin/phuong-thuc-thanh-toan" user={user}>
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span>
            <i class="fas fa-credit-card mr-2" style="color:#66a530;"></i>
            {isEdit ? `Sửa phương thức: ${method!.name}` : 'Thêm phương thức thanh toán mới'}
          </span>
          <a href="/admin/phuong-thuc-thanh-toan" class="admin-btn admin-btn-secondary admin-btn-sm">
            <i class="fas fa-arrow-left mr-1"></i>Quay lại
          </a>
        </div>
        <div style="padding:1.5rem;">
          {error ? <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>{error}</div> : null}

          <form method="post" action={action}>
            <div class="admin-form-grid">
              <div class="admin-form-group">
                <label>Tên phương thức *</label>
                <input type="text" name="name" required value={method?.name || ''} placeholder="Ví dụ: Ví MoMo" />
              </div>
              <div class="admin-form-group">
                <label>
                  Mã (code) {isEdit ? null : <span style="font-weight:400;color:#9ca3af;">— để trống sẽ tự sinh từ tên</span>}
                </label>
                {isEdit ? (
                  <>
                    <input type="text" value={method!.code} disabled style="background:#f3f4f6;color:#6b7280;" />
                    <input type="hidden" name="code" value={method!.code} />
                  </>
                ) : (
                  <input type="text" name="code" placeholder="vi_momo" />
                )}
              </div>
              <div class="admin-form-group">
                <label>Icon (FontAwesome, không cần chữ "fa-")</label>
                <input type="text" name="icon" value={(method?.icon || 'fa-wallet').replace(/^fa-/, '')} placeholder="wallet" />
              </div>
              <div class="admin-form-group">
                <label>Thứ tự hiển thị</label>
                <input type="number" name="sort_order" min="0" value={method?.sort_order ?? 0} />
              </div>
              <div class="admin-form-group admin-form-grid-full">
                <label>Mô tả ngắn (hiển thị dưới tên phương thức cho khách)</label>
                <input type="text" name="description" value={method?.description || ''} placeholder="Ví dụ: Quét mã QR để thanh toán qua MoMo" />
              </div>
              <div class="admin-form-group admin-form-grid-full admin-checkbox-row">
                <input type="checkbox" name="show_bank_info" id="show_bank_info" checked={showBankChecked} onchange="document.getElementById('bankInfoFields').style.display = this.checked ? 'grid' : 'none'" />
                <label for="show_bank_info" style="margin-bottom:0;">
                  Hiển thị khối "Thông tin chuyển khoản" cho khách khi chọn phương thức này
                </label>
              </div>

              <div
                id="bankInfoFields"
                class="admin-form-grid admin-form-grid-full"
                style={`display:${showBankChecked ? 'grid' : 'none'};grid-template-columns:1fr 1fr;gap:1rem;padding:1rem;background:#f9fafb;border-radius:0.6rem;`}
              >
                <div class="admin-form-group">
                  <label>Ngân hàng</label>
                  <input type="text" name="bank_name" value={method?.bank_name || ''} placeholder="Ngân hàng SHB" />
                </div>
                <div class="admin-form-group">
                  <label>Số tài khoản</label>
                  <input type="text" name="bank_account_number" value={method?.bank_account_number || ''} placeholder="99999999" />
                </div>
                <div class="admin-form-group admin-form-grid-full">
                  <label>Chủ tài khoản</label>
                  <input type="text" name="bank_account_holder" value={method?.bank_account_holder || ''} placeholder="Phạm Thanh Thiệu" />
                </div>
              </div>

              <div class="admin-form-group admin-form-grid-full admin-checkbox-row">
                <input type="checkbox" name="is_active" id="is_active" checked={method ? !!method.is_active : true} />
                <label for="is_active" style="margin-bottom:0;">Hiển thị phương thức này cho khách trên website</label>
              </div>
            </div>

            <div style="margin-top:1.5rem;display:flex;gap:0.75rem;">
              <button type="submit" class="admin-btn admin-btn-primary">
                <i class="fas fa-save mr-1"></i>{isEdit ? 'Lưu thay đổi' : 'Tạo phương thức'}
              </button>
              <a href="/admin/phuong-thuc-thanh-toan" class="admin-btn admin-btn-secondary">Hủy</a>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  )
}
