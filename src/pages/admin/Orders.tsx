import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice } from '../../lib/db-products'
import {
  ORDER_STATUSES,
  ORDER_STATUS_LABELS,
  type OrderRow,
  type OrderPeriodSummary,
  type RevenueOverview
} from '../../lib/db-orders'

interface OrdersPageProps {
  user: AdminUser
  orders: OrderRow[]
  total: number
  page: number
  pageSize: number
  totalPages: number
  paymentLabels?: Record<string, string>
  paymentMethodOptions: { code: string; name: string }[]
  summaryAllTime: OrderPeriodSummary
  summaryToday: OrderPeriodSummary
  summaryYesterday: OrderPeriodSummary
  summaryThisMonth: OrderPeriodSummary
  summaryLastMonth: OrderPeriodSummary
  revenue: RevenueOverview
  filters: {
    status: string
    paymentMethod: string
    customerQuery: string
    fromDate: string
    toDate: string
  }
}

const FALLBACK_PAYMENT_LABELS: Record<string, string> = {
  cod: 'COD',
  bank_transfer: 'Chuyển khoản'
}

const TAB_ITEMS: Array<{ key: string; label: string }> = [
  { key: '', label: 'Tất cả' },
  { key: 'moi', label: 'Mới' },
  { key: 'dang_xu_ly', label: 'Đang xử lý' },
  { key: 'dang_giao', label: 'Đang giao' },
  { key: 'da_giao', label: 'Đã giao' },
  { key: 'huy', label: 'Đã hủy' }
]

