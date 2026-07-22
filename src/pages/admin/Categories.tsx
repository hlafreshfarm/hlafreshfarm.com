import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import type { CategoriesSummary, CategoryWithCount } from '../../lib/db-products'

interface CategoriesPageProps {
  user: AdminUser
  categories: CategoryWithCount[]
  popularCategories: CategoryWithCount[]
  summary: CategoriesSummary
  status: string
  query: string
  error?: string
}

/** Icon FontAwesome cho từng danh mục thật của HLA FreshFarm — khớp với icon dùng ở bộ lọc trang public /products */
const CATEGORY_ICON: Record<string, string> = {
  'nhang-thom': 'fa-fire',
  'nu-huong-thao-moc': 'fa-spa',
  'dac-san-que': 'fa-gift'
}

/** Bảng màu icon avatar theo danh mục — lặp lại nếu có nhiều hơn 10 danh mục */
const ICON_COLOR_COUNT = 10

function buildQS(params: Record<string, string>): string {
  const usp = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v) usp.set(k, v)
  }
  const s = usp.toString()
  return s ? `?${s}` : ''
}

export const CategoriesPage: FC<CategoriesPageProps> = ({
  user,
  categories,
  popularCategories,
  summary,
  status,
  query,
  error
}) => {
  const hasActiveFilters = !!(status || query)

  return (
    <AdminLayout title="Danh mục" activePath="/admin/danh-muc" user={user}>
      {/* ==================== Header trang: tiêu đề + nút Thêm danh mục ==================== */}
      <div class="admin-page-header">
        <div>
          <h1 class="admin-page-header-title">Quản lý danh mục</h1>
          <p class="admin-page-header-sub">Tạo, chỉnh sửa và quản lý các danh mục sản phẩm.</p>
        </div>
        <a href="/admin/danh-muc/them" class="admin-btn admin-btn-primary">
          <i class="fas fa-plus mr-1"></i>Thêm danh mục
        </a>
      </div>

      {error ? (
        <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>{error}</div>
      ) : null}

      {/* ==================== Nội dung chính: bảng danh mục + sidebar phải ==================== */}
      <div class="orders-main-grid">
        <div class="admin-panel" style="margin-bottom:0;">
          {/* ------ Filter bar ------ */}
          <form method="get" action="/admin/danh-muc" class="admin-filter-bar">
            <select name="status" class="admin-filter-select" onchange="this.form.submit()">
              <option value="" selected={!status}>Tất cả trạng thái</option>
              <option value="hien" selected={status === 'hien'}>Đang hiển thị</option>
              <option value="an" selected={status === 'an'}>Đang ẩn</option>
            </select>
            <div class="admin-filter-search">
              <i class="fas fa-search"></i>
              <input type="text" name="q" placeholder="Tìm kiếm danh mục..." value={query} />
            </div>
            <button type="submit" class="admin-btn admin-btn-secondary admin-btn-sm">
              <i class="fas fa-filter mr-1"></i>Lọc
            </button>
            {hasActiveFilters ? <a href="/admin/danh-muc" class="admin-filter-clear">Xóa lọc</a> : null}
          </form>

          {categories.length === 0 ? (
            <div class="empty-state">
              <i class="fas fa-sitemap"></i>
              {hasActiveFilters ? 'Không tìm thấy danh mục phù hợp' : 'Chưa có danh mục nào'}
            </div>
          ) : (
            <div style="overflow-x:auto;">
              <table class="admin-table">
                <thead>
                  <tr>
                    <th>Danh mục</th>
                    <th>Mô tả</th>
                    <th>Số sản phẩm</th>
                    <th>Trạng thái</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {categories.map((cat, idx) => (
                    <tr>
                      <td>
                        <div class="category-name-cell">
                          <span class={`category-icon-badge color-${idx % ICON_COLOR_COUNT}`}>
                            <i class={`fas ${CATEGORY_ICON[cat.slug] || 'fa-tag'}`}></i>
                          </span>
                          <div>
                            <div class="category-name-main">{cat.name}</div>
                            <div class="category-name-slug">{cat.slug}</div>
                          </div>
                        </div>
                      </td>
                      <td class="category-desc-cell">{cat.description || '—'}</td>
                      <td>{cat.product_count} sản phẩm</td>
                      <td>
                        <span class={`status-pill ${cat.is_active ? 'category-status-hien' : 'category-status-an'}`}>
                          {cat.is_active ? 'Đang hiển thị' : 'Ẩn'}
                        </span>
                      </td>
                      <td>
                        <div class="order-actions">
                          <a href={`/admin/danh-muc/${cat.id}/sua`} class="order-action-btn" title="Sửa">
                            <i class="fas fa-pen"></i>
                          </a>
                          <form method="post" action={`/admin/danh-muc/${cat.id}/an-hien`} style="display:inline;">
                            <button type="submit" class="order-action-btn" title={cat.is_active ? 'Đang hiện — bấm để ẩn' : 'Đang ẩn — bấm để hiện'} style="border:none;">
                              <i class={`fas ${cat.is_active ? 'fa-eye' : 'fa-eye-slash'}`}></i>
                            </button>
                          </form>
                          <form
                            method="post"
                            action={`/admin/danh-muc/${cat.id}/xoa`}
                            style="display:inline;"
                            onsubmit="return confirm('Xóa danh mục này? Chỉ có thể xóa khi danh mục không còn sản phẩm nào.')"
                          >
                            <button type="submit" class="order-action-btn" title="Xóa" style="border:none;" disabled={cat.product_count > 0}>
                              <i class="fas fa-trash"></i>
                            </button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {categories.length > 0 ? (
            <div class="orders-pagination">
              <span class="orders-pagination-info">
                Hiển thị 1-{categories.length} của {categories.length} danh mục
              </span>
              <div class="orders-pagination-pages">
                <span class="page-btn disabled"><i class="fas fa-chevron-left"></i></span>
                <span class="page-btn active">1</span>
                <span class="page-btn disabled"><i class="fas fa-chevron-right"></i></span>
              </div>
              <select class="admin-filter-select" disabled>
                <option>{categories.length}/trang</option>
              </select>
            </div>
          ) : null}
        </div>

        {/* ------ Sidebar phải ------ */}
        <div class="orders-sidebar">
          <div class="admin-side-card">
            <div class="admin-side-card-title"><i class="fas fa-chart-pie mr-2" style="color:#66a530;"></i>Tổng quan danh mục</div>
            <div class="category-overview-card">
              <span class="category-overview-icon"><i class="fas fa-folder-tree"></i></span>
              <div>
                <div class="category-overview-value">{summary.total}</div>
                <div class="category-overview-label">Tổng danh mục</div>
              </div>
            </div>
            <div class="category-overview-stats">
              <span class="category-overview-stat stat-active"><span class="dot"></span>{summary.dangHienThi} Đang hiển thị</span>
              <span class="category-overview-stat stat-hidden"><span class="dot"></span>{summary.an} Đang ẩn</span>
            </div>
          </div>

          <div class="admin-side-card">
            <div class="admin-side-card-title"><i class="fas fa-ranking-star mr-2" style="color:#66a530;"></i>Danh mục phổ biến</div>
            {popularCategories.length === 0 || popularCategories.every((c) => c.product_count === 0) ? (
              <div class="empty-state" style="padding:1.5rem 0.5rem;">
                <i class="fas fa-box-open"></i>
                Chưa có dữ liệu sản phẩm
              </div>
            ) : (
              popularCategories.map((c) => (
                <div class="category-popular-row">
                  <span class="category-popular-name">{c.name}</span>
                  <span class="category-popular-count">{c.product_count} sản phẩm</span>
                </div>
              ))
            )}
            <a href="/admin/danh-muc" class="admin-btn admin-btn-secondary" style="width:100%;justify-content:center;margin-top:0.9rem;">
              Xem tất cả
            </a>
          </div>

          <div class="admin-side-card category-note-card">
            <div class="category-note-icon"><i class="fas fa-lightbulb"></i></div>
            <div class="admin-side-card-title" style="margin-bottom:0.35rem;">Ghi chú</div>
            <p>
              Dùng ô <strong>Thứ tự hiển thị</strong> trong form Thêm/Sửa danh mục để sắp xếp thứ tự các danh mục
              hiển thị trên trang bán hàng — số nhỏ hơn sẽ hiển thị trước.
            </p>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
