import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import { formatPrice } from '../../lib/db-products'
import {
  PROMOTION_STATUSES,
  PROMOTION_STATUS_LABELS,
  PROMOTION_TYPE_LABELS,
  PROMOTION_TYPE_HINT,
  type PromotionWithStats,
  type PromotionsSummary,
  type PromotionStatus,
  type PromotionType
} from '../../lib/db-promotions'

interface PromotionsPageProps {
  user: AdminUser
  promotions: PromotionWithStats[]
  total: number
  page: number
  pageSize: number
  totalPages: number
  summary: PromotionsSummary
  featured: PromotionWithStats | null
  filters: { status: string; query: string }
  error?: string
}

const TAB_ITEMS: Array<{ key: string; label: string }> = [
  { key: '', label: 'Tất cả' },
  { key: 'dang_dien_ra', label: 'Đang diễn ra' },
  { key: 'sap_dien_ra', label: 'Sắp diễn ra' },
  { key: 'da_ket_thuc', label: 'Đã kết thúc' }
]

/** Màu badge riêng cho từng loại khuyến mãi — khớp bảng màu tokens sẵn có của dự án */
const TYPE_BADGE_CLASS: Record<string, string> = {
  freeship: 'promo-type-freeship',
  percent: 'promo-type-percent',
  amount: 'promo-type-amount',
  combo: 'promo-type-combo',
  points: 'promo-type-points'
}

