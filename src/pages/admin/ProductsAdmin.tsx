import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice, type Product } from '../../lib/db-products'

interface ProductsAdminProps {
  user: AdminUser
  products: Product[]
}

export const ProductsAdminPage: FC<ProductsAdminProps> = ({ user, products }) => {
  return (
    <AdminLayout title="Sản phẩm" activePath="/admin/san-pham" user={user}>
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span><i class="fas fa-box-open mr-2" style="color:#66a530;"></i>Danh sách sản phẩm ({products.length})</span>
          <a href="/admin/san-pham/them" class="admin-btn admin-btn-primary admin-btn-sm">
            <i class="fas fa-plus mr-1"></i>Thêm sản phẩm
          </a>
        </div>
        {products.length === 0 ? (
          <div class="empty-state">
            <i class="fas fa-box-open"></i>
            Chưa có sản phẩm nào
          </div>
        ) : (
          <table class="admin-table">
            <thead>
              <tr>
                <th>Ảnh</th>
                <th>Tên sản phẩm</th>
                <th>Danh mục</th>
                <th>Giá</th>
                <th>Hiển thị</th>
                <th>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr>
                  <td>
                    {p.image ? <img src={p.image} alt={p.name} style="width:48px;height:48px;object-fit:cover;border-radius:0.5rem;" /> : null}
                  </td>
                  <td>
                    <div style="font-weight:600;">{p.name}</div>
                    <div style="font-size:0.78rem;color:#6b7280;">{p.sku}</div>
                  </td>
                  <td>{p.category_name}</td>
                  <td>
                    <div style="text-decoration:line-through;color:#9ca3af;font-size:0.78rem;">{formatPrice(p.price_original)}</div>
                    <div style="font-weight:700;color:#66a530;">{formatPrice(p.price_sale)}</div>
                  </td>
                  <td>
                    <form method="post" action={`/admin/san-pham/${p.id}/an-hien`}>
                      <button type="submit" class={`admin-btn admin-btn-sm ${p.is_active ? 'admin-btn-primary' : 'admin-btn-secondary'}`}>
                        <i class={`fas ${p.is_active ? 'fa-eye' : 'fa-eye-slash'} mr-1`}></i>
                        {p.is_active ? 'Đang hiện' : 'Đang ẩn'}
                      </button>
                    </form>
                  </td>
                  <td>
                    <div style="display:flex;gap:0.5rem;">
                      <a href={`/admin/san-pham/${p.id}/sua`} class="admin-btn admin-btn-secondary admin-btn-sm">
                        <i class="fas fa-pen"></i>
                      </a>
                      <form method="post" action={`/admin/san-pham/${p.id}/xoa`} onsubmit="return confirm('Xóa sản phẩm này? Hành động không thể hoàn tác.')">
                        <button type="submit" class="admin-btn admin-btn-danger admin-btn-sm">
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
