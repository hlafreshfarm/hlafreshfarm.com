import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice, PRODUCT_STATUS_LABELS, type Category, type CategoryStat, type ProductListItem, type ProductsSummary, type ProductStatus } from '../../lib/db-products'

interface ProductsAdminProps {
  user: AdminUser
  products: ProductListItem[]
  categories: Category[]
  summary: ProductsSummary
  categoryStats: CategoryStat[]
  total: number
  page: number
  pageSize: number
  totalPages: number
  filters: {
    categoryId: string
    status: string
    priceMin: string
    priceMax: string
    query: string
  }
  importMessage?: string | null
}

const STATUS_OPTIONS: Array<{ key: ProductStatus; label: string }> = [
  { key: 'dang_ban', label: 'Đang bán' },
  { key: 'sap_het', label: 'Sắp hết' },
  { key: 'het_hang', label: 'Hết hàng' },
  { key: 'an', label: 'Đang ẩn' }
]

/** Màu vòng tròn cho biểu đồ danh mục — theo thứ tự danh mục hiện có + màu dự phòng */
const DONUT_COLORS = ['#4caf50', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#14b8a6']

function buildQS(params: Record<string, string | number>): string {
  const usp = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v !== '' && v !== undefined && v !== null) usp.set(k, String(v))
  }
  const s = usp.toString()
  return s ? `?${s}` : ''
}

