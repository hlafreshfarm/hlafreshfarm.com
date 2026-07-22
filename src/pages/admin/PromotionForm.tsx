import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import type { Category } from '../../lib/db-products'
import { PROMOTION_TYPES, PROMOTION_TYPE_LABELS, PROMOTION_TYPE_HINT, type PromotionRow, type PromotionType } from '../../lib/db-promotions'

interface PromotionFormPageProps {
  user: AdminUser
  categories: Category[]
  promotion?: PromotionRow | null
  error?: string
}

export const PromotionFormPage: FC<PromotionFormPageProps> = ({ user, categories, promotion, error }) => {
  const isEdit = !!promotion
  const action = isEdit ? `/admin/khuyen-mai/${promotion!.id}/sua` : '/admin/khuyen-mai/them'

  return (
    <AdminLayout title={isEdit ? 'Sửa khuyến mãi' : 'Tạo khuyến mãi'} activePath="/admin/khuyen-mai" user={user}>
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span>
            <i class="fas fa-tags mr-2" style="color:#66a530;"></i>
            {isEdit ? `Sửa khuyến mãi: ${promotion!.name}` : 'Tạo chiến dịch khuyến mãi mới'}
          </span>
          <a href="/admin/khuyen-mai" class="admin-btn admin-btn-secondary admin-btn-sm">
            <i class="fas fa-arrow-left mr-1"></i>Quay lại
          </a>
        </div>
        <div style="padding:1.5rem;">
          {error ? <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>{error}</div> : null}

          <form method="post" action={action} id="promoForm">
            <div class="admin-form-grid">
              <div class="admin-form-group admin-form-grid-full">
                <label>Tên khuyến mãi *</label>
                <input type="text" name="name" required value={promotion?.name || ''} placeholder="Ví dụ: Giảm 15% Nhang Thơm" />
              </div>

              <div class="admin-form-group">
                <label>
                  Mã khuyến mãi (code) *{' '}
                  {isEdit ? null : <span style="font-weight:400;color:#9ca3af;">— để trống sẽ tự sinh từ tên</span>}
                </label>
                {isEdit ? (
                  <>
                    <input type="text" value={promotion!.code} disabled style="background:#f3f4f6;color:#6b7280;" />
                    <input type="hidden" name="code" value={promotion!.code} />
                    <div style="font-size:0.75rem;color:#9ca3af;margin-top:0.25rem;">Không thể đổi mã sau khi tạo vì đã gắn với lịch sử đơn hàng.</div>
                  </>
                ) : (
                  <input type="text" name="code" id="promoCodeInput" placeholder="FREESHIP300" style="text-transform:uppercase;" />
                )}
              </div>

              <div class="admin-form-group">
                <label>Loại khuyến mãi *</label>
                <select name="type" id="promoTypeSelect" required>
                  {PROMOTION_TYPES.map((t) => (
                    <option value={t} selected={promotion ? promotion.type === t : t === 'percent'}>{PROMOTION_TYPE_LABELS[t]}</option>
                  ))}
                </select>
                <div style="font-size:0.75rem;color:#9ca3af;margin-top:0.25rem;" id="promoTypeHint">
                  {PROMOTION_TYPE_HINT[(promotion?.type as PromotionType) || 'percent']}
                </div>
              </div>

              <div class="admin-form-group" id="promoValueGroup">
                <label id="promoValueLabel">Giá trị giảm (%)</label>
                <input type="number" name="value" min="0" step="0.1" value={promotion?.value ?? 0} />
              </div>

              <div class="admin-form-group">
                <label>Giới hạn giảm tối đa (VNĐ, không bắt buộc)</label>
                <input type="number" name="max_discount_amount" min="0" value={promotion?.max_discount_amount ?? ''} placeholder="Bỏ trống = không giới hạn" />
              </div>

              <div class="admin-form-group">
                <label>Đơn hàng tối thiểu (VNĐ)</label>
                <input type="number" name="min_order_amount" min="0" value={promotion?.min_order_amount ?? 0} />
              </div>

              <div class="admin-form-group">
                <label>Áp dụng cho danh mục</label>
                <select name="applies_to_category_id">
                  <option value="" selected={!promotion?.applies_to_category_id}>Tất cả sản phẩm</option>
                  {categories.map((c) => (
                    <option value={c.id} selected={promotion?.applies_to_category_id === c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div class="admin-form-group">
                <label>Ngày bắt đầu *</label>
                <input type="date" name="start_date" required value={promotion?.start_date?.slice(0, 10) || ''} />
              </div>

              <div class="admin-form-group">
                <label>Ngày kết thúc *</label>
                <input type="date" name="end_date" required value={promotion?.end_date?.slice(0, 10) || ''} />
              </div>

              <div class="admin-form-group">
                <label>Giới hạn số lượt sử dụng (không bắt buộc)</label>
                <input type="number" name="usage_limit" min="0" value={promotion?.usage_limit ?? ''} placeholder="Bỏ trống = không giới hạn" />
              </div>

              <div class="admin-form-group admin-form-grid-full">
                <label>Ảnh banner (không bắt buộc)</label>
                <input type="text" name="image" value={promotion?.image || ''} placeholder="/static/images/ten-anh.webp" />
              </div>

              <div class="admin-form-group admin-form-grid-full">
                <label>Mô tả ngắn (không bắt buộc)</label>
                <textarea name="description" rows={2} placeholder="Ví dụ: Giảm 15% cho toàn bộ sản phẩm Nhang Thơm">{promotion?.description || ''}</textarea>
              </div>

              <div class="admin-form-group admin-form-grid-full admin-checkbox-row">
                <input type="checkbox" name="is_active" id="is_active" checked={promotion ? !!promotion.is_active : true} />
                <label for="is_active" style="margin-bottom:0;">Kích hoạt khuyến mãi này (khách có thể áp dụng ngay khi đến thời gian hiệu lực)</label>
              </div>
            </div>

            <div style="margin-top:1.5rem;display:flex;gap:0.75rem;">
              <button type="submit" class="admin-btn admin-btn-primary">
                <i class="fas fa-save mr-1"></i>{isEdit ? 'Lưu thay đổi' : 'Tạo khuyến mãi'}
              </button>
              <a href="/admin/khuyen-mai" class="admin-btn admin-btn-secondary">Hủy</a>
            </div>
          </form>
        </div>
      </div>

      <script
        dangerouslySetInnerHTML={{
          __html: `
            (function () {
              var TYPE_LABELS = ${JSON.stringify(PROMOTION_TYPE_HINT)};
              var typeSelect = document.getElementById('promoTypeSelect');
              var valueGroup = document.getElementById('promoValueGroup');
              var valueLabel = document.getElementById('promoValueLabel');
              var hintEl = document.getElementById('promoTypeHint');
              var codeInput = document.getElementById('promoCodeInput');
              var nameInput = document.querySelector('input[name="name"]');

              function updateForType() {
                var t = typeSelect.value;
                hintEl.textContent = TYPE_LABELS[t] || '';
                if (t === 'freeship' || t === 'points') {
                  valueGroup.style.display = 'none';
                } else {
                  valueGroup.style.display = '';
                  valueLabel.textContent = (t === 'percent' || t === 'combo') ? 'Giá trị giảm (%)' : 'Giá trị giảm (VNĐ)';
                }
              }
              typeSelect.addEventListener('change', updateForType);
              updateForType();

              if (codeInput) {
                codeInput.addEventListener('input', function () {
                  codeInput.value = codeInput.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
                });
              }
            })();
          `
        }}
      ></script>
    </AdminLayout>
  )
}
