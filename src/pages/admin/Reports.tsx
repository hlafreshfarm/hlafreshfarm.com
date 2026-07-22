import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice } from '../../lib/db-products'
import {
  formatDateVN,
  ASSUMED_MARGIN_RATIO,
  type ReportRangeInfo,
  type ReportOverview,
  type RevenuePointRange,
  type CategoryRevenueStat,
  type PaymentMethodStat,
  type NewCustomerPoint,
  type ReportBestSeller
} from '../../lib/db-reports'

interface ReportsPageProps {
  user: AdminUser
  range: ReportRangeInfo
  prevOverview: ReportOverview
  overview: ReportOverview
  newCustomers: number
  prevNewCustomers: number
  revenueSeries: RevenuePointRange[]
  categoryStats: CategoryRevenueStat[]
  bestSellers: ReportBestSeller[]
  paymentStats: PaymentMethodStat[]
  newCustomersSeries: NewCustomerPoint[]
  estimatedProfit: number
  estimatedCost: number
  prevEstimatedProfit: number
  prevEstimatedCost: number
  cancelRate: number
  prevCancelRate: number
  repeatRate: number
  prevRepeatRate: number
}

const DONUT_COLORS = ['#4caf50', '#3b82f6', '#8b5cf6', '#f59e0b', '#ef4444', '#14b8a6']
const RANGE_TABS: Array<{ key: string; label: string }> = [
  { key: '7', label: '7 ngày' },
  { key: '30', label: '30 ngày' },
  { key: '90', label: '3 tháng' },
  { key: '365', label: '12 tháng' }
]

function pct(cur: number, prev: number): { text: string; direction: 'up' | 'down' | 'flat' } {
  if (prev <= 0) {
    if (cur <= 0) return { text: '0%', direction: 'flat' }
    return { text: 'Mới', direction: 'up' }
  }
  const p = ((cur - prev) / prev) * 100
  const direction = p > 0.05 ? 'up' : p < -0.05 ? 'down' : 'flat'
  return { text: `${p > 0 ? '+' : ''}${p.toFixed(1)}%`, direction }
}

/** So sánh trong đó GIẢM là điều tốt (chi phí, tỷ lệ hủy đơn) — mũi tên xuống hiển thị màu xanh */
function pctInverse(cur: number, prev: number): { text: string; direction: 'up' | 'down' | 'flat' } {
  const base = pct(cur, prev)
  if (base.direction === 'up') return { text: base.text, direction: 'down' }
  if (base.direction === 'down') return { text: base.text, direction: 'up' }
  return base
}

