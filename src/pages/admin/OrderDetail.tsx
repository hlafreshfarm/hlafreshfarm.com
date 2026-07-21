import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice } from '../../lib/db-products'
import { ORDER_STATUSES, ORDER_STATUS_LABELS, ORDER_SOURCE_LABELS, type OrderRow, type OrderItemRow } from '../../lib/db-orders'

interface OrderDetailPageProps {
  user: AdminUser
  order: OrderRow
  items: OrderItemRow[]
  paymentLabels?: Record<string, string>
}

const FALLBACK_PAYMENT_LABELS: Record<string, string> = {
  cod: 'COD',
  bank_transfer: 'Chuyển khoản'
}

export const OrderDetailPage: FC<OrderDetailPageProps> = ({ user, order, items, paymentLabels = {} }) => {
  const paymentLabel = paymentLabels[order.payment_method] || FALLBACK_PAYMENT_LABELS[order.payment_method] || order.payment_method
  const isPaid = order.payment_method !== 'cod'

  return (
    <AdminLayout title="Chi tiết đơn hàng" activePath="/admin/don-hang" user={user}>
      <a href="/admin/don-hang" class="admin-panel-link" style="display:inline-flex;margin-bottom:1rem;">
        <i class="fas fa-arrow-left mr-1"></i>Quay lại danh sách đơn hàng
      </a>

      <div class="order-detail-grid">
        {/* ==================== Cột trái: thông tin đơn + sản phẩm ==================== */}
        <div>
          <div class="admin-panel">
            <div class="admin-panel-header">
              <span><i class="fas fa-receipt mr-2" style="color:#66a530;"></i>Đơn hàng {order.order_code}</span>
              <span class={`status-pill status-${order.status}`}>{ORDER_STATUS_LABELS[order.status as keyof typeof ORDER_STATUS_LABELS] || order.status}</span>
            </div>
            <div class="admin-panel-body">
              <div class="order-info-grid">
                <div>
                  <div class="order-info-label">Khách hàng</div>
                  <div class="order-info-value">{order.customer_name}</div>
                </div>
                <div>
                  <div class="order-info-label">Số điện thoại</div>
                  <div class="order-info-value"><i class="fas fa-phone mr-1" style="color:#9ca3af;"></i>{order.phone}</div>
                </div>
                {order.email ? (
                  <div>
                    <div class="order-info-label">Email</div>
                    <div class="order-info-value"><i class="fas fa-envelope mr-1" style="color:#9ca3af;"></i>{order.email}</div>
                  </div>
                ) : null}
                <div>
                  <div class="order-info-label">Ngày đặt</div>
                  <div class="order-info-value">{order.created_at}</div>
                </div>
                <div class="order-info-full">
                  <div class="order-info-label">Địa chỉ giao hàng</div>
                  <div class="order-info-value">{order.address}</div>
                </div>
                {order.note ? (
                  <div class="order-info-full">
                    <div class="order-info-label">Ghi chú</div>
                    <div class="order-info-value">{order.note}</div>
                  </div>
                ) : null}
                <div>
                  <div class="order-info-label">Thanh toán</div>
                  <div class="order-info-value">
                    <span class={`pm-badge ${isPaid ? 'pm-badge-paid' : ''}`}>{paymentLabel}</span>
                  </div>
                </div>
                <div>
                  <div class="order-info-label">Kênh đặt hàng</div>
                  <div class="order-info-value">{ORDER_SOURCE_LABELS[order.source || 'website'] || order.source}</div>
                </div>
              </div>
            </div>
          </div>

          <div class="admin-panel">
            <div class="admin-panel-header">
              <span><i class="fas fa-box-open mr-2" style="color:#66a530;"></i>Sản phẩm ({items.length})</span>
            </div>
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Sản phẩm</th>
                  <th>Đơn giá</th>
                  <th>Số lượng</th>
                  <th>Thành tiền</th>
                </tr>
              </thead>
              <tbody>
                {items.map((it) => (
                  <tr>
                    <td class="prod-name">{it.product_name}</td>
                    <td>{formatPrice(it.price)}</td>
                    <td>{it.quantity}</td>
                    <td><strong>{formatPrice(it.subtotal)}</strong></td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td colspan={3} style="text-align:right;font-weight:700;border-top:2px solid var(--border-soft);">Tổng cộng</td>
                  <td style="border-top:2px solid var(--border-soft);"><strong style="color:#2f7d32;font-size:1.05rem;">{formatPrice(order.total_amount)}</strong></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* ==================== Cột phải: đổi trạng thái + hành động ==================== */}
        <div>
          <div class="admin-side-card">
            <div class="admin-side-card-title"><i class="fas fa-flag mr-2" style="color:#66a530;"></i>Cập nhật trạng thái</div>
            <form method="post" action={`/admin/don-hang/${order.id}/trang-thai`}>
              <div class="admin-form-group">
                <select name="status" class="admin-filter-select" style="width:100%;">
                  {ORDER_STATUSES.map((s) => (
                    <option value={s} selected={s === order.status}>{ORDER_STATUS_LABELS[s]}</option>
                  ))}
                </select>
              </div>
              <button type="submit" class="admin-btn admin-btn-primary" style="width:100%;justify-content:center;">
                <i class="fas fa-check mr-1"></i>Lưu trạng thái
              </button>
            </form>
          </div>

          <div class="admin-side-card">
            <div class="admin-side-card-title"><i class="fas fa-phone mr-2" style="color:#66a530;"></i>Liên hệ khách hàng</div>
            <a href={`tel:${order.phone}`} class="admin-btn admin-btn-secondary" style="width:100%;justify-content:center;margin-bottom:0.6rem;">
              <i class="fas fa-phone mr-1"></i>Gọi {order.phone}
            </a>
            <a href={`/admin/khach-hang/${encodeURIComponent(order.phone)}`} class="admin-btn admin-btn-secondary" style="width:100%;justify-content:center;">
              <i class="fas fa-user mr-1"></i>Xem hồ sơ khách hàng
            </a>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
