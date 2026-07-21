import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import type { Product } from '../../lib/db-products'
import type { PaymentMethod } from '../../lib/db-payment-methods'
import { ORDER_STATUSES, ORDER_STATUS_LABELS } from '../../lib/db-orders'

interface OrderFormPageProps {
  user: AdminUser
  products: Product[]
  paymentMethods: PaymentMethod[]
  error?: string
}

/** Trang "Tạo đơn hàng" thủ công cho Admin/Nhân viên — dùng khi khách gọi điện/đặt hàng tại quầy,
 * không qua form đặt hàng trên website. Chọn sản phẩm có sẵn trong D1, tự tính tổng tiền bằng JS. */
export const OrderFormPage: FC<OrderFormPageProps> = ({ user, products, paymentMethods, error }) => {
  return (
    <AdminLayout title="Tạo đơn hàng" activePath="/admin/don-hang" user={user}>
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span><i class="fas fa-cart-plus mr-2" style="color:#66a530;"></i>Tạo đơn hàng mới (tại quầy / qua điện thoại)</span>
          <a href="/admin/don-hang" class="admin-btn admin-btn-secondary admin-btn-sm">
            <i class="fas fa-arrow-left mr-1"></i>Quay lại
          </a>
        </div>
        <div style="padding:1.5rem;">
          {error ? <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>{error}</div> : null}

          <form method="post" action="/admin/don-hang/tao-moi" id="manualOrderForm">
            <div class="admin-form-grid">
              <div class="admin-form-group">
                <label>Tên khách hàng *</label>
                <input type="text" name="customer_name" required placeholder="Nguyễn Văn An" />
              </div>
              <div class="admin-form-group">
                <label>Số điện thoại *</label>
                <input type="text" name="phone" required placeholder="09xxxxxxxx" />
              </div>
              <div class="admin-form-group">
                <label>Email (không bắt buộc)</label>
                <input type="email" name="email" placeholder="khachhang@email.com" />
              </div>
              <div class="admin-form-group">
                <label>Phương thức thanh toán *</label>
                <select name="payment_method" required>
                  {paymentMethods.map((m) => (
                    <option value={m.code}>{m.name}</option>
                  ))}
                </select>
              </div>
              <div class="admin-form-group admin-form-grid-full">
                <label>Địa chỉ giao hàng *</label>
                <input type="text" name="address" required placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành" />
              </div>
              <div class="admin-form-group admin-form-grid-full">
                <label>Ghi chú (không bắt buộc)</label>
                <textarea name="note" rows={2} placeholder="Ví dụ: Giao giờ hành chính, gọi trước khi đến..."></textarea>
              </div>
              <div class="admin-form-group">
                <label>Trạng thái ban đầu</label>
                <select name="status">
                  {ORDER_STATUSES.filter((s) => s !== 'huy').map((s) => (
                    <option value={s} selected={s === 'moi'}>{ORDER_STATUS_LABELS[s]}</option>
                  ))}
                </select>
              </div>
            </div>

            <div style="margin-top:1.5rem;">
              <div class="admin-side-card-title" style="margin-bottom:0.75rem;">
                <i class="fas fa-box-open mr-2" style="color:#66a530;"></i>Sản phẩm trong đơn *
              </div>
              <div id="orderItemsRows"></div>
              <button type="button" id="addOrderItemBtn" class="admin-btn admin-btn-secondary admin-btn-sm" style="margin-top:0.5rem;">
                <i class="fas fa-plus mr-1"></i>Thêm sản phẩm
              </button>
            </div>

            <div class="order-form-total">
              Tổng cộng: <strong id="orderFormTotal">0đ</strong>
            </div>

            <button type="submit" class="admin-btn admin-btn-primary" style="margin-top:1.25rem;">
              <i class="fas fa-check mr-1"></i>Tạo đơn hàng
            </button>
          </form>
        </div>
      </div>

      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function () {
              var PRODUCTS = ${JSON.stringify(products.map((p) => ({ sku: p.sku, name: p.name, price: p.price_sale, unit: p.unit || '' })))};
              var rowsEl = document.getElementById('orderItemsRows');
              var totalEl = document.getElementById('orderFormTotal');
              var rowIndex = 0;

              function formatPrice(v) { return Number(v || 0).toLocaleString('vi-VN') + 'đ'; }

              function recalcTotal() {
                var total = 0;
                rowsEl.querySelectorAll('.order-item-row').forEach(function (row) {
                  var sku = row.querySelector('.oi-select').value;
                  var qty = Number(row.querySelector('.oi-qty').value || 0);
                  var product = PRODUCTS.filter(function (p) { return p.sku === sku; })[0];
                  var price = product ? product.price : 0;
                  var subtotal = price * qty;
                  row.querySelector('.oi-subtotal').textContent = formatPrice(subtotal);
                  total += subtotal;
                });
                totalEl.textContent = formatPrice(total);
              }

              function addRow() {
                if (PRODUCTS.length === 0) return;
                var idx = rowIndex++;
                var row = document.createElement('div');
                row.className = 'order-item-row';
                var options = PRODUCTS.map(function (p) {
                  return '<option value="' + p.sku + '">' + p.name + ' (' + formatPrice(p.price) + (p.unit ? ' / ' + p.unit : '') + ')</option>';
                }).join('');
                row.innerHTML =
                  '<select class="oi-select" name="item_sku_' + idx + '">' + options + '</select>' +
                  '<input class="oi-qty" type="number" name="item_qty_' + idx + '" min="1" value="1" />' +
                  '<span class="oi-subtotal">0đ</span>' +
                  '<button type="button" class="admin-btn admin-btn-danger admin-btn-sm oi-remove"><i class="fas fa-trash"></i></button>';
                rowsEl.appendChild(row);
                row.querySelector('.oi-select').addEventListener('change', recalcTotal);
                row.querySelector('.oi-qty').addEventListener('input', recalcTotal);
                row.querySelector('.oi-remove').addEventListener('click', function () {
                  row.remove();
                  recalcTotal();
                });
                recalcTotal();
              }

              document.getElementById('addOrderItemBtn').addEventListener('click', addRow);
              addRow();

              document.getElementById('manualOrderForm').addEventListener('submit', function (e) {
                if (rowsEl.querySelectorAll('.order-item-row').length === 0) {
                  e.preventDefault();
                  alert('Vui lòng thêm ít nhất 1 sản phẩm vào đơn hàng.');
                }
              });
            })();
          `
        }}
      ></script>
    </AdminLayout>
  )
}