export const ProductsAdminPage: FC<ProductsAdminProps> = ({
  user,
  products,
  categories,
  summary,
  categoryStats,
  total,
  page,
  pageSize,
  totalPages,
  filters,
  importMessage
}) => {
  const rangeStart = total === 0 ? 0 : (page - 1) * pageSize + 1
  const rangeEnd = Math.min(page * pageSize, total)

  const baseFilterParams = {
    category_id: filters.categoryId,
    status: filters.status,
    price_min: filters.priceMin,
    price_max: filters.priceMax,
    q: filters.query,
    page_size: pageSize
  }

  const hasActiveFilters = !!(filters.categoryId || filters.status || filters.priceMin || filters.priceMax || filters.query)

  const chartLabels = categoryStats.map((s) => s.name)
  const chartData = categoryStats.map((s) => s.count)
  const chartColors = categoryStats.map((_, i) => DONUT_COLORS[i % DONUT_COLORS.length])
  const chartId = 'categoryDonutChart'

  return (
    <AdminLayout title="Sản phẩm" activePath="/admin/san-pham" user={user}>
      {/* ==================== Toolbar: hành động + tìm kiếm + lọc danh mục nhanh ==================== */}
      <div class="orders-toolbar products-toolbar">
        <div class="orders-toolbar-actions">
          <a href="/admin/san-pham/them" class="admin-btn admin-btn-primary">
            <i class="fas fa-plus mr-1"></i>Thêm sản phẩm
          </a>
          <label for="import-file-input" class="admin-btn admin-btn-secondary" style="cursor:pointer;">
            <i class="fas fa-file-import mr-1"></i>Nhập Excel
          </label>
          <form id="import-form" method="post" action="/admin/san-pham/nhap-file" enctype="multipart/form-data" style="display:none;">
            <input
              id="import-file-input"
              type="file"
              name="file"
              accept=".csv"
              onchange="document.getElementById('import-form').submit()"
            />
          </form>
          <a href={`/admin/san-pham/xuat-file${buildQS(baseFilterParams)}`} class="admin-btn admin-btn-secondary">
            <i class="fas fa-file-excel mr-1"></i>Xuất Excel
          </a>
        </div>
        <form method="get" action="/admin/san-pham" class="products-toolbar-search">
          <select name="category_id" class="admin-filter-select" onchange="this.form.submit()">
            <option value="" selected={!filters.categoryId}>Tất cả danh mục</option>
            {categories.map((c) => (
              <option value={c.id} selected={filters.categoryId === String(c.id)}>{c.name}</option>
            ))}
          </select>
          <div class="admin-filter-search">
            <i class="fas fa-search"></i>
            <input type="text" name="q" placeholder="Tìm kiếm tên, mã SP..." value={filters.query} />
          </div>
          <input type="hidden" name="status" value={filters.status} />
          <input type="hidden" name="price_min" value={filters.priceMin} />
          <input type="hidden" name="price_max" value={filters.priceMax} />
          <input type="hidden" name="page_size" value={pageSize} />
          <button type="submit" class="admin-btn admin-btn-secondary"><i class="fas fa-search"></i></button>
        </form>
      </div>

      {importMessage ? (
        <div class="admin-form-error" style="background:#e8f5e9;color:#2f7d32;">
          <i class="fas fa-circle-check mr-1"></i>{importMessage}
        </div>
      ) : null}

      {/* ==================== 5 KPI cards ==================== */}
      <div class="admin-kpi-grid products-kpi-grid">
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Tổng sản phẩm</span>
            <span class="admin-kpi-icon icon-green"><i class="fas fa-box-open"></i></span>
          </div>
          <div class="admin-kpi-value">{summary.total.toLocaleString('vi-VN')}</div>
          <div class="admin-kpi-trend-note">Toàn bộ danh mục HLA FreshFarm</div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Đang bán</span>
            <span class="admin-kpi-icon icon-green"><i class="fas fa-circle-check"></i></span>
          </div>
          <div class="admin-kpi-value">{summary.dangBan.toLocaleString('vi-VN')}</div>
          <div class="admin-kpi-trend-note">Còn đủ hàng, đang hiển thị</div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Hết hàng</span>
            <span class="admin-kpi-icon icon-red"><i class="fas fa-triangle-exclamation"></i></span>
          </div>
          <div class="admin-kpi-value">{summary.hetHang.toLocaleString('vi-VN')}</div>
          <div class="admin-kpi-trend-note">Cần nhập hàng ngay</div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Sắp hết hàng</span>
            <span class="admin-kpi-icon icon-orange"><i class="fas fa-box"></i></span>
          </div>
          <div class="admin-kpi-value">{summary.sapHet.toLocaleString('vi-VN')}</div>
          <div class="admin-kpi-trend-note">Dưới mức tồn kho tối thiểu</div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Giá trị tồn kho</span>
            <span class="admin-kpi-icon icon-purple"><i class="fas fa-wallet"></i></span>
          </div>
          <div class="admin-kpi-value">{formatPrice(summary.inventoryValue)}</div>
          <div class="admin-kpi-trend-note">Tính theo giá bán hiện tại</div>
        </div>
      </div>

      {/* ==================== Nội dung chính: bảng sản phẩm + sidebar phải ==================== */}
      <div class="orders-main-grid">
        {/* ------ Bảng sản phẩm ------ */}
        <div class="admin-panel" style="margin-bottom:0;">
          {products.length === 0 ? (
            <div class="empty-state">
              <i class="fas fa-box-open"></i>
              {hasActiveFilters ? 'Không tìm thấy sản phẩm phù hợp' : 'Chưa có sản phẩm nào'}
            </div>
          ) : (
            <div style="overflow-x:auto;">
              <table class="admin-table orders-table">
                <thead>
                  <tr>
                    <th style="width:2rem;"><input type="checkbox" /></th>
                    <th>Sản phẩm</th>
                    <th>Danh mục</th>
                    <th>Giá bán</th>
                    <th>Tồn kho</th>
                    <th>Đã bán</th>
                    <th>Trạng thái</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => {
                    const stockCls = p.status === 'het_hang' ? 'qty-danger' : p.status === 'sap_het' ? 'qty-warn' : ''
                    return (
                      <tr>
                        <td><input type="checkbox" /></td>
                        <td>
                          <div class="prod-cell">
                            {p.image ? <img src={p.image} class="prod-thumb" alt={p.name} /> : null}
                            <div>
                              <div class="prod-name">{p.name}</div>
                              <div style="font-size:0.76rem;color:#6b7280;">{p.sku}</div>
                            </div>
                          </div>
                        </td>
                        <td>{p.category_name}</td>
                        <td>
                          <div style="text-decoration:line-through;color:#9ca3af;font-size:0.76rem;">{formatPrice(p.price_original)}</div>
                          <div style="font-weight:700;color:#66a530;">{formatPrice(p.price_sale)}</div>
                        </td>
                        <td><span class={stockCls}>{p.stock_quantity} {p.unit ? p.unit.split('/')[0].trim() : ''}</span></td>
                        <td>{p.sold_quantity}</td>
                        <td><span class={`status-pill product-status-${p.status}`}>{PRODUCT_STATUS_LABELS[p.status]}</span></td>
                        <td>
                          <div class="order-actions">
                            <a href={`/admin/san-pham/${p.id}/sua`} class="order-action-btn" title="Sửa"><i class="fas fa-pen"></i></a>
                            <form method="post" action={`/admin/san-pham/${p.id}/an-hien`} style="display:inline;">
                              <button type="submit" class="order-action-btn" title={p.is_active ? 'Đang hiện — bấm để ẩn' : 'Đang ẩn — bấm để hiện'} style="border:none;">
                                <i class={`fas ${p.is_active ? 'fa-eye' : 'fa-eye-slash'}`}></i>
                              </button>
                            </form>
                            <form method="post" action={`/admin/san-pham/${p.id}/xoa`} style="display:inline;" onsubmit="return confirm('Xóa sản phẩm này? Hành động không thể hoàn tác.')">
                              <button type="submit" class="order-action-btn" title="Xóa" style="border:none;">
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
            </div>
          )}

          {total > 0 ? (
            <div class="orders-pagination">
              <span class="orders-pagination-info">
                Hiển thị {rangeStart}-{rangeEnd} của {total.toLocaleString('vi-VN')} sản phẩm
              </span>
              <div class="orders-pagination-pages">
                <a
                  href={`/admin/san-pham${buildQS({ ...baseFilterParams, page: Math.max(1, page - 1) })}`}
                  class={`page-btn ${page <= 1 ? 'disabled' : ''}`}
                >
                  <i class="fas fa-chevron-left"></i>
                </a>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                  .map((p, idx, arr) => (
                    <>
                      {idx > 0 && p - arr[idx - 1] > 1 ? <span class="page-ellipsis">...</span> : null}
                      <a href={`/admin/san-pham${buildQS({ ...baseFilterParams, page: p })}`} class={`page-btn ${p === page ? 'active' : ''}`}>
                        {p}
                      </a>
                    </>
                  ))}
                <a
                  href={`/admin/san-pham${buildQS({ ...baseFilterParams, page: Math.min(totalPages, page + 1) })}`}
                  class={`page-btn ${page >= totalPages ? 'disabled' : ''}`}
                >
                  <i class="fas fa-chevron-right"></i>
                </a>
              </div>
              <form method="get" action="/admin/san-pham" class="orders-pagesize-form">
                <input type="hidden" name="category_id" value={filters.categoryId} />
                <input type="hidden" name="status" value={filters.status} />
                <input type="hidden" name="price_min" value={filters.priceMin} />
                <input type="hidden" name="price_max" value={filters.priceMax} />
                <input type="hidden" name="q" value={filters.query} />
                <select name="page_size" class="admin-filter-select" onchange="this.form.submit()">
                  {[10, 20, 50].map((n) => (
                    <option value={n} selected={pageSize === n}>{n}/trang</option>
                  ))}
                </select>
              </form>
            </div>
          ) : null}
        </div>

        {/* ------ Sidebar phải ------ */}
        <div class="orders-sidebar">
          <div class="admin-side-card">
            <div class="admin-side-card-title-row">
              <span class="admin-side-card-title"><i class="fas fa-filter mr-2" style="color:#66a530;"></i>Bộ lọc</span>
              {hasActiveFilters ? <a href="/admin/san-pham" class="admin-filter-clear">Xóa lọc</a> : null}
            </div>
            <form method="get" action="/admin/san-pham">
              <div class="admin-form-group">
                <label>Danh mục</label>
                <select name="category_id">
                  <option value="" selected={!filters.categoryId}>Tất cả danh mục</option>
                  {categories.map((c) => (
                    <option value={c.id} selected={filters.categoryId === String(c.id)}>{c.name}</option>
                  ))}
                </select>
              </div>
              <div class="admin-form-group">
                <label>Trạng thái</label>
                <select name="status">
                  <option value="" selected={!filters.status}>Tất cả trạng thái</option>
                  {STATUS_OPTIONS.map((s) => (
                    <option value={s.key} selected={filters.status === s.key}>{s.label}</option>
                  ))}
                </select>
              </div>
              <div class="admin-form-group">
                <label>Khoảng giá</label>
                <div class="price-range-row">
                  <input type="number" name="price_min" min="0" placeholder="Từ giá" value={filters.priceMin} />
                  <span>—</span>
                  <input type="number" name="price_max" min="0" placeholder="Đến giá" value={filters.priceMax} />
                </div>
              </div>
              <div class="admin-form-group">
                <label>Tìm kiếm</label>
                <input type="text" name="q" placeholder="Tên sản phẩm, mã SP..." value={filters.query} />
              </div>
              <input type="hidden" name="page_size" value={pageSize} />
              <button type="submit" class="admin-btn admin-btn-primary" style="width:100%;justify-content:center;">
                <i class="fas fa-filter mr-1"></i>Lọc sản phẩm
              </button>
            </form>
          </div>

          <div class="admin-side-card">
            <div class="admin-side-card-title"><i class="fas fa-chart-pie mr-2" style="color:#66a530;"></i>Thống kê danh mục</div>
            {categoryStats.length === 0 || categoryStats.every((s) => s.count === 0) ? (
              <div class="empty-state" style="padding:1.5rem 0.5rem;">
                <i class="fas fa-chart-pie"></i>
                Chưa có dữ liệu sản phẩm
              </div>
            ) : (
              <>
                <div class="category-donut-wrap">
                  <canvas id={chartId}></canvas>
                </div>
                <div class="category-legend">
                  {categoryStats.map((s, i) => (
                    <div class="category-legend-row">
                      <span class="category-legend-dot" style={`background:${DONUT_COLORS[i % DONUT_COLORS.length]};`}></span>
                      <span class="category-legend-name">{s.name}</span>
                      <span class="category-legend-pct">{s.percent}%</span>
                    </div>
                  ))}
                </div>
              </>
            )}
            <a href="/admin/san-pham" class="admin-panel-link" style="display:block;margin-top:0.75rem;">
              Xem chi tiết <i class="fas fa-arrow-right ml-1"></i>
            </a>
          </div>
        </div>
      </div>

      <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.min.js"></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function () {
              var ctx = document.getElementById(${JSON.stringify(chartId)});
              if (!ctx || typeof Chart === 'undefined') return;
              new Chart(ctx, {
                type: 'doughnut',
                data: {
                  labels: ${JSON.stringify(chartLabels)},
                  datasets: [{
                    data: ${JSON.stringify(chartData)},
                    backgroundColor: ${JSON.stringify(chartColors)},
                    borderWidth: 0
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  cutout: '68%',
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      callbacks: {
                        label: function (item) { return item.label + ': ' + item.parsed + ' sản phẩm'; }
                      }
                    }
                  }
                }
              });
            })();
          `
        }}
      ></script>
    </AdminLayout>
  )
}
