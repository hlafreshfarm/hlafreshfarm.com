import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import type { Category } from '../../lib/db-products'

interface CategoryFormProps {
  user: AdminUser
  category?: Category | null
  /** Số sản phẩm đang thuộc danh mục này — dùng để cảnh báo khi đang sửa 1 danh mục còn sản phẩm */
  productCount?: number
  error?: string
}

export const CategoryFormPage: FC<CategoryFormProps> = ({ user, category, productCount = 0, error }) => {
  const isEdit = !!category
  const action = isEdit ? `/admin/danh-muc/${category!.id}/sua` : '/admin/danh-muc/them'

  return (
    <AdminLayout title={isEdit ? 'Sửa danh mục' : 'Thêm danh mục'} activePath="/admin/danh-muc" user={user}>
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span>
            <i class="fas fa-sitemap mr-2" style="color:#66a530;"></i>
            {isEdit ? `Sửa danh mục: ${category!.name}` : 'Thêm danh mục mới'}
          </span>
          <a href="/admin/danh-muc" class="admin-btn admin-btn-secondary admin-btn-sm">
            <i class="fas fa-arrow-left mr-1"></i>Quay lại
          </a>
        </div>
        <div style="padding:1.5rem;">
          {error ? <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>{error}</div> : null}

          <form method="post" action={action}>
            <div class="admin-form-grid">
              <div class="admin-form-group">
                <label>Tên danh mục *</label>
                <input type="text" name="name" required value={category?.name || ''} placeholder="Ví dụ: Nhang Thơm" />
              </div>
              <div class="admin-form-group">
                <label>
                  Slug (đường dẫn) {isEdit ? null : <span style="font-weight:400;color:#9ca3af;">— để trống sẽ tự sinh từ tên</span>}
                </label>
                <input type="text" name="slug" value={category?.slug || ''} placeholder="nhang-thom" />
              </div>
              <div class="admin-form-group">
                <label>Thứ tự hiển thị</label>
                <input type="number" name="sort_order" min="0" value={category?.sort_order ?? 0} />
                <div style="font-size:0.76rem;color:#9ca3af;margin-top:0.3rem;">Số nhỏ hơn hiển thị trước trên trang bán hàng.</div>
              </div>
              <div class="admin-form-group admin-form-grid-full">
                <label>Mô tả ngắn (hiển thị trong bảng quản trị)</label>
                <input
                  type="text"
                  name="description"
                  value={category?.description || ''}
                  placeholder="Ví dụ: Nhang thơm tự nhiên từ rễ Vetiver Quảng Bình..."
                />
              </div>
              <div class="admin-form-group admin-form-grid-full admin-checkbox-row">
                <input type="checkbox" name="is_active" id="is_active" checked={category ? !!category.is_active : true} />
                <label for="is_active" style="margin-bottom:0;">
                  Hiển thị danh mục này (và các sản phẩm thuộc danh mục) trên trang bán hàng
                </label>
              </div>
            </div>

            {isEdit && productCount > 0 ? (
              <div style="margin-top:1rem;padding:0.75rem 1rem;background:#fef3c7;color:#92400e;border-radius:0.6rem;font-size:0.82rem;">
                <i class="fas fa-circle-info mr-1"></i>
                Danh mục này hiện có <strong>{productCount} sản phẩm</strong>. Nếu ẩn danh mục, toàn bộ sản phẩm thuộc danh mục
                cũng sẽ tạm ẩn khỏi trang bán hàng. Không thể xóa danh mục khi vẫn còn sản phẩm.
              </div>
            ) : null}

            <div style="margin-top:1.5rem;display:flex;gap:0.75rem;">
              <button type="submit" class="admin-btn admin-btn-primary">
                <i class="fas fa-save mr-1"></i>{isEdit ? 'Lưu thay đổi' : 'Tạo danh mục'}
              </button>
              <a href="/admin/danh-muc" class="admin-btn admin-btn-secondary">Hủy</a>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  )
}
