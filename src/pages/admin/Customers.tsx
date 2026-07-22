import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice } from '../../lib/db-products'
import {
  CUSTOMER_SEGMENT_LABELS,
  type Customer,
  type CustomerSegment,
  type CustomerStats,
  type CustomerPeriodSummary
} from '../../lib/db-customers'

interface CustomersPageProps {
  user: AdminUser
  customers: Customer[] // đã áp dụng lọc/sắp xếp/phân trang — chỉ chứa danh sách của TRANG hiện tại
  total: number // tổng số khách hàng khớp bộ lọc hiện tại (trước phân trang)
  page: number
  pageSize: number
  totalPages: number
  stats: CustomerStats
  summaryThisMonth: CustomerPeriodSummary
  summaryLastMonth: CustomerPeriodSummary
  query: string
  tab: string
  sort: string
}

const SEGMENT_PILL_CLASS: Record<CustomerSegment, string> = {
  vip: 'seg-vip',
  thuong_xuyen: 'seg-loyal',
  tiem_nang: 'seg-potential',
  moi: 'seg-new',
  khong_hoat_dong: 'seg-inactive'
}

// 4 tab theo đúng ảnh tham chiếu — "tab" là tham số lọc riêng (khác "segment" gốc trong DB):
// rỗng = Tất cả; 'moi' = khách Mới; 'thuong_xuyen' = Thân thiết (gộp cả VIP vì VIP cũng là khách rất thân thiết);
// 'tiem_nang' = Tiềm năng (đã quan tâm/đặt hàng nhưng đơn bị huỷ, chưa mua thành công lần nào)
const TAB_ITEMS: Array<{ key: string; label: string }> = [
  { key: '', label: 'Tất cả' },
  { key: 'moi', label: 'Khách hàng mới' },
  { key: 'thuong_xuyen', label: 'Khách hàng thân thiết' },
  { key: 'tiem_nang', label: 'Khách hàng tiềm năng' }
]

function matchesTab(segment: CustomerSegment, tab: string): boolean {
  if (!tab) return true
  if (tab === 'thuong_xuyen') return segment === 'thuong_xuyen' || segment === 'vip'
  return segment === tab
}

function pct(current: number, previous: number): { text: string; direction: 'up' | 'down' | 'flat' } {
  if (previous <= 0) {
    if (current <= 0) return { text: '0%', direction: 'flat' }
    return { text: 'Mới', direction: 'up' }
  }
  const p = ((current - previous) / previous) * 100
  const direction = p > 0.05 ? 'up' : p < -0.05 ? 'down' : 'flat'
  return { text: `${p > 0 ? '+' : ''}${p.toFixed(1)}%`, direction }
}

function trendIcon(direction: 'up' | 'down' | 'flat'): string {
  return direction === 'up' ? 'fa-arrow-up' : direction === 'down' ? 'fa-arrow-down' : 'fa-minus'
}

function buildQS(params: Record<string, string | number>): string {
  const usp = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v !== '' && v !== undefined && v !== null) usp.set(k, String(v))
  }
  const s = usp.toString()
  return s ? `?${s}` : ''
}

