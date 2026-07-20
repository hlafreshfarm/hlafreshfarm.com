import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice, type Product } from '../../lib/db-products'
import { ORDER_STATUS_LABELS, type OrderRow, type RevenuePoint, type BestSellerDetail } from '../../lib/db-orders'

interface DashboardProps {
  user: AdminUser
  newOrdersCount: number
  todayRevenue: number
  yesterdayRevenue: number
  todayOrdersCount: number
  yesterdayOrdersCount: number
  newCustomersToday: number
  newCustomersYesterday: number
  lowStockCount: number
  recentOrders: OrderRow[]
  revenueSeries: RevenuePoint[]
  bestSellers: BestSellerDetail[]
  lowStockProducts: Product[]
}

/** % thay đổi so với hôm qua, dạng chuỗi có dấu (+/-). null nếu không đủ dữ liệu để so sánh (hôm qua = 0). */
function pctChange(today: number, yesterday: number): { text: string; direction: 'up' | 'down' | 'flat' } {
  if (yesterday <= 0) {
    if (today <= 0) return { text: '0%', direction: 'flat' }
    return { text: 'Mới', direction: 'up' }
  }
  const pct = ((today - yesterday) / yesterday) * 100
  const direction = pct > 0.05 ? 'up' : pct < -0.05 ? 'down' : 'flat'
  return { text: `${pct > 0 ? '+' : ''}${pct.toFixed(1)}%`, direction }
}

function timeAgo(dateStr: string): string {
  const then = new Date(dateStr.replace(' ', 'T') + 'Z').getTime()
  const now = Date.now()
  const diffMin = Math.floor((now - then) / 60000)
  if (isNaN(diffMin)) return dateStr
  if (diffMin < 1) return 'Vừa xong'
  if (diffMin < 60) return `${diffMin} phút trước`
  const diffHour = Math.floor(diffMin / 60)
  if (diffHour < 24) return `${diffHour} giờ trước`
  const diffDay = Math.floor(diffHour / 24)
  if (diffDay === 1) return 'Hôm qua'
  return `${diffDay} ngày trước`
}

function stockStatus(p: Product): { label: string; cls: string } {
  if (p.stock_quantity <= p.stock_min) return { label: 'Sắp hết', cls: 'stock-out' }
  if (p.stock_quantity <= p.stock_min * 1.5) return { label: 'Thấp', cls: 'stock-low' }
  return { label: 'Đủ hàng', cls: 'stock-ok' }
}

