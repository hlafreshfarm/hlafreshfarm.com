import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice } from '../../lib/db-products'
import { ORDER_STATUS_LABELS, type OrderRow } from '../../lib/db-orders'
import { CUSTOMER_SEGMENT_LABELS, type Customer, type CustomerSegment } from '../../lib/db-customers'

interface CustomerDetailPageProps {
  user: AdminUser
  customer: Customer
  orders: OrderRow[]
  paymentLabels?: Record<string, string>
}

const SEGMENT_PILL_CLASS: Record<CustomerSegment, string> = {
  vip: 'seg-vip',
  thuong_xuyen: 'seg-loyal',
  moi: 'seg-new',
  khong_hoat_dong: 'seg-inactive'
}

// Nhãn dự phòng cho các mã cũ (cod/bank_transfer) — chỉ dùng khi không tìm được tên trong D1.
const FALLBACK_PAYMENT_LABELS: Record<string, string> = {
  cod: 'COD',
  bank_transfer: 'Chuyển khoản'
}

export const CustomerDetailPage: FC<CustomerDetailPageProps> = ({ user, customer, orders, paymentLabels = {} }) => {
  return (
    <AdminLayout title="Hồ sơ khách hàng" activePath="/admin/khach-hang" user={user}>
      <a href="/admin/khach-hang" class="admin-panel-link" style="display:inline-flex;margin-bottom:1rem;">
        <i class="fas fa-arrow-left mr-1"></i>Quay lại danh sách khách hàng
      </a>

      {/* ==================== Hồ sơ khách hàng ==================== */}
      <div class="customer-profile-card">
        <div class="customer-profile-avatar">{customer.customer_name.trim().charAt(0).toUpperCase()}</div>
        <div class="customer-profile-main">
          <div class="customer-profile-name-row">
            <h2>{customer.customer_name}</h2>
            <span class={`segment-pill ${SEGMENT_PILL_CLASS[customer.segment]}`}>{CUSTOMER_SEGMENT_LABELS[customer.segment]}</span>
          </div>
          <div class="customer-profile-contact">
            <span><i class="fas fa-phone mr-1"></i>{customer.phone}</span>
            {customer.email ? <span><i class="fas fa-envelope mr-1"></i>{customer.email}</span> : null}
            <span><i class="fas fa-location-dot mr-1"></i>{customer.address}</span>
          </div>
        </div>
        <a href={`/admin/khach-hang/${encodeURIComponent(customer.phone)}/xuat-file`} class="admin-btn admin-btn-secondary admin-btn-sm">
          <i class="fas fa-file-csv mr-1"></i>Xuất lịch sử (CSV)
        </a>
      </div>

      {/* ==================== KPI tóm tắt ==================== */}
      <div class="admin-kpi-grid" style="margin-top:1.15rem;">
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Tổng số đơn</span>
            <span class="admin-kpi-icon icon-blue"><i class="fas fa-receipt"></i></span>
          </div>
          <div class="admin-kpi-value">{customer.total_orders}</div>
          <div class="admin-kpi-trend-note" style="font-size:0.78rem;">
            {customer.completed_orders} hoàn tất · {customer.cancelled_orders} đã hủy
          </div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Tổng chi tiêu</span>
            <span class="admin-kpi-icon icon-green"><i class="fas fa-wallet"></i></span>
          </div>
          <div class="admin-kpi-value" style="font-size:1.4rem;">{formatPrice(customer.total_spent)}</div>
          <div class="admin-kpi-trend-note" style="font-size:0.78rem;">Không tính đơn đã hủy</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Giá trị TB/đơn</span>
            <span class="admin-kpi-icon icon-orange"><i class="fas fa-chart-simple"></i></span>
          </div>
          <div class="admin-kpi-value" style="font-size:1.4rem;">{formatPrice(Math.round(customer.avg_order_value))}</div>
          <div class="admin-kpi-trend-note" style="font-size:0.78rem;">{customer.total_quantity} sản phẩm đã mua</div>
        </div>
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Khách hàng từ</span>
            <span class="admin-kpi-icon icon-red"><i class="fas fa-calendar"></i></span>
          </div>
          <div class="admin-kpi-value" style="font-size:1.1rem;">{customer.first_order_at.slice(0, 10)}</div>
          <div class="admin-kpi-trend-note" style="font-size:0.78rem;">Mua gần nhất: {customer.last_order_at.slice(0, 10)}</div>
        </div>
      </div>

      {/* ==================== Lịch sử đơn hàng ==================== */}
      <div class="admin-panel" style="margin-top:1.15rem;">
        <div class="admin-panel-header">
          <span><i class="fas fa-clock-rotate-left mr-2" style="color:#4caf50;"></i>Lịch sử đơn hàng ({orders.length})</span>
        </div>
        {orders.length === 0 ? (
          <div class="empty-state">
            <i class="fas fa-inbox"></i>
            Chưa có đơn hàng nào
          </div>
        ) : (
          <div style="overflow-x:auto;">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Mã đơn</th>
                  <th>Tổng tiền</th>
                  <th>Thanh toán</th>
                  <th>Trạng thái</th>
                  <th>Ngày đặt</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr>
                    <td><strong>{o.order_code}</strong></td>
                    <td><strong style="color:#66a530;">{formatPrice(o.total_amount)}</strong></td>
                    <td><span class="pm-badge">{paymentLabels[o.payment_method] || FALLBACK_PAYMENT_LABELS[o.payment_method] || o.payment_method}</span></td>
                    <td><span class={`status-pill status-${o.status}`}>{ORDER_STATUS_LABELS[o.status as keyof typeof ORDER_STATUS_LABELS] || o.status}</span></td>
                    <td style="font-size:0.8rem;color:#6b7280;white-space:nowrap;">{o.created_at}</td>
                    <td>
                      <a href="/admin/don-hang" class="admin-panel-link">Chi tiết</a>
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
