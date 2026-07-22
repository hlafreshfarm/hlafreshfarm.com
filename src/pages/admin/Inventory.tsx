import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice, type Category } from '../../lib/db-products'
import {
  STOCK_LEVEL_LABELS,
  STOCK_TXN_ICONS,
  STOCK_TXN_LABELS,
  type InventoryByCategory,
  type InventoryItem,
  type InventorySummary,
  type StockTransactionRow
} from '../../lib/db-inventory'

interface InventoryPageProps {
  user: AdminUser
  items: InventoryItem[]
  categories: Category[]
  summary: InventorySummary
  byCategory: InventoryByCategory[]
  lowStockItems: InventoryItem[]
  recentTransactions: StockTransactionRow[]
  filters: {
    categoryId: string
    status: string
    query: string
  }
  message?: string | null
}

/** Màu vòng tròn donut "Tổng quan tồn kho" — theo thứ tự danh mục hiện có + màu dự phòng */
const DONUT_COLORS = ['#4caf50', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#14b8a6']

const STATUS_OPTIONS: Array<{ key: string; label: string }> = [
  { key: 'du_hang', label: 'Đủ hàng' },
  { key: 'sap_het', label: 'Sắp hết' },
  { key: 'het_hang', label: 'Hết hàng' }
]

function buildQS(params: Record<string, string | number>): string {
  const usp = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v !== '' && v !== undefined && v !== null) usp.set(k, String(v))
  }
  const s = usp.toString()
  return s ? `?${s}` : ''
}

function formatDateVN(dt: string | null | undefined): { date: string; time: string } {
  if (!dt) return { date: '', time: '' }
  const [datePart, timePart] = dt.split(' ')
  const date = datePart ? datePart.split('-').reverse().join('/') : ''
  const time = timePart ? timePart.slice(0, 5) : ''
  return { date, time }
}