export const Dashboard: FC<DashboardProps> = ({
  user,
  newOrdersCount,
  todayRevenue,
  yesterdayRevenue,
  todayOrdersCount,
  yesterdayOrdersCount,
  newCustomersToday,
  newCustomersYesterday,
  lowStockCount,
  recentOrders,
  revenueSeries,
  bestSellers,
  lowStockProducts
}) => {
  const isAdmin = user.role === 'admin'
  const revenueTrend = pctChange(todayRevenue, yesterdayRevenue)
  const ordersTrend = pctChange(todayOrdersCount, yesterdayOrdersCount)
  const customersTrend = pctChange(newCustomersToday, newCustomersYesterday)

  const chartLabels = revenueSeries.map((p) => {
    const d = new Date(p.date + 'T00:00:00Z')
    return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}`
  })
  const chartData = revenueSeries.map((p) => p.revenue)
  const chartId = 'revenueChart'

  return (
    <AdminLayout title="Tổng quan" activePath="/admin" user={user} notifCount={newOrdersCount}>
      {/* ==================== KPI cards ==================== */}
      <div class="admin-kpi-grid">
        {isAdmin ? (
          <div class="admin-kpi-card">
            <div class="admin-kpi-top">
              <span class="admin-kpi-label">Doanh thu hôm nay</span>
              <span class="admin-kpi-icon icon-green"><i class="fas fa-wallet"></i></span>
            </div>
            <div class="admin-kpi-value">{formatPrice(todayRevenue)}</div>
            <div class={`admin-kpi-trend ${revenueTrend.direction}`}>
              <i class={`fas ${revenueTrend.direction === 'up' ? 'fa-arrow-up' : revenueTrend.direction === 'down' ? 'fa-arrow-down' : 'fa-minus'}`}></i>
              {revenueTrend.text} <span class="admin-kpi-trend-note">so với hôm qua</span>
            </div>
          </div>
        ) : (
          <div class="admin-kpi-card">
            <div class="admin-kpi-top">
              <span class="admin-kpi-label">Doanh thu hôm nay</span>
              <span class="admin-kpi-icon icon-green"><i class="fas fa-lock"></i></span>
            </div>
            <div class="admin-kpi-value locked">Chỉ Quản trị viên xem được</div>
          </div>
        )}

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Đơn hàng hôm nay</span>
            <span class="admin-kpi-icon icon-orange"><i class="fas fa-cart-shopping"></i></span>
          </div>
          <div class="admin-kpi-value">{todayOrdersCount}</div>
          <div class={`admin-kpi-trend ${ordersTrend.direction}`}>
            <i class={`fas ${ordersTrend.direction === 'up' ? 'fa-arrow-up' : ordersTrend.direction === 'down' ? 'fa-arrow-down' : 'fa-minus'}`}></i>
            {ordersTrend.text} <span class="admin-kpi-trend-note">so với hôm qua</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Khách hàng mới</span>
            <span class="admin-kpi-icon icon-blue"><i class="fas fa-users"></i></span>
          </div>
          <div class="admin-kpi-value">{newCustomersToday}</div>
          <div class={`admin-kpi-trend ${customersTrend.direction}`}>
            <i class={`fas ${customersTrend.direction === 'up' ? 'fa-arrow-up' : customersTrend.direction === 'down' ? 'fa-arrow-down' : 'fa-minus'}`}></i>
            {customersTrend.text} <span class="admin-kpi-trend-note">so với hôm qua</span>
          </div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Sản phẩm sắp hết</span>
            <span class="admin-kpi-icon icon-red"><i class="fas fa-box"></i></span>
          </div>
          <div class="admin-kpi-value">{lowStockCount}</div>
          <div class="admin-kpi-trend-note" style="font-size:0.78rem;">
            {lowStockCount > 0 ? 'Cần nhập thêm hàng' : 'Tất cả đều đủ hàng'}
          </div>
        </div>
      </div>

      {/* ==================== Chart + đơn hàng mới nhất ==================== */}
      <div class="admin-dash-row">
        <div class="admin-panel" style="margin-bottom:0;">
          <div class="admin-panel-header">
            <span><i class="fas fa-chart-line mr-2" style="color:#4caf50;"></i>Doanh thu 7 ngày qua</span>
            <select class="admin-period-select" disabled title="Hiện chỉ hỗ trợ xem 7 ngày qua">
              <option>7 ngày qua</option>
            </select>
          </div>
          <div class="admin-chart-wrap">
            <canvas id={chartId}></canvas>
          </div>
        </div>

        <div class="admin-panel" style="margin-bottom:0;">
          <div class="admin-panel-header">
            <span><i class="fas fa-receipt mr-2" style="color:#4caf50;"></i>Đơn hàng mới nhất</span>
            <a href="/admin/don-hang" class="admin-panel-link">Xem tất cả <i class="fas fa-arrow-right ml-1"></i></a>
          </div>
          {recentOrders.length === 0 ? (
            <div class="empty-state">
              <i class="fas fa-inbox"></i>
              Chưa có đơn hàng nào
            </div>
          ) : (
            <div class="admin-order-list">
              {recentOrders.map((o) => (
                <div class="admin-order-row">
                  <span class="admin-order-icon"><i class="fas fa-receipt"></i></span>
                  <div class="admin-order-main">
                    <div class="admin-order-code">{o.order_code}</div>
                    <div class="admin-order-customer">{o.customer_name}</div>
                  </div>
                  <div class="admin-order-right">
                    <div class="admin-order-price">{formatPrice(o.total_amount)}</div>
                    <span class={`status-pill status-${o.status}`}>{ORDER_STATUS_LABELS[o.status as keyof typeof ORDER_STATUS_LABELS] || o.status}</span>
                    <div class="admin-order-time">{timeAgo(o.created_at)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ==================== Sản phẩm bán chạy + sắp hết hàng ==================== */}
      <div class="admin-dash-row-2col">
        <div class="admin-panel" style="margin-bottom:0;">
          <div class="admin-panel-header">
            <span><i class="fas fa-fire mr-2" style="color:#4caf50;"></i>Sản phẩm bán chạy</span>
            <a href="/admin/san-pham" class="admin-panel-link">Xem tất cả <i class="fas fa-arrow-right ml-1"></i></a>
          </div>
          {bestSellers.length === 0 ? (
            <div class="empty-state">
              <i class="fas fa-box-open"></i>
              Chưa có dữ liệu bán hàng
            </div>
          ) : (
            <table class="admin-table">
              <thead>
                <tr><th>Sản phẩm</th><th>Danh mục</th><th>Đã bán</th><th>Doanh thu</th></tr>
              </thead>
              <tbody>
                {bestSellers.map((b) => (
                  <tr>
                    <td>
                      <div class="prod-cell">
                        {b.image ? <img src={b.image} class="prod-thumb" alt={b.product_name} /> : null}
                        <span class="prod-name">{b.product_name}</span>
                      </div>
                    </td>
                    <td>{b.category_name || '—'}</td>
                    <td>{b.total_qty}</td>
                    <td><strong style="color:#2f7d32;">{formatPrice(b.total_revenue)}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div class="admin-panel" style="margin-bottom:0;">
          <div class="admin-panel-header">
            <span><i class="fas fa-triangle-exclamation mr-2" style="color:#f59e0b;"></i>Sản phẩm sắp hết hàng</span>
            <a href="/admin/san-pham" class="admin-panel-link">Xem tất cả <i class="fas fa-arrow-right ml-1"></i></a>
          </div>
          {lowStockProducts.length === 0 ? (
            <div class="empty-state">
              <i class="fas fa-circle-check"></i>
              Tất cả sản phẩm đều đủ hàng
            </div>
          ) : (
            <table class="admin-table">
              <thead>
                <tr><th>Sản phẩm</th><th>Tồn kho</th><th>Tối thiểu</th><th>Trạng thái</th></tr>
              </thead>
              <tbody>
                {lowStockProducts.map((p) => {
                  const st = stockStatus(p)
                  return (
                    <tr>
                      <td>
                        <div class="prod-cell">
                          {p.image ? <img src={p.image} class="prod-thumb" alt={p.name} /> : null}
                          <span class="prod-name">{p.name}</span>
                        </div>
                      </td>
                      <td><span class={st.cls === 'stock-out' ? 'qty-danger' : st.cls === 'stock-low' ? 'qty-warn' : ''}>{p.stock_quantity} {p.unit ? p.unit.split('/')[0].trim() : ''}</span></td>
                      <td>{p.stock_min}</td>
                      <td><span class={`stock-pill ${st.cls}`}>{st.label}</span></td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          )}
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
                type: 'line',
                data: {
                  labels: ${JSON.stringify(chartLabels)},
                  datasets: [{
                    label: 'Doanh thu (VNĐ)',
                    data: ${JSON.stringify(chartData)},
                    borderColor: '#4caf50',
                    backgroundColor: 'rgba(76,175,80,0.08)',
                    borderWidth: 2.5,
                    tension: 0.35,
                    fill: true,
                    pointBackgroundColor: '#4caf50',
                    pointRadius: 4,
                    pointHoverRadius: 6
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      callbacks: {
                        label: function (item) { return item.parsed.y.toLocaleString('vi-VN') + 'đ'; }
                      }
                    }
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
            })();
          `
        }}
      ></script>
    </AdminLayout>
  )
}