function pct(today: number, yesterday: number): { text: string; direction: 'up' | 'down' | 'flat' } {
  if (yesterday <= 0) {
    if (today <= 0) return { text: '0%', direction: 'flat' }
    return { text: 'Mới', direction: 'up' }
  }
  const p = ((today - yesterday) / yesterday) * 100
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

export const OrdersPage: FC<OrdersPageProps> = ({
  user,
  orders,
  total,
  page,
  pageSize,
  totalPages,
  paymentLabels = {},
  paymentMethodOptions,
  summaryAllTime,
  summaryToday,
  summaryYesterday,
  summaryThisMonth,
  summaryLastMonth,
  revenue,
  filters
}) => {
  const cnt = (s: OrderPeriodSummary, status: string) => (status ? s.byStatus[status] || 0 : s.total)

  const tongTrend = pct(cnt(summaryThisMonth, ''), cnt(summaryLastMonth, ''))
  const moiTrend = pct(cnt(summaryToday, 'moi'), cnt(summaryYesterday, 'moi'))
  const xuLyTrend = pct(cnt(summaryToday, 'dang_xu_ly'), cnt(summaryYesterday, 'dang_xu_ly'))
  const dangGiaoTrend = pct(cnt(summaryToday, 'dang_giao'), cnt(summaryYesterday, 'dang_giao'))
  const daGiaoTrend = pct(cnt(summaryThisMonth, 'da_giao'), cnt(summaryLastMonth, 'da_giao'))
  const huyTrend = pct(cnt(summaryThisMonth, 'huy'), cnt(summaryLastMonth, 'huy'))

  const rangeStart = total === 0 ? 0 : (page - 1) * pageSize + 1
  const rangeEnd = Math.min(page * pageSize, total)

  const baseFilterParams = {
    status: filters.status,
    payment_method: filters.paymentMethod,
    q: filters.customerQuery,
    from: filters.fromDate,
    to: filters.toDate,
    page_size: pageSize
  }

  const hasActiveFilters = !!(filters.paymentMethod || filters.customerQuery || filters.fromDate || filters.toDate)

  return (
    <AdminLayout title="Đơn hàng" activePath="/admin/don-hang" user={user} notifCount={summaryAllTime.byStatus['moi'] || 0}>
      {/* ==================== Tabs trạng thái + hành động ==================== */}
      <div class="orders-toolbar">
        <div class="order-tabs">
          {TAB_ITEMS.map((tab) => (
            <a
              href={`/admin/don-hang${buildQS({ ...baseFilterParams, status: tab.key, page: 1 })}`}
              class={`order-tab ${filters.status === tab.key ? 'active' : ''}`}
            >
              {tab.label}
              {tab.key ? <span class="order-tab-count">{summaryAllTime.byStatus[tab.key] || 0}</span> : null}
            </a>
          ))}
        </div>
        <div class="orders-toolbar-actions">
          <a href="/admin/don-hang/tao-moi" class="admin-btn admin-btn-primary">
            <i class="fas fa-plus mr-1"></i>Tạo đơn hàng
          </a>
          <a href={`/admin/don-hang/xuat-file${buildQS(baseFilterParams)}`} class="admin-btn admin-btn-secondary">
            <i class="fas fa-file-excel mr-1"></i>Xuất Excel
          </a>
        </div>
      </div>

      {/* ==================== 6 KPI cards ==================== */}
      <div class="admin-kpi-grid orders-kpi-grid">
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Tổng đơn hàng</span>
            <span class="admin-kpi-icon icon-green"><i class="fas fa-bag-shopping"></i></span>
          </div>
          <div class="admin-kpi-value">{summaryAllTime.total.toLocaleString('vi-VN')}</div>
          <div class={`admin-kpi-trend ${tongTrend.direction}`}>
            <i class={`fas ${trendIcon(tongTrend.direction)}`}></i>
            {tongTrend.text} <span class="admin-kpi-trend-note">so với tháng trước</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Mới</span>
            <span class="admin-kpi-icon icon-blue"><i class="fas fa-file-lines"></i></span>
          </div>
          <div class="admin-kpi-value">{(summaryAllTime.byStatus['moi'] || 0).toLocaleString('vi-VN')}</div>
          <div class={`admin-kpi-trend ${moiTrend.direction}`}>
            <i class={`fas ${trendIcon(moiTrend.direction)}`}></i>
            {moiTrend.text} <span class="admin-kpi-trend-note">so với hôm qua</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Đang xử lý</span>
            <span class="admin-kpi-icon icon-orange"><i class="fas fa-clock"></i></span>
          </div>
          <div class="admin-kpi-value">{(summaryAllTime.byStatus['dang_xu_ly'] || 0).toLocaleString('vi-VN')}</div>
          <div class={`admin-kpi-trend ${xuLyTrend.direction}`}>
            <i class={`fas ${trendIcon(xuLyTrend.direction)}`}></i>
            {xuLyTrend.text} <span class="admin-kpi-trend-note">so với hôm qua</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Đang giao</span>
            <span class="admin-kpi-icon icon-purple"><i class="fas fa-truck-fast"></i></span>
          </div>
          <div class="admin-kpi-value">{(summaryAllTime.byStatus['dang_giao'] || 0).toLocaleString('vi-VN')}</div>
          <div class={`admin-kpi-trend ${dangGiaoTrend.direction}`}>
            <i class={`fas ${trendIcon(dangGiaoTrend.direction)}`}></i>
            {dangGiaoTrend.text} <span class="admin-kpi-trend-note">so với hôm qua</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Đã giao</span>
            <span class="admin-kpi-icon icon-green"><i class="fas fa-circle-check"></i></span>
          </div>
          <div class="admin-kpi-value">{(summaryAllTime.byStatus['da_giao'] || 0).toLocaleString('vi-VN')}</div>
          <div class={`admin-kpi-trend ${daGiaoTrend.direction}`}>
            <i class={`fas ${trendIcon(daGiaoTrend.direction)}`}></i>
            {daGiaoTrend.text} <span class="admin-kpi-trend-note">so với tháng trước</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Đã hủy</span>
            <span class="admin-kpi-icon icon-red"><i class="fas fa-circle-xmark"></i></span>
          </div>
          <div class="admin-kpi-value">{(summaryAllTime.byStatus['huy'] || 0).toLocaleString('vi-VN')}</div>
          <div class={`admin-kpi-trend ${huyTrend.direction}`}>
            <i class={`fas ${trendIcon(huyTrend.direction)}`}></i>
            {huyTrend.text} <span class="admin-kpi-trend-note">so với tháng trước</span>
          </div>
        </div>
      </div>

      {/* ==================== Nội dung chính: bảng đơn hàng + sidebar phải ==================== */}
      <div class="orders-main-grid">
        {/* ------ Bảng đơn hàng ------ */}
        <div class="admin-panel" style="margin-bottom:0;">
          {orders.length === 0 ? (
            <div class="empty-state">
              <i class="fas fa-inbox"></i>
              {hasActiveFilters || filters.status ? 'Không tìm thấy đơn hàng phù hợp' : 'Chưa có đơn hàng nào'}
            </div>
          ) : (
            <div style="overflow-x:auto;">
              <table class="admin-table orders-table">
                <thead>
                  <tr>
                    <th style="width:2rem;"><input type="checkbox" /></th>
                    <th>Mã đơn hàng</th>
                    <th>Khách hàng</th>
                    <th>Ngày đặt</th>
                    <th>Tổng tiền</th>
                    <th>Thanh toán</th>
                    <th>Trạng thái</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => {
                    const isPaid = order.payment_method !== 'cod'
                    const [datePart, timePart] = (order.created_at || '').split(' ')
                    const dateVN = datePart ? datePart.split('-').reverse().join('/') : ''
                    return (
                      <tr>
                        <td><input type="checkbox" /></td>
                        <td><strong>#{order.order_code.replace(/^HLA-?/i, 'HL')}</strong></td>
                        <td>
                          <div style="font-weight:600;">{order.customer_name}</div>
                          <div style="font-size:0.78rem;color:#6b7280;">{order.phone}</div>
                        </td>
                        <td style="white-space:nowrap;">
                          <div>{dateVN}</div>
                          <div style="font-size:0.78rem;color:#6b7280;">{timePart ? timePart.slice(0, 5) : ''}</div>
                        </td>
                        <td><strong style="color:#66a530;">{formatPrice(order.total_amount)}</strong></td>
                        <td>
                          <span class={`pm-badge ${isPaid ? 'pm-badge-paid' : ''}`}>
                            {isPaid ? 'Đã thanh toán' : (paymentLabels[order.payment_method] || FALLBACK_PAYMENT_LABELS[order.payment_method] || 'COD')}
                          </span>
                        </td>
                        <td><span class={`status-pill status-${order.status}`}>{ORDER_STATUS_LABELS[order.status as keyof typeof ORDER_STATUS_LABELS] || order.status}</span></td>
                        <td>
                          <div class="order-actions">
                            <a href={`/admin/don-hang/${order.id}`} class="order-action-btn" title="Xem chi tiết"><i class="fas fa-eye"></i></a>
                            <a href={`/admin/don-hang/${order.id}`} class="order-action-btn" title="Cập nhật"><i class="fas fa-pen"></i></a>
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
                Hiển thị {rangeStart}-{rangeEnd} của {total.toLocaleString('vi-VN')} đơn hàng
              </span>
              <div class="orders-pagination-pages">
                <a
                  href={`/admin/don-hang${buildQS({ ...baseFilterParams, page: Math.max(1, page - 1) })}`}
                  class={`page-btn ${page <= 1 ? 'disabled' : ''}`}
                >
                  <i class="fas fa-chevron-left"></i>
                </a>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                  .map((p, idx, arr) => (
                    <>
                      {idx > 0 && p - arr[idx - 1] > 1 ? <span class="page-ellipsis">...</span> : null}
                      <a href={`/admin/don-hang${buildQS({ ...baseFilterParams, page: p })}`} class={`page-btn ${p === page ? 'active' : ''}`}>
                        {p}
                      </a>
                    </>
                  ))}
                <a
                  href={`/admin/don-hang${buildQS({ ...baseFilterParams, page: Math.min(totalPages, page + 1) })}`}
                  class={`page-btn ${page >= totalPages ? 'disabled' : ''}`}
                >
                  <i class="fas fa-chevron-right"></i>
                </a>
              </div>
              <form method="get" action="/admin/don-hang" class="orders-pagesize-form">
                <input type="hidden" name="status" value={filters.status} />
                <input type="hidden" name="payment_method" value={filters.paymentMethod} />
                <input type="hidden" name="q" value={filters.customerQuery} />
                <input type="hidden" name="from" value={filters.fromDate} />
                <input type="hidden" name="to" value={filters.toDate} />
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
              {hasActiveFilters || filters.status ? (
                <a href="/admin/don-hang" class="admin-filter-clear">Xóa lọc</a>
              ) : null}
            </div>
            <form method="get" action="/admin/don-hang">
              <div class="admin-form-group">
                <label>Từ ngày</label>
                <input type="date" name="from" value={filters.fromDate} />
              </div>
              <div class="admin-form-group">
                <label>Đến ngày</label>
                <input type="date" name="to" value={filters.toDate} />
              </div>
              <div class="admin-form-group">
                <label>Trạng thái</label>
                <select name="status">
                  <option value="" selected={!filters.status}>Tất cả trạng thái</option>
                  {ORDER_STATUSES.map((s) => (
                    <option value={s} selected={filters.status === s}>{ORDER_STATUS_LABELS[s]}</option>
                  ))}
                </select>
              </div>
              <div class="admin-form-group">
                <label>Thanh toán</label>
                <select name="payment_method">
                  <option value="" selected={!filters.paymentMethod}>Tất cả</option>
                  {paymentMethodOptions.map((m) => (
                    <option value={m.code} selected={filters.paymentMethod === m.code}>{m.name}</option>
                  ))}
                </select>
              </div>
              <div class="admin-form-group">
                <label>Khách hàng</label>
                <input type="text" name="q" placeholder="Tên khách hàng, SĐT, mã đơn..." value={filters.customerQuery} />
              </div>
              <input type="hidden" name="page_size" value={pageSize} />
              <button type="submit" class="admin-btn admin-btn-primary" style="width:100%;justify-content:center;">
                <i class="fas fa-filter mr-1"></i>Áp dụng lọc
              </button>
            </form>
          </div>

          <div class="admin-side-card">
            <div class="admin-side-card-title"><i class="fas fa-chart-pie mr-2" style="color:#66a530;"></i>Tổng quan doanh thu</div>
            <div class="revenue-overview-row">
              <span>Tổng doanh thu</span>
              <strong>{formatPrice(revenue.totalRevenue)}</strong>
            </div>
            <div class="revenue-overview-row">
              <span>Đã thanh toán</span>
              <strong style="color:#15803d;">{formatPrice(revenue.paidRevenue)}</strong>
            </div>
            <div class="revenue-overview-row">
              <span>Chưa thanh toán</span>
              <strong style="color:#b45309;">{formatPrice(revenue.unpaidRevenue)}</strong>
            </div>
            <div class="revenue-overview-row">
              <span>Giá trị đơn TB</span>
              <strong>{formatPrice(revenue.avgOrderValue)}</strong>
            </div>
          </div>

          <div class="admin-side-card support-card">
            <div class="support-card-icon"><i class="fas fa-comment-dots"></i></div>
            <div class="admin-side-card-title" style="margin-bottom:0.35rem;">Hỗ trợ</div>
            <p>Nếu bạn cần hỗ trợ, hãy liên hệ với chúng tôi.</p>
            <a href="tel:0972726829" class="admin-btn admin-btn-primary" style="width:100%;justify-content:center;">
              <i class="fas fa-headset mr-1"></i>Chat ngay
            </a>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
