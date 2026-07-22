import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice, type Product } from '../../lib/db-products'
import { STOCK_TXN_LABELS, type StockTxnType } from '../../lib/db-inventory'

interface InventoryFormProps {
  user: AdminUser
  /** Loại giao dịch đang tạo — quyết định tiêu đề, nhãn số lượng và hành vi tính toán */
  type: StockTxnType
  products: Product[]
  /** Sản phẩm được chọn sẵn khi bấm nút thao tác nhanh từ bảng tồn kho (?product_id=) */
  selectedProductId?: number
  error?: string
}

const TYPE_META: Record<StockTxnType, { icon: string; color: string; verb: string; qtyLabel: string; qtyHint: string; submitLabel: string }> = {
  nhap: {
    icon: 'fa-arrow-down',
    color: '#4caf50',
    verb: 'Nhập kho',
    qtyLabel: 'Số lượng nhập *',
    qtyHint: 'Số lượng hàng nhận về sẽ được CỘNG vào tồn kho hiện tại của sản phẩm.',
    submitLabel: 'Ghi nhận nhập kho'
  },
  xuat: {
    icon: 'fa-arrow-up',
    color: '#ef4444',
    verb: 'Xuất kho',
    qtyLabel: 'Số lượng xuất *',
    qtyHint: 'Số lượng hàng xuất (bán trực tiếp tại xưởng, hư hỏng, hủy...) sẽ được TRỪ khỏi tồn kho hiện tại.',
    submitLabel: 'Ghi nhận xuất kho'
  },
  kiemke: {
    icon: 'fa-clipboard-check',
    color: '#3b82f6',
    verb: 'Kiểm kho',
    qtyLabel: 'Số lượng thực tế đếm được *',
    qtyHint: 'Nhập đúng số lượng đếm được thực tế tại kho — hệ thống sẽ tự tính chênh lệch so với số tồn hiện tại.',
    submitLabel: 'Cập nhật số liệu kiểm kho'
  }
}

export const InventoryFormPage: FC<InventoryFormProps> = ({ user, type, products, selectedProductId, error }) => {
  const meta = TYPE_META[type]
  const action = `/admin/kho-hang/${type === 'nhap' ? 'nhap-kho' : type === 'xuat' ? 'xuat-kho' : 'kiem-kho'}/them`
  const backHref = `/admin/kho-hang/${type === 'nhap' ? 'nhap-kho' : type === 'xuat' ? 'xuat-kho' : 'kiem-kho'}`

  return (
    <AdminLayout title={meta.verb} activePath="/admin/kho-hang" user={user}>
      <div class="admin-panel" style="max-width:640px;">
        <div class="admin-panel-header">
          <span>
            <i class={`fas ${meta.icon} mr-2`} style={`color:${meta.color};`}></i>
            {meta.verb} sản phẩm
          </span>
          <a href={backHref} class="admin-btn admin-btn-secondary admin-btn-sm">
            <i class="fas fa-arrow-left mr-1"></i>Quay lại
          </a>
        </div>
        <div style="padding:1.5rem;">
          {error ? <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>{error}</div> : null}

          <form method="post" action={action}>
            <div class="admin-form-grid">
              <div class="admin-form-group admin-form-grid-full">
                <label>Sản phẩm *</label>
                <select name="product_id" id="inv-product-select" required onchange="updateInvStockHint()">
                  <option value="">-- Chọn sản phẩm --</option>
                  {products.map((p) => (
                    <option
                      value={p.id}
                      selected={selectedProductId === p.id}
                      data-stock={p.stock_quantity}
                      data-unit={p.unit ? p.unit.split('/')[0].trim() : ''}
                    >
                      {p.name} (SKU: {p.sku}) — Tồn: {p.stock_quantity.toLocaleString('vi-VN')} {p.unit ? p.unit.split('/')[0].trim() : ''}
                    </option>
                  ))}
                </select>
                <div id="inv-stock-hint" style="font-size:0.8rem;color:#6b7a68;margin-top:0.35rem;"></div>
              </div>

              <div class="admin-form-group">
                <label>{meta.qtyLabel}</label>
                <input type="number" name="qty" id="inv-qty-input" min="0" step="1" required placeholder="0" />
              </div>

              <div class="admin-form-group">
                <label>Người thực hiện</label>
                <input type="text" name="created_by" value={user.full_name || user.username} />
              </div>

              <div class="admin-form-group admin-form-grid-full">
                <label>Ghi chú {type === 'nhap' ? '(ví dụ: nhập từ xưởng sản xuất...)' : type === 'xuat' ? '(ví dụ: bán trực tiếp tại xưởng, hàng hỏng...)' : '(ví dụ: kiểm kho định kỳ cuối tháng...)'}</label>
                <textarea name="note" rows={2} placeholder="Không bắt buộc"></textarea>
              </div>
            </div>

            <div style="margin-top:0.75rem;padding:0.75rem 1rem;background:#f6f9f4;border-radius:0.6rem;font-size:0.82rem;color:#6b7a68;">
              <i class="fas fa-circle-info mr-1"></i>
              {meta.qtyHint}
            </div>

            <div style="margin-top:1.5rem;display:flex;gap:0.75rem;">
              <button type="submit" class="admin-btn admin-btn-primary">
                <i class="fas fa-save mr-1"></i>{meta.submitLabel}
              </button>
              <a href={backHref} class="admin-btn admin-btn-secondary">Hủy</a>
            </div>
          </form>
        </div>
      </div>

      <script
        dangerouslySetInnerHTML={{
          __html: `
            function updateInvStockHint() {
              var sel = document.getElementById('inv-product-select');
              var hint = document.getElementById('inv-stock-hint');
              if (!sel || !hint) return;
              var opt = sel.options[sel.selectedIndex];
              if (!opt || !opt.value) { hint.textContent = ''; return; }
              var stock = opt.getAttribute('data-stock') || '0';
              var unit = opt.getAttribute('data-unit') || '';
              hint.innerHTML = 'Tồn kho hiện tại: <strong>' + stock + ' ' + unit + '</strong>';
            }
            document.addEventListener('DOMContentLoaded', updateInvStockHint);
          `
        }}
      ></script>
    </AdminLayout>
  )
}
