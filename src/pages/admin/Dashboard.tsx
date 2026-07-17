import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice } from '../../lib/db-products'

export interface BestSeller {
  product_name: string
  total_qty: number
}

interface DashboardProps {
  user: AdminUser
  newOrdersCount: number
  todayRevenue: number
  todayOrdersCount: number
  bestSellers: BestSeller[]
}

export const Dashboard: FC<DashboardProps> = ({ user, newOrdersCount, todayRevenue, todayOrdersCount, bestSellers }) => {
  const isAdmin = user.role === 'admin'
  return (
    <AdminLayout title="Tổng quan" activePath="/admin" user={user}>
      <div class="admin-stats-grid">
        <div class="admin-stat-card">
          <div class="stat-icon"><i class="fas fa-bell"></i></div>
          <div class="stat-value">{newOrdersCount}</div>
          <div class="stat-label">Đơn hàng mới (chưa xử lý)</div>
        </div>
        <div class="admin-stat-card">
          <div class="stat-icon"><i class="fas fa-cart-shopping"></i></div>
          <div class="stat-value">{todayOrdersCount}</div>
          <div class="stat-label">Đơn hàng hôm nay</div>
        </div>
        {isAdmin ? (
          <div class="admin-stat-card">
            <div class="stat-icon"><i class="fas fa-sack-dollar"></i></div>
            <div class="stat-value">{formatPrice(todayRevenue)}</div>
            <div class="stat-label">Doanh thu hôm nay</div>
          </div>
        ) : (
          <div class="admin-stat-card">
            <div class="stat-icon"><i class="fas fa-lock"></i></div>
            <div class="stat-value" style="font-size:1rem;color:#9ca3af;">Chỉ Quản trị viên xem được</div>
            <div class="stat-label">Doanh thu hôm nay</div>
          </div>
        )}
      </div>

      <div class="admin-panel">
        <div class="admin-panel-header">
          <span><i class="fas fa-fire mr-2" style="color:#66a530;"></i>Sản phẩm bán chạy</span>
        </div>
        {bestSellers.length === 0 ? (
          <div class="empty-state">
            <i class="fas fa-box-open"></i>
            Chưa có dữ liệu bán hàng
          </div>
        ) : (
          <table class="admin-table">
            <thead>
              <tr><th>#</th><th>Sản phẩm</th><th>Số lượng đã bán</th></tr>
            </thead>
            <tbody>
              {bestSellers.map((b, idx) => (
                <tr>
                  <td>{idx + 1}</td>
                  <td>{b.product_name}</td>
                  <td>{b.total_qty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <div class="admin-panel">
        <div class="admin-panel-header">
          <span><i class="fas fa-receipt mr-2" style="color:#66a530;"></i>Quản lý đơn hàng</span>
          <a href="/admin/don-hang" class="admin-btn admin-btn-primary admin-btn-sm">Xem tất cả <i class="fas fa-arrow-right ml-1"></i></a>
        </div>
        <div style="padding:1.5rem;color:#6b7280;font-size:0.9rem;">
          Vào mục <strong>Đơn hàng</strong> để xem danh sách chi tiết và cập nhật trạng thái giao hàng.
        </div>
      </div>
    </AdminLayout>
  )
}