export const InventoryPage: FC<InventoryPageProps> = ({
  user,
  items,
  categories,
  summary,
  byCategory,
  lowStockItems,
  recentTransactions,
  filters,
  message
}) => {
  const baseFilterParams = { category_id: filters.categoryId, status: filters.status, q: filters.query }
  const hasActiveFilters = !!(filters.categoryId || filters.status || filters.query)

  const chartLabels = byCategory.map((c) => c.name)
  const chartData = byCategory.map((c) => c.value)
  const chartColors = byCategory.map((_, i) => DONUT_COLORS[i % DONUT_COLORS.length])
  const chartId = 'inventoryDonutChart'

  return (
    <AdminLayout title="Kho hàng" activePath="/admin/kho-hang" user={user}>
      {/* ==================== Page header ==================== */}
      <div class="admin-page-header">
        <div>
          <h2 class="admin-page-header-title">Quản lý kho hàng</h2>
          <p class="admin-page-header-sub">Theo dõi tồn kho, ghi nhận nhập/xuất/kiểm kho theo thời gian thực</p>
        </div>
        <a href="/admin/kho-hang/nhap-kho/them" class="admin-btn admin-btn-primary">
          <i class="fas fa-plus mr-1"></i>Nhập kho
        </a>
      </div>

      {message ? (
        <div class="admin-form-error" style="background:#e8f5e9;color:#2f7d32;">
          <i class="fas fa-circle-check mr-1"></i>{message}
        </div>
      ) : null}

      {/* ==================== 5 KPI cards ==================== */}
      <div class="admin-kpi-grid products-kpi-grid">
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Tổng giá trị tồn kho</span>
            <span class="admin-kpi-icon icon-green"><i class="fas fa-sack-dollar"></i></span>
          </div>
          <div class="admin-kpi-value">{formatPrice(summary.totalValue)}</div>
          <div class="admin-kpi-trend-note">Tính theo giá bán hiện tại</div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Tổng số lượng tồn</span>
            <span class="admin-kpi-icon icon-blue"><i class="fas fa-cubes"></i></span>
          </div>
          <div class="admin-kpi-value">{summary.totalQuantity.toLocaleString('vi-VN')}</div>
          <div class="admin-kpi-trend-note">Tổng theo tất cả sản phẩm</div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Sản phẩm sắp hết</span>
            <span class="admin-kpi-icon icon-orange"><i class="fas fa-triangle-exclamation"></i></span>
          </div>
          <div class="admin-kpi-value">{summary.lowStockCount.toLocaleString('vi-VN')}</div>
          <div class="admin-kpi-trend-note">Dưới mức tồn kho tối thiểu</div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Sản phẩm hết hàng</span>
            <span class="admin-kpi-icon icon-red"><i class="fas fa-box-open"></i></span>
          </div>
          <div class="admin-kpi-value">{summary.outOfStockCount.toLocaleString('vi-VN')}</div>
          <div class="admin-kpi-trend-note">Cần nhập hàng ngay</div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Sản phẩm theo dõi</span>
            <span class="admin-kpi-icon icon-purple"><i class="fas fa-warehouse"></i></span>
          </div>
          <div class="admin-kpi-value">{summary.productCount.toLocaleString('vi-VN')}</div>
          <div class="admin-kpi-trend-note">Toàn bộ danh mục HLA FreshFarm</div>
        </div>
      </div>

      {/* ==================== Tabs điều hướng module Kho hàng ==================== */}
      <div class="order-tabs inventory-tabs">
        <a href="/admin/kho-hang" class="order-tab active">Tồn kho</a>
        <a href="/admin/kho-hang/nhap-kho" class="order-tab">Nhập kho</a>
        <a href="/admin/kho-hang/xuat-kho" class="order-tab">Xuất kho</a>
        <a href="/admin/kho-hang/kiem-kho" class="order-tab">Kiểm kho</a>
      </div>

      {/* ==================== Nội dung chính: bảng tồn kho + sidebar phải ==================== */}
      <div class="orders-main-grid">
        {/* ------ Bảng tồn kho ------ */}
        <div class="admin-panel" style="margin-bottom:0;">
          <div class="admin-filter-bar">
            <form method="get" action="/admin/kho-hang" class="admin-filter-bar-form">
              <select name="category_id" class="admin-filter-select" onchange="this.form.submit()">
                <option value="" selected={!filters.categoryId}>Tất cả danh mục</option>
                {categories.map((c) => (
                  <option value={c.id} selected={filters.categoryId === String(c.id)}>{c.name}</option>
                ))}
              </select>
              <select name="status" class="admin-filter-select" onchange="this.form.submit()">
                <option value="" selected={!filters.status}>Tất cả trạng thái</option>
                {STATUS_OPTIONS.map((s) => (
                  <option value={s.key} selected={filters.status === s.key}>{s.label}</option>
                ))}
              </select>
              <div class="admin-filter-search">
                <i class="fas fa-search"></i>
                <input type="text" name="q" placeholder="Tìm kiếm sản phẩm, mã SKU..." value={filters.query} />
              </div>
              <button type="submit" class="admin-btn admin-btn-secondary"><i class="fas fa-search"></i></button>
              {hasActiveFilters ? <a href="/admin/kho-hang" class="admin-filter-clear">Xóa lọc</a> : null}
            </form>
            <a href={`/admin/kho-hang/xuat-file${buildQS(baseFilterParams)}`} class="admin-btn admin-btn-secondary">
              <i class="fas fa-file-excel mr-1"></i>Xuất Excel
            </a>
          </div>

          {items.length === 0 ? (
            <div class="empty-state">
              <i class="fas fa-warehouse"></i>
              {hasActiveFilters ? 'Không tìm thấy sản phẩm phù hợp' : 'Chưa có sản phẩm nào'}
            </div>
          ) : (
            <div style="overflow-x:auto;">
              <table class="admin-table orders-table">
                <thead>
                  <tr>
                    <th>Sản phẩm</th>
                    <th>SKU</th>
                    <th>Danh mục</th>
                    <th>Tồn kho</th>
                    <th>Đơn vị</th>
                    <th>Giá bán</th>
                    <th>Giá trị tồn</th>
                    <th>Trạng thái</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((it) => {
                    const stockCls = it.status === 'het_hang' ? 'qty-danger' : it.status === 'sap_het' ? 'qty-warn' : 'qty-ok'
                    return (
                      <tr>
                        <td>
                          <div class="prod-cell">
                            {it.image ? <img src={it.image} class="prod-thumb" alt={it.name} /> : null}
                            <div class="prod-name">{it.name}</div>
                          </div>
                        </td>
                        <td style="color:#6b7280;font-size:0.8rem;">{it.sku}</td>
                        <td>{it.category_name}</td>
                        <td><span class={stockCls}>{it.stock_quantity.toLocaleString('vi-VN')}</span></td>
                        <td>{it.unit ? it.unit.split('/')[0].trim() : ''}</td>
                        <td>{formatPrice(it.price_sale)}</td>
                        <td style="font-weight:600;">{formatPrice(it.inventory_value)}</td>
                        <td><span class={`status-pill product-status-${it.status === 'du_hang' ? 'dang_ban' : it.status}`}>{STOCK_LEVEL_LABELS[it.status]}</span></td>
                        <td>
                          <div class="order-actions">
                            <a href={`/admin/kho-hang/nhap-kho/them?product_id=${it.id}`} class="order-action-btn" title="Nhập kho">
                              <i class="fas fa-arrow-down"></i>
                            </a>
                            <a href={`/admin/kho-hang/xuat-kho/them?product_id=${it.id}`} class="order-action-btn" title="Xuất kho">
                              <i class="fas fa-arrow-up"></i>
                            </a>
                            <a href={`/admin/kho-hang/kiem-kho/them?product_id=${it.id}`} class="order-action-btn" title="Kiểm kho">
                              <i class="fas fa-clipboard-check"></i>
                            </a>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div class="orders-pagination">
            <span class="orders-pagination-info">
              Hiển thị 1-{items.length} của {items.length.toLocaleString('vi-VN')} sản phẩm
            </span>
          </div>
        </div>

        {/* ------ Sidebar phải ------ */}
        <div class="orders-sidebar">
          <div class="admin-side-card">
            <div class="admin-side-card-title"><i class="fas fa-chart-pie mr-2" style="color:#66a530;"></i>Tổng quan tồn kho</div>
            {byCategory.length === 0 || byCategory.every((c) => c.value === 0) ? (
              <div class="empty-state" style="padding:1.5rem 0.5rem;">
                <i class="fas fa-chart-pie"></i>
                Chưa có dữ liệu tồn kho
              </div>
            ) : (
              <>
                <div class="category-donut-wrap">
                  <canvas id={chartId}></canvas>
                </div>
                <div class="category-legend">
                  {byCategory.map((c, i) => (
                    <div class="category-legend-row">
                      <span class="category-legend-dot" style={`background:${DONUT_COLORS[i % DONUT_COLORS.length]};`}></span>
                      <span class="category-legend-name">{c.name}</span>
                      <span class="category-legend-pct">{c.percent}%</span>
                    </div>
                  ))}
                </div>
                <div class="inventory-detail-list">
                  {byCategory.map((c) => (
                    <div class="inventory-detail-row">
                      <span>{c.name}</span>
                      <span>{formatPrice(c.value)}</span>
                    </div>
                  ))}
                  <div class="inventory-detail-row inventory-detail-total">
                    <span>Tổng cộng</span>
                    <span>{formatPrice(summary.totalValue)}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          <div class="admin-side-card">
            <div class="admin-side-card-title-row">
              <span class="admin-side-card-title"><i class="fas fa-triangle-exclamation mr-2" style="color:#f59e0b;"></i>Sản phẩm sắp hết</span>
              <a href="/admin/kho-hang?status=sap_het" class="admin-panel-link-sm">Xem tất cả</a>
            </div>
            {lowStockItems.length === 0 ? (
              <div class="empty-state" style="padding:1.25rem 0.5rem;">
                <i class="fas fa-circle-check"></i>
                Không có sản phẩm sắp hết
              </div>
            ) : (
              <div class="inventory-low-stock-list">
                {lowStockItems.map((it) => (
                  <div class="inventory-low-stock-row">
                    {it.image ? <img src={it.image} class="prod-thumb-sm" alt={it.name} /> : <span class="prod-thumb-sm-placeholder"><i class="fas fa-box"></i></span>}
                    <span class="inventory-low-stock-name">{it.name}</span>
                    <span class={it.status === 'het_hang' ? 'qty-danger' : 'qty-warn'}>{it.stock_quantity} {it.unit ? it.unit.split('/')[0].trim() : ''}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div class="admin-side-card">
            <div class="admin-side-card-title-row">
              <span class="admin-side-card-title"><i class="fas fa-clock-rotate-left mr-2" style="color:#66a530;"></i>Giao dịch kho gần đây</span>
              <a href="/admin/kho-hang/nhap-kho" class="admin-panel-link-sm">Xem tất cả</a>
            </div>
            {recentTransactions.length === 0 ? (
              <div class="empty-state" style="padding:1.25rem 0.5rem;">
                <i class="fas fa-clock-rotate-left"></i>
                Chưa có giao dịch kho nào
              </div>
            ) : (
              <div class="inventory-txn-list">
                {recentTransactions.map((t) => {
                  const { date, time } = formatDateVN(t.created_at)
                  return (
                    <div class="inventory-txn-row">
                      <span class={`inventory-txn-icon txn-${t.type}`}><i class={`fas ${STOCK_TXN_ICONS[t.type]}`}></i></span>
                      <div class="inventory-txn-info">
                        <div class="inventory-txn-title">{STOCK_TXN_LABELS[t.type]} · {t.product_name}</div>
                        <div class="inventory-txn-sub">SL: {Math.abs(t.quantity)} {t.product_unit ? t.product_unit.split('/')[0].trim() : ''}</div>
                      </div>
                      <span class="inventory-txn-time">{date} {time}</span>
                    </div>
                  )
                })}
              </div>
            )}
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
                        label: function (item) { return item.label + ': ' + item.parsed.toLocaleString('vi-VN') + 'đ'; }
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
