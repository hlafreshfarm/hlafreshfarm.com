import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { STOCK_TXN_ICONS, STOCK_TXN_LABELS, type StockTransactionRow, type StockTxnType } from '../../lib/db-inventory'

interface InventoryTransactionsPageProps {
  user: AdminUser
  /** Loại giao dịch của tab đang xem — quyết định tiêu đề trang, route active và nút "+ Thêm" */
  type: StockTxnType
  transactions: StockTransactionRow[]
  query: string
  message?: string | null
}

const TAB_ITEMS: Array<{ key: StockTxnType; label: string; href: string }> = [
  { key: 'nhap', label: 'Nhập kho', href: '/admin/kho-hang/nhap-kho' },
  { key: 'xuat', label: 'Xuất kho', href: '/admin/kho-hang/xuat-kho' },
  { key: 'kiemke', label: 'Kiểm kho', href: '/admin/kho-hang/kiem-kho' }
]

const TYPE_ADD_LABEL: Record<StockTxnType, string> = {
  nhap: '+ Nhập kho',
  xuat: '+ Xuất kho',
  kiemke: '+ Kiểm kho'
}

function formatDateVN(dt: string | null | undefined): { date: string; time: string } {
  if (!dt) return { date: '', time: '' }
  const [datePart, timePart] = dt.split(' ')
  const date = datePart ? datePart.split('-').reverse().join('/') : ''
  const time = timePart ? timePart.slice(0, 5) : ''
  return { date, time }
}

export const InventoryTransactionsPage: FC<InventoryTransactionsPageProps> = ({ user, type, transactions, query, message }) => {
  const addHref = `/admin/kho-hang/${type === 'nhap' ? 'nhap-kho' : type === 'xuat' ? 'xuat-kho' : 'kiem-kho'}/them`
  const currentHref = TAB_ITEMS.find((t) => t.key === type)!.href

  return (
    <AdminLayout title={STOCK_TXN_LABELS[type]} activePath="/admin/kho-hang" user={user}>
      <div class="admin-page-header">
        <div>
          <h2 class="admin-page-header-title">Quản lý kho hàng</h2>
          <p class="admin-page-header-sub">Lịch sử {STOCK_TXN_LABELS[type].toLowerCase()} — ghi nhận theo thời gian thực từ D1</p>
        </div>
        <a href={addHref} class="admin-btn admin-btn-primary">
          <i class="fas fa-plus mr-1"></i>{STOCK_TXN_LABELS[type]}
        </a>
      </div>

      {message ? (
        <div class="admin-form-error" style="background:#e8f5e9;color:#2f7d32;">
          <i class="fas fa-circle-check mr-1"></i>{message}
        </div>
      ) : null}

      <div class="order-tabs inventory-tabs">
        <a href="/admin/kho-hang" class="order-tab">Tồn kho</a>
        {TAB_ITEMS.map((t) => (
          <a href={t.href} class={`order-tab ${t.key === type ? 'active' : ''}`}>{t.label}</a>
        ))}
      </div>

      <div class="admin-panel">
        <div class="admin-filter-bar">
          <form method="get" action={currentHref} class="admin-filter-bar-form">
            <div class="admin-filter-search">
              <i class="fas fa-search"></i>
              <input type="text" name="q" placeholder="Tìm theo tên sản phẩm, mã SKU..." value={query} />
            </div>
            <button type="submit" class="admin-btn admin-btn-secondary"><i class="fas fa-search"></i></button>
            {query ? <a href={currentHref} class="admin-filter-clear">Xóa lọc</a> : null}
          </form>
        </div>

        {transactions.length === 0 ? (
          <div class="empty-state">
            <i class={`fas ${STOCK_TXN_ICONS[type]}`}></i>
            {query ? 'Không tìm thấy giao dịch phù hợp' : `Chưa có giao dịch ${STOCK_TXN_LABELS[type].toLowerCase()} nào`}
          </div>
        ) : (
          <div style="overflow-x:auto;">
            <table class="admin-table orders-table">
              <thead>
                <tr>
                  <th>Thời gian</th>
                  <th>Sản phẩm</th>
                  <th>SKU</th>
                  <th>Thay đổi</th>
                  <th>Tồn trước</th>
                  <th>Tồn sau</th>
                  <th>Ghi chú</th>
                  <th>Người thực hiện</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t) => {
                  const { date, time } = formatDateVN(t.created_at)
                  const unit = t.product_unit ? t.product_unit.split('/')[0].trim() : ''
                  const changeCls = t.quantity > 0 ? 'qty-ok' : t.quantity < 0 ? 'qty-danger' : ''
                  const changeText = `${t.quantity > 0 ? '+' : ''}${t.quantity.toLocaleString('vi-VN')} ${unit}`
                  return (
                    <tr>
                      <td style="white-space:nowrap;color:#6b7a68;font-size:0.82rem;">{date}<br />{time}</td>
                      <td>
                        <div class="prod-cell">
                          {t.product_image ? <img src={t.product_image} class="prod-thumb" alt={t.product_name} /> : null}
                          <div class="prod-name">{t.product_name}</div>
                        </div>
                      </td>
                      <td style="color:#6b7280;font-size:0.8rem;">{t.product_sku}</td>
                      <td><span class={changeCls}>{changeText}</span></td>
                      <td>{t.stock_before.toLocaleString('vi-VN')} {unit}</td>
                      <td style="font-weight:600;">{t.stock_after.toLocaleString('vi-VN')} {unit}</td>
                      <td style="max-width:220px;color:#6b7a68;font-size:0.82rem;">{t.note || '—'}</td>
                      <td>{t.created_by || '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}

        <div class="orders-pagination">
          <span class="orders-pagination-info">
            Hiển thị {transactions.length.toLocaleString('vi-VN')} giao dịch
          </span>
        </div>
      </div>
    </AdminLayout>
  )
}