function pct(cur: number, prev: number): { text: string; direction: 'up' | 'down' | 'flat' } {
  if (prev <= 0) {
    if (cur <= 0) return { text: '0%', direction: 'flat' }
    return { text: 'Mới', direction: 'up' }
  }
  const p = ((cur - prev) / prev) * 100
  const direction = p > 0.05 ? 'up' : p < -0.05 ? 'down' : 'flat'
  return { text: `${p > 0 ? '+' : ''}${p.toFixed(1)}%`, direction }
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

function valueLabel(p: { type: string; value: number }): string {
  if (p.type === 'percent' || p.type === 'combo') return `${p.value}%`
  if (p.type === 'amount') return formatPrice(p.value)
  return '—'
}

function dateVN(d: string): string {
  return (d || '').slice(0, 10).split('-').reverse().join('/')
}

export const PromotionsPage: FC<PromotionsPageProps> = ({
  user,
  promotions,
  total,
  page,
  pageSize,
  totalPages,
  summary,
  featured,
  filters,
  error
}) => {
  const revenueTrend = pct(summary.revenueThisMonth, summary.revenueLastMonth)
  const rangeStart = total === 0 ? 0 : (page - 1) * pageSize + 1
  const rangeEnd = Math.min(page * pageSize, total)
  const baseParams = { status: filters.status, q: filters.query, page_size: pageSize }
  const hasActiveFilters = !!filters.query

  return (
    <AdminLayout title="Khuyến mãi" activePath="/admin/khuyen-mai" user={user}>
      {/* ==================== Header trang ==================== */}
      <div class="admin-page-header">
        <div>
          <h1 class="admin-page-header-title">Quản lý khuyến mãi</h1>
          <p class="admin-page-header-sub">Tạo và theo dõi các chiến dịch khuyến mãi, mã giảm giá cho khách hàng.</p>
        </div>
      </div>

      {error ? <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>{error}</div> : null}

      {/* ==================== 5 KPI cards ==================== */}
      <div class="admin-kpi-grid promo-kpi-grid">
        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Tổng khuyến mãi</span>
            <span class="admin-kpi-icon icon-pink"><i class="fas fa-tags"></i></span>
          </div>
          <div class="admin-kpi-value">{summary.total.toLocaleString('vi-VN')}</div>
          <div class="admin-kpi-trend flat"><span class="admin-kpi-trend-note">Tất cả chiến dịch đã tạo</span></div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Đang diễn ra</span>
            <span class="admin-kpi-icon icon-green"><i class="fas fa-play"></i></span>
          </div>
          <div class="admin-kpi-value">{summary.dangDienRa.toLocaleString('vi-VN')}</div>
          <div class="admin-kpi-trend flat"><span class="admin-kpi-trend-note">Đang áp dụng cho khách</span></div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Sắp diễn ra</span>
            <span class="admin-kpi-icon icon-orange"><i class="fas fa-clock"></i></span>
          </div>
          <div class="admin-kpi-value">{summary.sapDienRa.toLocaleString('vi-VN')}</div>
          <div class="admin-kpi-trend flat"><span class="admin-kpi-trend-note">Chưa đến ngày bắt đầu</span></div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Đã kết thúc</span>
            <span class="admin-kpi-icon icon-gray"><i class="fas fa-stop"></i></span>
          </div>
          <div class="admin-kpi-value">{summary.daKetThuc.toLocaleString('vi-VN')}</div>
          <div class="admin-kpi-trend flat"><span class="admin-kpi-trend-note">Hết hạn hoặc đã tắt</span></div>
        </div>

        <div class="admin-kpi-card">
          <div class="admin-kpi-top">
            <span class="admin-kpi-label">Doanh thu từ KM</span>
            <span class="admin-kpi-icon icon-blue"><i class="fas fa-chart-line"></i></span>
          </div>
          <div class="admin-kpi-value">{formatPrice(summary.revenueFromPromotions)}</div>
          <div class={`admin-kpi-trend ${revenueTrend.direction}`}>
            <i class={`fas ${trendIcon(revenueTrend.direction)}`}></i>
            {revenueTrend.text} <span class="admin-kpi-trend-note">so với tháng trước</span>
          </div>
        </div>
      </div>

      {/* ==================== Tabs trạng thái + toolbar ==================== */}
      <div class="orders-toolbar">
        <div class="order-tabs">
          {TAB_ITEMS.map((tab) => (
            <a
              href={`/admin/khuyen-mai${buildQS({ ...baseParams, status: tab.key, page: 1 })}`}
              class={`order-tab ${filters.status === tab.key ? 'active' : ''}`}
            >
              {tab.label}
            </a>
          ))}
        </div>
        <div class="orders-toolbar-actions">
          <a href="/admin/khuyen-mai/them" class="admin-btn admin-btn-primary">
            <i class="fas fa-plus mr-1"></i>Tạo khuyến mãi
          </a>
          <a href={`/admin/khuyen-mai/xuat-file${buildQS(baseParams)}`} class="admin-btn admin-btn-secondary">
            <i class="fas fa-file-excel mr-1"></i>Xuất Excel
          </a>
        </div>
      </div>

      {/* ==================== Ô tìm kiếm ==================== */}
      <form method="get" action="/admin/khuyen-mai" class="admin-filter-bar" style="margin-bottom:1rem;">
        <input type="hidden" name="status" value={filters.status} />
        <div class="admin-filter-search">
          <i class="fas fa-search"></i>
          <input type="text" name="q" placeholder="Tìm kiếm khuyến mãi..." value={filters.query} />
        </div>
        <button type="submit" class="admin-btn admin-btn-secondary admin-btn-sm">
          <i class="fas fa-filter mr-1"></i>Lọc
        </button>
        {hasActiveFilters ? <a href={`/admin/khuyen-mai${buildQS({ status: filters.status })}`} class="admin-filter-clear">Xóa lọc</a> : null}
      </form>

      {/* ==================== Nội dung chính: bảng khuyến mãi + sidebar phải ==================== */}
      <div class="orders-main-grid">
        <div class="admin-panel" style="margin-bottom:0;">
          {promotions.length === 0 ? (
            <div class="empty-state">
              <i class="fas fa-tags"></i>
              {hasActiveFilters || filters.status ? 'Không tìm thấy khuyến mãi phù hợp' : 'Chưa có chiến dịch khuyến mãi nào'}
            </div>
          ) : (
            <div style="overflow-x:auto;">
              <table class="admin-table promo-table">
                <thead>
                  <tr>
                    <th style="width:2rem;"><input type="checkbox" /></th>
                    <th>Tên khuyến mãi</th>
                    <th>Loại</th>
                    <th>Giá trị</th>
                    <th>Thời gian</th>
                    <th>Áp dụng</th>
                    <th>Trạng thái</th>
                    <th>Doanh thu</th>
                    <th>Thao tác</th>
                  </tr>
                </thead>
                <tbody>
                  {promotions.map((p) => {
                    const rowTrend = pct(p.revenue_this_month, p.revenue_last_month)
                    const status = p.computed_status as PromotionStatus
                    return (
                      <tr>
                        <td><input type="checkbox" /></td>
                        <td>
                          <div class="promo-name-cell">
                            <span class={`promo-name-icon ${TYPE_BADGE_CLASS[p.type]}`}><i class="fas fa-tag"></i></span>
                            <div>
                              <div class="promo-name-main">{p.name}</div>
                              <div class="promo-name-code">Mã: {p.code}</div>
                            </div>
                          </div>
                        </td>
                        <td><span class={`promo-badge ${TYPE_BADGE_CLASS[p.type]}`}>{PROMOTION_TYPE_LABELS[p.type as PromotionType] || p.type}</span></td>
                        <td>{valueLabel(p)}</td>
                        <td style="white-space:nowrap;font-size:0.8rem;">
                          {dateVN(p.start_date)} - {dateVN(p.end_date)}
                        </td>
                        <td style="font-size:0.82rem;">{p.category_name || 'Tất cả sản phẩm'}</td>
                        <td><span class={`status-pill promo-status-${status}`}>{PROMOTION_STATUS_LABELS[status]}</span></td>
                        <td>
                          <div style="font-weight:700;color:#66a530;">{formatPrice(p.revenue)}</div>
                          <div class={`promo-row-trend ${rowTrend.direction}`}>
                            <i class={`fas ${trendIcon(rowTrend.direction)}`}></i> {rowTrend.text}
                          </div>
                        </td>
                        <td>
                          <div class="order-actions">
                            <a href={`/admin/khuyen-mai/${p.id}/sua`} class="order-action-btn" title="Sửa"><i class="fas fa-pen"></i></a>
                            <a href={`/admin/khuyen-mai?status=${filters.status}&view=${p.id}`} class="order-action-btn" title="Xem chi tiết"><i class="fas fa-eye"></i></a>
                            <form
                              method="post"
                              action={`/admin/khuyen-mai/${p.id}/xoa`}
                              style="display:inline;"
                              onsubmit="return confirm('Xóa khuyến mãi này? Chỉ có thể xóa khi mã chưa được khách sử dụng.')"
                            >
                              <button type="submit" class="order-action-btn" title="Xóa" style="border:none;" disabled={p.used_count > 0}>
                                <i class="fas fa-trash"></i>
                              </button>
                            </form>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}

          {total > 0 ? (
            <div class="orders-pagination">
              <span class="orders-pagination-info">
                Hiển thị {rangeStart}-{rangeEnd} của {total.toLocaleString('vi-VN')} khuyến mãi
              </span>
              <div class="orders-pagination-pages">
                <a href={`/admin/khuyen-mai${buildQS({ ...baseParams, page: Math.max(1, page - 1) })}`} class={`page-btn ${page <= 1 ? 'disabled' : ''}`}>
                  <i class="fas fa-chevron-left"></i>
                </a>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                  .map((p, idx, arr) => (
                    <>
                      {idx > 0 && p - arr[idx - 1] > 1 ? <span class="page-ellipsis">...</span> : null}
                      <a href={`/admin/khuyen-mai${buildQS({ ...baseParams, page: p })}`} class={`page-btn ${p === page ? 'active' : ''}`}>{p}</a>
                    </>
                  ))}
                <a href={`/admin/khuyen-mai${buildQS({ ...baseParams, page: Math.min(totalPages, page + 1) })}`} class={`page-btn ${page >= totalPages ? 'disabled' : ''}`}>
                  <i class="fas fa-chevron-right"></i>
                </a>
              </div>
              <form method="get" action="/admin/khuyen-mai" class="orders-pagesize-form">
                <input type="hidden" name="status" value={filters.status} />
                <input type="hidden" name="q" value={filters.query} />
                <select name="page_size" class="admin-filter-select" onchange="this.form.submit()">
                  {[10, 20, 50].map((n) => (
                    <option value={n} selected={pageSize === n}>{n}/trang</option>
                  ))}
                </select>
              </form>
            </div>
          ) : null}
        </div>

        {/* ------ Sidebar phải: Chi tiết khuyến mãi + Thống kê nhanh ------ */}
        <div class="orders-sidebar">
          {featured ? (
            <div class="admin-side-card promo-detail-card">
              <div class="admin-side-card-title"><i class="fas fa-circle-info mr-2" style="color:#66a530;"></i>Chi tiết khuyến mãi</div>
              <div class="promo-detail-banner">
                {featured.image ? <img src={featured.image} alt={featured.name} /> : <i class="fas fa-tags"></i>}
              </div>
              <span class={`promo-badge ${TYPE_BADGE_CLASS[featured.type]}`}>{PROMOTION_TYPE_LABELS[featured.type as PromotionType] || featured.type}</span>
              <div class="promo-detail-title">{featured.name}</div>
              <p class="promo-detail-hint">{PROMOTION_TYPE_HINT[featured.type as PromotionType]}</p>

              <div class="promo-detail-row"><span>Thời gian</span><strong>{dateVN(featured.start_date)} - {dateVN(featured.end_date)}</strong></div>
              <div class="promo-detail-row"><span>Áp dụng</span><strong>{featured.category_name || 'Tất cả sản phẩm'}</strong></div>
              <div class="promo-detail-row"><span>Điều kiện</span><strong>{featured.min_order_amount > 0 ? `Đơn từ ${formatPrice(featured.min_order_amount)}` : 'Không yêu cầu'}</strong></div>
              <div class="promo-detail-row"><span>Hình thức giảm</span><strong>{valueLabel(featured)}</strong></div>
              <div class="promo-detail-row promo-detail-code-row">
                <span>Mã khuyến mãi</span>
                <span class="promo-code-chip" id="promoDetailCode">{featured.code}</span>
              </div>
              <button type="button" class="admin-btn admin-btn-secondary" style="width:100%;justify-content:center;margin-top:0.4rem;" onclick="navigator.clipboard.writeText(document.getElementById('promoDetailCode').textContent).then(function(){alert('Đã sao chép mã: ' + document.getElementById('promoDetailCode').textContent)})">
                <i class="fas fa-copy mr-1"></i>Sao chép mã
              </button>

              <div class="promo-detail-stats">
                <div><span>Doanh thu</span><strong>{formatPrice(featured.revenue)}</strong></div>
                <div><span>Số lượt sử dụng</span><strong>{featured.used_count.toLocaleString('vi-VN')}</strong></div>
                <div><span>Số khách hàng</span><strong>{featured.customer_count.toLocaleString('vi-VN')}</strong></div>
              </div>

              <a href={`/admin/khuyen-mai/${featured.id}/sua`} class="admin-btn admin-btn-primary" style="width:100%;justify-content:center;margin-top:0.6rem;">
                <i class="fas fa-pen mr-1"></i>Chỉnh sửa
              </a>
            </div>
          ) : null}

          <div class="admin-side-card">
            <div class="admin-side-card-title"><i class="fas fa-bolt mr-2" style="color:#66a530;"></i>Thống kê nhanh</div>
            <div class="promo-quickstat-row"><span>Tổng chiến dịch</span><strong>{summary.total}</strong></div>
            <div class="promo-quickstat-row"><span>Đang diễn ra</span><strong style="color:#15803d;">{summary.dangDienRa}</strong></div>
            <div class="promo-quickstat-row"><span>Doanh thu tháng này</span><strong>{formatPrice(summary.revenueThisMonth)}</strong></div>
            <a href="/admin/bao-cao" class="admin-btn admin-btn-secondary" style="width:100%;justify-content:center;margin-top:0.9rem;">
              Xem báo cáo chi tiết
            </a>
          </div>
        </div>
      </div>
    </AdminLayout>
  )
}
