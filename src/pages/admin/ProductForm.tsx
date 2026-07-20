import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import type { Category, Product } from '../../lib/db-products'

interface ProductFormProps {
  user: AdminUser
  categories: Category[]
  product?: Product | null
  error?: string
}

export const ProductFormPage: FC<ProductFormProps> = ({ user, categories, product, error }) => {
  const isEdit = !!product
  const action = isEdit ? `/admin/san-pham/${product!.id}/sua` : '/admin/san-pham/them'

  return (
    <AdminLayout title={isEdit ? 'Sửa sản phẩm' : 'Thêm sản phẩm'} activePath="/admin/san-pham" user={user}>
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span>
            <i class="fas fa-box-open mr-2" style="color:#66a530;"></i>
            {isEdit ? `Sửa sản phẩm: ${product!.name}` : 'Thêm sản phẩm mới'}
          </span>
          <a href="/admin/san-pham" class="admin-btn admin-btn-secondary admin-btn-sm">
            <i class="fas fa-arrow-left mr-1"></i>Quay lại
          </a>
        </div>
        <div style="padding:1.5rem;">
          {error ? <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>{error}</div> : null}

          <form method="post" action={action}>
            <div class="admin-form-grid">
              <div class="admin-form-group">
                <label>Tên sản phẩm *</label>
                <input type="text" name="name" required value={product?.name || ''} />
              </div>
              <div class="admin-form-group">
                <label>Slug (đường dẫn URL) *</label>
                <input type="text" name="slug" required value={product?.slug || ''} placeholder="vi-du-san-pham" />
              </div>
              <div class="admin-form-group">
                <label>SKU (mã sản phẩm) *</label>
                <input type="text" name="sku" required value={product?.sku || ''} />
              </div>
              <div class="admin-form-group">
                <label>Danh mục *</label>
                <select name="category_id" required>
                  {categories.map((c) => (
                    <option value={c.id} selected={product?.category_id === c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div class="admin-form-group">
                <label>Giá gốc (đ) *</label>
                <input type="number" name="price_original" required min="0" value={product?.price_original ?? ''} />
              </div>
              <div class="admin-form-group">
                <label>Giá bán (đ) *</label>
                <input type="number" name="price_sale" required min="0" value={product?.price_sale ?? ''} />
              </div>
              <div class="admin-form-group">
                <label>Đơn vị tính</label>
                <input type="text" name="unit" value={product?.unit || ''} placeholder="500g / hộp" />
              </div>
              <div class="admin-form-group">
                <label>Tồn kho hiện tại</label>
                <input type="number" name="stock_quantity" min="0" value={product?.stock_quantity ?? 50} />
              </div>
              <div class="admin-form-group">
                <label>Ngưỡng tồn kho tối thiểu</label>
                <input type="number" name="stock_min" min="0" value={product?.stock_min ?? 10} />
              </div>
              <div class="admin-form-group">
                <label>Nhãn (badge)</label>
                <input type="text" name="badge" value={product?.badge || ''} placeholder="Sản phẩm yêu thích" />
              </div>
              <div class="admin-form-group">
                <label>Icon (FontAwesome)</label>
                <input type="text" name="icon" value={product?.icon || ''} placeholder="fa-fire" />
              </div>
              <div class="admin-form-group">
                <label>Theme (css class trang chi tiết)</label>
                <input type="text" name="theme" value={product?.theme || ''} />
              </div>
              <div class="admin-form-group admin-form-grid-full">
                <label>Đường dẫn ảnh</label>
                <input type="text" name="image" value={product?.image || ''} placeholder="/static/images/ten-anh.webp" />
              </div>
              <div class="admin-form-group admin-form-grid-full">
                <label>Mô tả ngắn</label>
                <textarea name="short_desc" rows={3}>{product?.short_desc || ''}</textarea>
              </div>
              <div class="admin-form-group admin-form-grid-full">
                <label>Đặc điểm nổi bật (mỗi dòng 1 đặc điểm)</label>
                <textarea name="features" rows={3} placeholder={'100% Vetiver\nÍt khói\nHương tự nhiên'}>
                  {(product?.features || []).join('\n')}
                </textarea>
              </div>
              <div class="admin-form-group admin-form-grid-full admin-checkbox-row">
                <input type="checkbox" name="is_active" id="is_active" checked={product ? !!product.is_active : true} />
                <label for="is_active" style="margin-bottom:0;">Hiển thị sản phẩm trên trang bán hàng</label>
              </div>
            </div>

            <div style="margin-top:1.5rem;display:flex;gap:0.75rem;">
              <button type="submit" class="admin-btn admin-btn-primary">
                <i class="fas fa-save mr-1"></i>{isEdit ? 'Lưu thay đổi' : 'Tạo sản phẩm'}
              </button>
              <a href="/admin/san-pham" class="admin-btn admin-btn-secondary">Hủy</a>
            </div>
          </form>
        </div>
      </div>
    </AdminLayout>
  )
}
