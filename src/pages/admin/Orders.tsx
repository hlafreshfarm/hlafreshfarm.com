import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice } from '../../lib/db-products'
import { ORDER_STATUSES, ORDER_STATUS_LABELS, type OrderRow, type OrderItemRow } from '../../lib/db-orders'

interface OrdersPageProps {
  user: AdminUser
  orders: OrderRow[]
  itemsByOrderId: Record<number, OrderItemRow[]>
  paymentLabels?: Record<string, string>
}

// Nhãn dự phòng cho các mã cũ (cod/bank_transfer) — chỉ dùng khi không tìm được tên trong D1
// (ví dụ đơn hàng cũ tham chiếu phương thức đã bị Admin xóa sau đó).
const FALLBACK_PAYMENT_LABELS: Record<string, string> = {
  cod: 'COD',
  bank_transfer: 'Chuyển khoản'
}

export const OrdersPage: FC<OrdersPageProps> = ({ user, orders, itemsByOrderId, paymentLabels = {} }) => {
  return (
    <AdminLayout title="Đơn hàng" activePath="/admin/don-hang" user={user}>
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span><i class="fas fa-receipt mr-2" style="color:#66a530;"></i>Danh sách đơn hàng ({orders.length})</span>
        </div>
        {orders.length === 0 ? (
          <div class="empty-state">
            <i class="fas fa-inbox"></i>
            Chưa có đơn hàng nào
          </div>
        ) : (
          <table class="admin-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
                <th>Sản phẩm</th>
                <th>Tổng tiền</th>
                <th>Thanh toán</th>
                <th>Trạng thái</th>
                <th>Ngày đặt</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => {
                const items = itemsByOrderId[order.id] || []
                return (
                  <tr>
                    <td><strong>{order.order_code}</strong></td>
                    <td>
                      <div style="font-weight:600;">{order.customer_name}</div>
                      <div style="font-size:0.78rem;color:#6b7280;">{order.phone}</div>
                      <div style="font-size:0.78rem;color:#6b7280;max-width:220px;">{order.address}</div>
                    </td>
                    <td>
                      {items.map((it) => (
                        <div style="font-size:0.8rem;margin-bottom:0.15rem;">{it.product_name} × {it.quantity}</div>
                      ))}
                    </td>
                    <td><strong style="color:#66a530;">{formatPrice(order.total_amount)}</strong></td>
                    <td><span class="pm-badge">{paymentLabels[order.payment_method] || FALLBACK_PAYMENT_LABELS[order.payment_method] || order.payment_method}</span></td>
                    <td>
                      <form method="post" action={`/admin/don-hang/${order.id}/trang-thai`}>
                        <select name="status" class="status-select" onchange="this.form.submit()">
                          {ORDER_STATUSES.map((s) => (
                            <option value={s} selected={s === order.status}>{ORDER_STATUS_LABELS[s]}</option>
                          ))}
                        </select>
                      </form>
                    </td>
                    <td style="font-size:0.8rem;color:#6b7280;white-space:nowrap;">{order.created_at}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  )
}