export const CustomersPage: FC<CustomersPageProps> = ({
  user,
  customers,
  total,
  page,
  pageSize,
  totalPages,
  stats,
  summaryThisMonth,
  summaryLastMonth,
  query,
  tab,
  sort
}) => {
  const exportHref = `/admin/khach-hang/xuat-file${buildQS({ q: query, tab, sort })}`
  const rangeStart = total === 0 ? 0 : (page - 1) * pageSize + 1
  const rangeEnd = Math.min(page * pageSize, total)

  const baseFilterParams = { q: query, tab, sort, page_size: pageSize }
  const hasActiveFilters = !!(query || tab || (sort && sort !== 'recent'))

  const newTrend = pct(summaryThisMonth.newCustomers, summaryLastMonth.newCustomers)
  const spentTrend = pct(summaryThisMonth.spent, summaryLastMonth.spent)
  const avgOrderThisMonth = summaryThisMonth.orders > 0 ? summaryThisMonth.spent / summaryThisMonth.orders : 0
  const avgOrderLastMonth = summaryLastMonth.orders > 0 ? summaryLastMonth.spent / summaryLastMonth.orders : 0
  const avgOrderTrend = pct(avgOrderThisMonth, avgOrderLastMonth)
  // Tổng khách hàng & Thân thiết là số liệu TÍCH LŨY (toàn thời gian) — so % theo số khách mới trong tháng
  // để phản ánh tốc độ tăng trưởng, cùng cách làm với module Đơn hàng/Kho hàng.
  const totalTrend = newTrend
  const loyalShare = stats.totalCustomers > 0 ? (stats.loyalCount / stats.totalCustomers) * 100 : 0

  return (
    <AdminLayout title="Khách hàng" activePath="/admin/khach-hang" user={user}>
      {/* ==================== Tabs phân loại + toolbar hành động ==================== */}
      <div class="orders-toolbar">
        <div class="order-tabs">
          {TAB_ITEMS.map((t) => (
            <a
              href={`/admin/khach-hang${buildQS({ q: query, sort, tab: t.key, page: 1 })}`}
              class={`order-tab ${tab === t.key ? 'active' : ''}`}
            >
              {t.label}
            </a>
          ))}
        </div>
        <div class="orders-toolbar-actions">
          <a href="/admin/don-hang/tao-moi" class="admin-btn admin-btn-primary" title="Khách hàng được tạo tự động khi có đơn hàng mới — tạo đơn thủ công để thêm khách hàng">
            <i class="fas fa-plus mr-1"></i>Thêm khách hàng
          </a>
          <a href={exportHref} class="admin-btn admin-btn-secondary">
            <i class="fas fa-file-csv mr-1"></i>Xuất CSV
          </a>
        </div>
      </div>

      {/* ==================== 5 KPI cards ==================== */}
      <div class="admin-kpi-grid customers-kpi-grid">
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Tổng khách hàng</span>
            <span class="admin-kpi-icon icon-green"><i class="fas fa-users"></i></span>
          </div>
          <div class="admin-kpi-value">{stats.totalCustomers.toLocaleString('vi-VN')}</div>
          <div class={`admin-kpi-trend ${totalTrend.direction}`}>
            <i class={`fas ${trendIcon(totalTrend.direction)}`}></i>
            {totalTrend.text} <span class="admin-kpi-trend-note">khách mới trong tháng</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Khách hàng mới</span>
            <span class="admin-kpi-icon icon-blue"><i class="fas fa-user-plus"></i></span>
          </div>
          <div class="admin-kpi-value">{summaryThisMonth.newCustomers.toLocaleString('vi-VN')}</div>
          <div class={`admin-kpi-trend ${newTrend.direction}`}>
            <i class={`fas ${trendIcon(newTrend.direction)}`}></i>
            {newTrend.text} <span class="admin-kpi-trend-note">so với tháng trước</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Khách hàng thân thiết</span>
            <span class="admin-kpi-icon icon-purple"><i class="fas fa-crown"></i></span>
          </div>
          <div class="admin-kpi-value">{stats.loyalCount + stats.vipCount}</div>
          <div class="admin-kpi-trend flat">
            <i class="fas fa-chart-pie"></i>
            {loyalShare.toFixed(1)}% <span class="admin-kpi-trend-note">trong tổng số khách</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Tổng chi tiêu</span>
            <span class="admin-kpi-icon icon-green"><i class="fas fa-wallet"></i></span>
          </div>
          <div class="admin-kpi-value" style="font-size:1.15rem;">{formatPrice(stats.totalSpent)}</div>
          <div class={`admin-kpi-trend ${spentTrend.direction}`}>
            <i class={`fas ${trendIcon(spentTrend.direction)}`}></i>
            {spentTrend.text} <span class="admin-kpi-trend-note">so với tháng trước</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Giá trị đơn TB</span>
            <span class="admin-kpi-icon icon-orange"><i class="fas fa-chart-simple"></i></span>
          </div>
          <div class="admin-kpi-value" style="font-size:1.15rem;">{formatPrice(Math.round(stats.avgOrderValue))}</div>
          <div class={`admin-kpi-trend ${avgOrderTrend.direction}`}>
            <i class={`fas ${trendIcon(avgOrderTrend.direction)}`}></i>
            {avgOrderTrend.text} <span class="admin-kpi-trend-note">so với tháng trước</span>
          </div>
        </div>
      </div>

      <div class="admin-panel">
        <div class="admin-panel-header">
          <span><i class="fas fa-users mr-2" style="color:#4caf50;"></i>Danh sách khách hàng ({total.toLocaleString('vi-VN')})</span>
        </div>

        {/* ==================== Filter bar ==================== */}
        <form method="get" action="/admin/khach-hang" class="admin-filter-bar">
          <div class="admin-filter-search">
            <i class="fas fa-search"></i>
            <input type="text" name="q" placeholder="Tìm theo tên, SĐT, email..." value={query} />
          </div>
          <select name="sort" class="admin-filter-select">
            <option value="recent" selected={sort === 'recent' || !sort}>Mua gần đây nhất</option>
            <option value="spent" selected={sort === 'spent'}>Chi tiêu cao nhất</option>
            <option value="orders" selected={sort === 'orders'}>Nhiều đơn nhất</option>
            <option value="name" selected={sort === 'name'}>Tên A-Z</option>
          </select>
          <input type="hidden" name="tab" value={tab} />
          <input type="hidden" name="page_size" value={pageSize} />
          <button type="submit" class="admin-btn admin-btn-secondary admin-btn-sm">
            <i class="fas fa-filter mr-1"></i>Bộ lọc
          </button>
          {hasActiveFilters ? (
            <a href="/admin/khach-hang" class="admin-filter-clear">Xóa lọc</a>
          ) : null}
        </form>

        {customers.length === 0 ? (
          <div class="empty-state">
            <i class="fas fa-user-slash"></i>
            {hasActiveFilters ? 'Không tìm thấy khách hàng phù hợp' : 'Chưa có khách hàng nào'}
          </div>
        ) : (
          <div style="overflow-x:auto;">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Khách hàng</th>
                  <th>SĐT/Email</th>
                  <th>Tổng đơn</th>
                  <th>Tổng chi tiêu</th>
                  <th>Lần mua gần nhất</th>
                  <th>Nhóm khách hàng</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr>
                    <td>
                      <div class="customer-cell">
                        <span class="customer-cell-avatar">{c.customer_name.trim().charAt(0).toUpperCase()}</span>
                        <div>
                          <div class="customer-cell-name">{c.customer_name}</div>
                          <div class="customer-cell-sub">{c.address}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style="font-size:0.82rem;"><i class="fas fa-phone mr-1" style="color:#9ca3af;"></i>{c.phone}</div>
                      {c.email ? (
                        <div style="font-size:0.78rem;color:#6b7280;"><i class="fas fa-envelope mr-1"></i>{c.email}</div>
                      ) : null}
                    </td>
                    <td>
                      {c.total_orders}
                      {c.cancelled_orders > 0 ? <div style="font-size:0.72rem;color:#9ca3af;">({c.cancelled_orders} đã hủy)</div> : null}
                    </td>
                    <td><strong style="color:#2f7d32;">{formatPrice(c.total_spent)}</strong></td>
                    <td style="font-size:0.8rem;color:#6b7280;white-space:nowrap;">{c.last_order_at}</td>
                    <td><span class={`segment-pill ${SEGMENT_PILL_CLASS[c.segment]}`}>{CUSTOMER_SEGMENT_LABELS[c.segment]}</span></td>
                    <td>
                      <div class="order-actions">
                        <a href={`/admin/khach-hang/${encodeURIComponent(c.phone)}`} class="order-action-btn" title="Xem chi tiết"><i class="fas fa-eye"></i></a>
                        <a href={`/admin/khach-hang/${encodeURIComponent(c.phone)}/xuat-file`} class="order-action-btn" title="Xuất CSV"><i class="fas fa-file-csv"></i></a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {total > 0 ? (
          <div class="orders-pagination">
            <span class="orders-pagination-info">
              Hiển thị {rangeStart}-{rangeEnd} của {total.toLocaleString('vi-VN')} khách hàng
            </span>
            <div class="orders-pagination-pages">
              <a
                href={`/admin/khach-hang${buildQS({ ...baseFilterParams, page: Math.max(1, page - 1) })}`}
                class={`page-btn ${page <= 1 ? 'disabled' : ''}`}
              >
                <i class="fas fa-chevron-left"></i>
              </a>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                .map((p, idx, arr) => (
                  <>
                    {idx > 0 && p - arr[idx - 1] > 1 ? <span class="page-ellipsis">...</span> : null}
                    <a href={`/admin/khach-hang${buildQS({ ...baseFilterParams, page: p })}`} class={`page-btn ${p === page ? 'active' : ''}`}>
                      {p}
                    </a>
                  </>
                ))}
              <a
                href={`/admin/khach-hang${buildQS({ ...baseFilterParams, page: Math.min(totalPages, page + 1) })}`}
                class={`page-btn ${page >= totalPages ? 'disabled' : ''}`}
              >
                <i class="fas fa-chevron-right"></i>
              </a>
            </div>
            <form method="get" action="/admin/khach-hang" class="orders-pagesize-form">
              <input type="hidden" name="q" value={query} />
              <input type="hidden" name="tab" value={tab} />
              <input type="hidden" name="sort" value={sort} />
              <select name="page_size" class="admin-filter-select" onchange="this.form.submit()">
                {[10, 20, 50].map((n) => (
                  <option value={n} selected={pageSize === n}>{n}/trang</option>
                ))}
              </select>
            </form>
          </div>
        ) : null}
      </div>
    </AdminLayout>
  )
}

export { matchesTab, TAB_ITEMS }