/** Đơn vị hiển thị ngắn cho bảng "Sản phẩm bán chạy" — lấy phần sau dấu "/" trong unit (ví dụ "500g/hộp" → "hộp") */
function shortUnit(unit: string | null): string {
  if (!unit) return 'sản phẩm'
  const parts = unit.split('/')
  return parts.length > 1 ? parts[1].trim() : parts[0].trim()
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

export const ReportsPage: FC<ReportsPageProps> = ({
  user,
  range,
  overview,
  prevOverview,
  newCustomers,
  prevNewCustomers,
  revenueSeries,
  categoryStats,
  bestSellers,
  paymentStats,
  newCustomersSeries,
  estimatedProfit,
  estimatedCost,
  prevEstimatedProfit,
  prevEstimatedCost,
  cancelRate,
  prevCancelRate,
  repeatRate,
  prevRepeatRate
}) => {
  const revenueTrend = pct(overview.totalRevenue, prevOverview.totalRevenue)
  const orderTrend = pct(overview.orderCount, prevOverview.orderCount)
  const customerTrend = pct(newCustomers, prevNewCustomers)
  const avgOrderTrend = pct(overview.avgOrderValue, prevOverview.avgOrderValue)
  const soldQtyTrend = pct(overview.soldQty, prevOverview.soldQty)
  const profitTrend = pct(estimatedProfit, prevEstimatedProfit)
  const costTrend = pctInverse(estimatedCost, prevEstimatedCost)
  const cancelTrend = pctInverse(cancelRate, prevCancelRate)
  const repeatTrend = pct(repeatRate, prevRepeatRate)
  const marginPercent = Math.round(ASSUMED_MARGIN_RATIO * 1000) / 10

  const revenueChartLabels = revenueSeries.map((p) => {
    const d = new Date(p.date + 'T00:00:00Z')
    return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`
  })
  const revenueChartData = revenueSeries.map((p) => p.revenue)
  const revenueChartId = 'reportRevenueChart'

  const categoryChartLabels = categoryStats.map((s) => s.name)
  const categoryChartData = categoryStats.map((s) => s.revenue)
  const categoryChartColors = categoryStats.map((_, i) => DONUT_COLORS[i % DONUT_COLORS.length])
  const categoryChartId = 'reportCategoryDonut'

  const paymentChartLabels = paymentStats.map((s) => s.name)
  const paymentChartData = paymentStats.map((s) => s.count)
  const paymentChartColors = paymentStats.map((_, i) => DONUT_COLORS[i % DONUT_COLORS.length])
  const paymentChartId = 'reportPaymentDonut'

  const customersChartLabels = newCustomersSeries.map((p) => {
    const d = new Date(p.date + 'T00:00:00Z')
    return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`
  })
  const customersChartData = newCustomersSeries.map((p) => p.count)
  const customersChartId = 'reportCustomersChart'

  const exportQS = buildQS({ range: range.rangeKey, from: range.from, to: range.to })

  return (
    <AdminLayout title="Báo cáo" activePath="/admin/bao-cao" user={user}>
      {/* ==================== Toolbar: khoảng ngày + quick filter + xuất báo cáo ==================== */}
      <div class="reports-toolbar">
        <form method="get" action="/admin/bao-cao" class="reports-date-form">
          <label class="reports-date-picker">
            <i class="fas fa-calendar-days"></i>
            <input type="date" name="from" value={range.from} onchange="this.form.submit()" />
            <span>-</span>
            <input type="date" name="to" value={range.to} onchange="this.form.submit()" />
          </label>
        </form>
        <div class="reports-range-tabs">
          {RANGE_TABS.map((tab) => (
            <a href={`/admin/bao-cao${buildQS({ range: tab.key })}`} class={`reports-range-tab ${range.rangeKey === tab.key ? 'active' : ''}`}>
              {tab.label}
            </a>
          ))}
        </div>
        <a href={`/admin/bao-cao/xuat-file${exportQS}`} class="admin-btn admin-btn-primary reports-export-btn">
          <i class="fas fa-download mr-1"></i>Xuất báo cáo
        </a>
      </div>
      <div class="reports-range-note">
        <i class="fas fa-circle-info mr-1"></i>
        Dữ liệu từ {formatDateVN(range.from)} đến {formatDateVN(range.to)} ({range.days} ngày) — so với kỳ trước liền kề cùng số ngày.
      </div>

      {/* ==================== 6 KPI cards ==================== */}
      <div class="admin-kpi-grid reports-kpi-grid">
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Doanh thu</span>
            <span class="admin-kpi-icon icon-blue"><i class="fas fa-calendar-days"></i></span>
          </div>
          <div class="admin-kpi-value">{formatPrice(overview.totalRevenue)}</div>
          <div class={`admin-kpi-trend ${revenueTrend.direction}`}>
            <i class={`fas ${trendIcon(revenueTrend.direction)}`}></i>
            {revenueTrend.text} <span class="admin-kpi-trend-note">so với kỳ trước</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Số đơn hàng</span>
            <span class="admin-kpi-icon icon-orange"><i class="fas fa-cart-shopping"></i></span>
          </div>
          <div class="admin-kpi-value">{overview.orderCount.toLocaleString('vi-VN')}</div>
          <div class={`admin-kpi-trend ${orderTrend.direction}`}>
            <i class={`fas ${trendIcon(orderTrend.direction)}`}></i>
            {orderTrend.text} <span class="admin-kpi-trend-note">so với kỳ trước</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Khách hàng mới</span>
            <span class="admin-kpi-icon icon-purple"><i class="fas fa-user-plus"></i></span>
          </div>
          <div class="admin-kpi-value">{newCustomers.toLocaleString('vi-VN')}</div>
          <div class={`admin-kpi-trend ${customerTrend.direction}`}>
            <i class={`fas ${trendIcon(customerTrend.direction)}`}></i>
            {customerTrend.text} <span class="admin-kpi-trend-note">so với kỳ trước</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Giá trị đơn TB</span>
            <span class="admin-kpi-icon icon-blue"><i class="fas fa-sack-dollar"></i></span>
          </div>
          <div class="admin-kpi-value">{formatPrice(overview.avgOrderValue)}</div>
          <div class={`admin-kpi-trend ${avgOrderTrend.direction}`}>
            <i class={`fas ${trendIcon(avgOrderTrend.direction)}`}></i>
            {avgOrderTrend.text} <span class="admin-kpi-trend-note">so với kỳ trước</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Sản phẩm đã bán</span>
            <span class="admin-kpi-icon icon-purple"><i class="fas fa-bag-shopping"></i></span>
          </div>
          <div class="admin-kpi-value">{overview.soldQty.toLocaleString('vi-VN')} sản phẩm</div>
          <div class={`admin-kpi-trend ${soldQtyTrend.direction}`}>
            <i class={`fas ${trendIcon(soldQtyTrend.direction)}`}></i>
            {soldQtyTrend.text} <span class="admin-kpi-trend-note">so với kỳ trước</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Lợi nhuận ước tính</span>
            <span class="admin-kpi-icon icon-orange"><i class="fas fa-chart-line"></i></span>
          </div>
          <div class="admin-kpi-value">{formatPrice(estimatedProfit)}</div>
          <div class={`admin-kpi-trend ${profitTrend.direction}`}>
            <i class={`fas ${trendIcon(profitTrend.direction)}`}></i>
            {profitTrend.text} <span class="admin-kpi-trend-note">so với kỳ trước</span>
          </div>
        </div>
      </div>

      {/* ==================== Doanh thu theo ngày + Doanh thu theo danh mục ==================== */}
      <div class="admin-dash-row reports-chart-row">
        <div class="admin-panel" style="margin-bottom:0;">
          <div class="admin-panel-header">
            <span><i class="fas fa-chart-area mr-2" style="color:#4caf50;"></i>Doanh thu theo ngày</span>
            <select class="admin-period-select" disabled title="Đổi khoảng ngày ở bộ lọc phía trên">
              <option>Theo ngày</option>
            </select>
          </div>
          <div class="admin-chart-wrap">
            <canvas id={revenueChartId}></canvas>
          </div>
        </div>

        <div class="admin-panel" style="margin-bottom:0;">
          <div class="admin-panel-header">
            <span><i class="fas fa-chart-pie mr-2" style="color:#4caf50;"></i>Doanh thu theo danh mục</span>
          </div>
          <div class="admin-panel-body">
            {categoryStats.every((s) => s.revenue === 0) ? (
              <div class="empty-state" style="padding:1.5rem 0.5rem;">
                <i class="fas fa-chart-pie"></i>
                Chưa có dữ liệu doanh thu trong khoảng này
              </div>
            ) : (
              <>
                <div class="reports-donut-wrap">
                  <canvas id={categoryChartId}></canvas>
                  <div class="reports-donut-center">
                    <span class="reports-donut-center-value">{formatPrice(overview.totalRevenue)}</span>
                    <span class="reports-donut-center-label">Tổng doanh thu</span>
                  </div>
                </div>
                <div class="category-legend reports-category-legend">
                  {categoryStats.map((s, i) => (
                    <div class="category-legend-row reports-legend-row">
                      <span class="category-legend-dot" style={`background:${DONUT_COLORS[i % DONUT_COLORS.length]};`}></span>
                      <span class="category-legend-name">{s.name}</span>
                      <span class="category-legend-pct">{s.percent}%</span>
                      <span class="reports-legend-amount">{formatPrice(s.revenue)}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ==================== Sản phẩm bán chạy + Phương thức thanh toán + Khách hàng mới theo ngày ==================== */}
      <div class="reports-row3">
        <div class="admin-panel" style="margin-bottom:0;">
          <div class="admin-panel-header">
            <span><i class="fas fa-fire mr-2" style="color:#4caf50;"></i>Sản phẩm bán chạy</span>
          </div>
          {bestSellers.length === 0 ? (
            <div class="empty-state">
              <i class="fas fa-box-open"></i>
              Chưa có dữ liệu bán hàng trong khoảng này
            </div>
          ) : (
            <div style="overflow-x:auto;">
              <table class="admin-table">
                <thead>
                  <tr><th>Sản phẩm</th><th>Danh mục</th><th>Đã bán</th><th>Doanh thu</th></tr>
                </thead>
                <tbody>
                  {bestSellers.map((b, i) => (
                    <tr>
                      <td>
                        <div class="prod-cell">
                          <span class="reports-bullet-dot" style={`background:${DONUT_COLORS[i % DONUT_COLORS.length]};`}></span>
                          <span class="prod-name">{b.product_name}</span>
                        </div>
                      </td>
                      <td>{b.category_name || '—'}</td>
                      <td>{b.total_qty} {shortUnit(b.unit)}</td>
                      <td><strong style="color:#2f7d32;">{formatPrice(b.total_revenue)}</strong></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div class="admin-panel-body" style="padding-top:0.25rem;">
            <a href="/admin/san-pham" class="admin-btn admin-btn-secondary" style="width:100%;justify-content:center;">
              Xem tất cả sản phẩm
            </a>
          </div>
        </div>

        <div class="admin-panel" style="margin-bottom:0;">
          <div class="admin-panel-header">
            <span><i class="fas fa-credit-card mr-2" style="color:#4caf50;"></i>Phương thức thanh toán</span>
          </div>
          <div class="admin-panel-body">
            {paymentStats.length === 0 ? (
              <div class="empty-state" style="padding:1.5rem 0.5rem;">
                <i class="fas fa-credit-card"></i>
                Chưa có đơn hàng trong khoảng này
              </div>
            ) : (
              <>
                <div class="reports-donut-wrap reports-donut-wrap-sm">
                  <canvas id={paymentChartId}></canvas>
                  <div class="reports-donut-center">
                    <span class="reports-donut-center-value">{overview.orderCount.toLocaleString('vi-VN')}</span>
                    <span class="reports-donut-center-label">Tổng đơn hàng</span>
                  </div>
                </div>
                <div class="category-legend reports-category-legend">
                  {paymentStats.map((s, i) => (
                    <div class="category-legend-row reports-legend-row">
                      <span class="category-legend-dot" style={`background:${DONUT_COLORS[i % DONUT_COLORS.length]};`}></span>
                      <span class="category-legend-name">{s.name}</span>
                      <span class="category-legend-pct">{s.percent}%</span>
                      <span class="reports-legend-amount">{s.count} đơn</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div class="admin-panel" style="margin-bottom:0;">
          <div class="admin-panel-header">
            <span><i class="fas fa-user-plus mr-2" style="color:#4caf50;"></i>Khách hàng mới theo ngày</span>
          </div>
          <div class="admin-chart-wrap">
            <canvas id={customersChartId}></canvas>
          </div>
        </div>
      </div>

      {/* ==================== Tổng kết ==================== */}
      <div class="admin-panel reports-summary-panel">
        <div class="admin-panel-header">
          <span><i class="fas fa-clipboard-list mr-2" style="color:#4caf50;"></i>Tổng kết</span>
          <span class="admin-panel-header-sub">Chi phí &amp; lợi nhuận là số liệu ước tính (giả định tỷ suất lợi nhuận {marginPercent}%), chưa có giá vốn thực tế trong hệ thống</span>
        </div>
        <div class="admin-panel-body">
          <div class="reports-summary-row">
            <div class="reports-summary-item">
              <span class="reports-summary-label">Tổng doanh thu</span>
              <span class="reports-summary-value">{formatPrice(overview.totalRevenue)}</span>
              <span class={`admin-kpi-trend ${revenueTrend.direction}`}>
                <i class={`fas ${trendIcon(revenueTrend.direction)}`}></i>{revenueTrend.text}
              </span>
            </div>
            <div class="reports-summary-item">
              <span class="reports-summary-label">Tổng chi phí <em>(ước tính)</em></span>
              <span class="reports-summary-value">{formatPrice(estimatedCost)}</span>
              <span class={`admin-kpi-trend ${costTrend.direction}`}>
                <i class={`fas ${trendIcon(costTrend.direction)}`}></i>{costTrend.text}
              </span>
            </div>
            <div class="reports-summary-item">
              <span class="reports-summary-label">Lợi nhuận ước tính</span>
              <span class="reports-summary-value">{formatPrice(estimatedProfit)}</span>
              <span class={`admin-kpi-trend ${profitTrend.direction}`}>
                <i class={`fas ${trendIcon(profitTrend.direction)}`}></i>{profitTrend.text}
              </span>
            </div>
            <div class="reports-summary-item">
              <span class="reports-summary-label">Tỷ lệ lợi nhuận <em>(ước tính)</em></span>
              <span class="reports-summary-value">{marginPercent}%</span>
              <span class="admin-kpi-trend flat"><i class="fas fa-minus"></i>Giả định cố định</span>
            </div>
            <div class="reports-summary-item">
              <span class="reports-summary-label">Tỷ lệ khách quay lại</span>
              <span class="reports-summary-value">{repeatRate}%</span>
              <span class={`admin-kpi-trend ${repeatTrend.direction}`}>
                <i class={`fas ${trendIcon(repeatTrend.direction)}`}></i>{repeatTrend.text}
              </span>
            </div>
            <div class="reports-summary-item">
              <span class="reports-summary-label">Tỷ lệ hủy đơn</span>
              <span class="reports-summary-value">{cancelRate}%</span>
              <span class={`admin-kpi-trend ${cancelTrend.direction}`}>
                <i class={`fas ${trendIcon(cancelTrend.direction)}`}></i>{cancelTrend.text}
              </span>
            </div>
          </div>
        </div>
      </div>

      <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.4/dist/chart.umd.min.js"></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function () {
              if (typeof Chart === 'undefined') return;

              var revCtx = document.getElementById(${JSON.stringify(revenueChartId)});
              if (revCtx) {
                new Chart(revCtx, {
                  type: 'line',
                  data: {
                    labels: ${JSON.stringify(revenueChartLabels)},
                    datasets: [{
                      label: 'Doanh thu (VNĐ)',
                      data: ${JSON.stringify(revenueChartData)},
                      borderColor: '#4caf50',
                      backgroundColor: 'rgba(76,175,80,0.08)',
                      borderWidth: 2.5,
                      tension: 0.35,
                      fill: true,
                      pointBackgroundColor: '#4caf50',
                      pointRadius: 3,
                      pointHoverRadius: 6
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: { display: false },
                      tooltip: { callbacks: { label: function (item) { return item.parsed.y.toLocaleString('vi-VN') + 'đ'; } } }
                    },
                    scales: {
                      y: {
                        beginAtZero: true,
                        grid: { color: '#eef2ec' },
                        ticks: {
                          callback: function (value) {
                            if (value >= 1000000) return (value / 1000000) + 'M';
                            if (value >= 1000) return (value / 1000) + 'K';
                            return value;
                          }
                        }
                      },
                      x: { grid: { display: false } }
                    }
                  }
                });
              }

              var catCtx = document.getElementById(${JSON.stringify(categoryChartId)});
              if (catCtx) {
                new Chart(catCtx, {
                  type: 'doughnut',
                  data: {
                    labels: ${JSON.stringify(categoryChartLabels)},
                    datasets: [{ data: ${JSON.stringify(categoryChartData)}, backgroundColor: ${JSON.stringify(categoryChartColors)}, borderWidth: 0 }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '70%',
                    plugins: {
                      legend: { display: false },
                      tooltip: { callbacks: { label: function (item) { return item.label + ': ' + item.parsed.toLocaleString('vi-VN') + 'đ'; } } }
                    }
                  }
                });
              }

              var pmCtx = document.getElementById(${JSON.stringify(paymentChartId)});
              if (pmCtx) {
                new Chart(pmCtx, {
                  type: 'doughnut',
                  data: {
                    labels: ${JSON.stringify(paymentChartLabels)},
                    datasets: [{ data: ${JSON.stringify(paymentChartData)}, backgroundColor: ${JSON.stringify(paymentChartColors)}, borderWidth: 0 }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '70%',
                    plugins: {
                      legend: { display: false },
                      tooltip: { callbacks: { label: function (item) { return item.label + ': ' + item.parsed + ' đơn'; } } }
                    }
                  }
                });
              }

              var custCtx = document.getElementById(${JSON.stringify(customersChartId)});
              if (custCtx) {
                new Chart(custCtx, {
                  type: 'bar',
                  data: {
                    labels: ${JSON.stringify(customersChartLabels)},
                    datasets: [{
                      label: 'Khách hàng mới',
                      data: ${JSON.stringify(customersChartData)},
                      backgroundColor: '#4caf50',
                      borderRadius: 6,
                      maxBarThickness: 28
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      legend: { display: false },
                      tooltip: { callbacks: { label: function (item) { return item.parsed.y + ' khách hàng mới'; } } }
                    },
                    scales: {
                      y: { beginAtZero: true, grid: { color: '#eef2ec' }, ticks: { precision: 0 } },
                      x: { grid: { display: false } }
                    }
                  }
                });
              }
            })();
          `
        }}
      ></script>
    </AdminLayout>
  )
}
