import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice } from '../../lib/db-products'
import { CUSTOMER_SEGMENT_LABELS, type Customer, type CustomerSegment, type CustomerStats } from '../../lib/db-customers'

interface CustomersPageProps {
  user: AdminUser
  customers: Customer[]
  stats: CustomerStats
  query: string
  segment: string
  sort: string
}

const SEGMENT_PILL_CLASS: Record<CustomerSegment, string> = {
  vip: 'seg-vip',
  thuong_xuyen: 'seg-loyal',
  moi: 'seg-new',
  khong_hoat_dong: 'seg-inactive'
}

function buildQS(params: Record<string, string>): string {
  const usp = new URLSearchParams()
  for (const [k, v] of Object.entries(params)) {
    if (v) usp.set(k, v)
  }
  const s = usp.toString()
  return s ? `?${s}` : ''
}

export const CustomersPage: FC<CustomersPageProps> = ({ user, customers, stats, query, segment, sort }) => {
  const exportHref = `/admin/khach-hang/xuat-file${buildQS({ q: query, segment, sort })}`

  return (
    <AdminLayout title="Khách hàng" activePath="/admin/khach-hang" user={user}>
      {/* ==================== KPI cards ==================== */}
      <div class="admin-kpi-grid">
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Tổng khách hàng</span>
            <span class="admin-kpi-icon icon-green"><i class="fas fa-users"></i></span>
          </div>
          <div class="admin-kpi-value">{stats.totalCustomers}</div>
          <div class="admin-kpi-trend-note" style="font-size:0.78rem;">Suy ra từ số điện thoại đặt hàng</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Khách VIP</span>
            <span class="admin-kpi-icon icon-orange"><i class="fas fa-crown"></i></span>
          </div>
          <div class="admin-kpi-value">{stats.vipCount}</div>
          <div class="admin-kpi-trend-note" style="font-size:0.78rem;">Chi tiêu ≥ 1.000.000đ hoặc ≥ 5 đơn</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Khách hàng mới</span>
            <span class="admin-kpi-icon icon-blue"><i class="fas fa-user-plus"></i></span>
          </div>
          <div class="admin-kpi-value">{stats.newCount}</div>
          <div class="admin-kpi-trend-note" style="font-size:0.78rem;">Mới mua 1 đơn, còn hoạt động</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Chi tiêu TB/khách</span>
            <span class="admin-kpi-icon icon-red"><i class="fas fa-wallet"></i></span>
          </div>
          <div class="admin-kpi-value" style="font-size:1.35rem;">{formatPrice(stats.avgSpentPerCustomer)}</div>
          <div class="admin-kpi-trend-note" style="font-size:0.78rem;">
            {stats.inactiveCount} khách không hoạt động &gt;60 ngày
          </div>
        </div>
      </div>

      <div class="admin-panel">
        <div class="admin-panel-header">
          <span><i class="fas fa-users mr-2" style="color:#4caf50;"></i>Danh sách khách hàng ({customers.length})</span>
          <a href={exportHref} class="admin-btn admin-btn-primary admin-btn-sm">
            <i class="fas fa-file-csv mr-1"></i>Xuất CSV
          </a>
        </div>

        {/* ==================== Filter bar ==================== */}
        <form method="get" action="/admin/khach-hang" class="admin-filter-bar">
          <div class="admin-filter-search">
            <i class="fas fa-search"></i>
            <input type="text" name="q" placeholder="Tìm theo tên, SĐT, email..." value={query} />
          </div>
          <select name="segment" class="admin-filter-select">
            <option value="" selected={!segment}>Tất cả phân loại</option>
            {(Object.keys(CUSTOMER_SEGMENT_LABELS) as CustomerSegment[]).map((s) => (
              <option value={s} selected={segment === s}>{CUSTOMER_SEGMENT_LABELS[s]}</option>
            ))}
          </select>
          <select name="sort" class="admin-filter-select">
            <option value="recent" selected={sort === 'recent' || !sort}>Mua gần đây nhất</option>
            <option value="spent" selected={sort === 'spent'}>Chi tiêu cao nhất</option>
            <option value="orders" selected={sort === 'orders'}>Nhiều đơn nhất</option>
            <option value="name" selected={sort === 'name'}>Tên A-Z</option>
          </select>
          <button type="submit" class="admin-btn admin-btn-secondary admin-btn-sm">
            <i class="fas fa-filter mr-1"></i>Lọc
          </button>
          {query || segment || (sort && sort !== 'recent') ? (
            <a href="/admin/khach-hang" class="admin-filter-clear">Xóa lọc</a>
          ) : null}
        </form>

        {customers.length === 0 ? (
          <div class="empty-state">
            <i class="fas fa-user-slash"></i>
            {query || segment ? 'Không tìm thấy khách hàng phù hợp' : 'Chưa có khách hàng nào'}
          </div>
        ) : (
          <div style="overflow-x:auto;">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Khách hàng</th>
                  <th>Liên hệ</th>
                  <th>Phân loại</th>
                  <th>Tổng đơn</th>
                  <th>Tổng chi tiêu</th>
                  <th>Mua gần nhất</th>
                  <th>Hành động</th>
                </tr>
              </thead>
              <tbody>
                {customers.map((c) => (
                  <tr>
                    <td>
                      <div style="font-weight:600;">{c.customer_name}</div>
                      <div style="font-size:0.78rem;color:#6b7280;max-width:220px;">{c.address}</div>
                    </td>
                    <td>
                      <div style="font-size:0.82rem;"><i class="fas fa-phone mr-1" style="color:#9ca3af;"></i>{c.phone}</div>
                      {c.email ? (
                        <div style="font-size:0.78rem;color:#6b7280;"><i class="fas fa-envelope mr-1"></i>{c.email}</div>
                      ) : null}
                    </td>
                    <td><span class={`segment-pill ${SEGMENT_PILL_CLASS[c.segment]}`}>{CUSTOMER_SEGMENT_LABELS[c.segment]}</span></td>
                    <td>
                      {c.total_orders}
                      {c.cancelled_orders > 0 ? <div style="font-size:0.72rem;color:#9ca3af;">({c.cancelled_orders} đã hủy)</div> : null}
                    </td>
                    <td><strong style="color:#2f7d32;">{formatPrice(c.total_spent)}</strong></td>
                    <td style="font-size:0.8rem;color:#6b7280;white-space:nowrap;">{c.last_order_at}</td>
                    <td>
                      <a href={`/admin/khach-hang/${encodeURIComponent(c.phone)}`} class="admin-btn admin-btn-secondary admin-btn-sm">
                        <i class="fas fa-eye mr-1"></i>Xem
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
