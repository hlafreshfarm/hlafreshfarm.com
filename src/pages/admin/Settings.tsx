import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import type { SettingsMap } from '../../lib/db-settings'
import type { StaffUser } from '../../lib/db-staff'

export type SettingsTab =
  | 'thong-tin-chung'
  | 'cua-hang'
  | 'thanh-toan'
  | 'van-chuyen'
  | 'email-thong-bao'
  | 'phan-quyen'
  | 'nhat-ky'

export interface ActivityItem {
  type: 'order' | 'stock'
  icon: string
  iconClass: string
  text: string
  time: string
}

interface SettingsPageProps {
  user: AdminUser
  settings: SettingsMap
  activeTab: SettingsTab
  staffList?: StaffUser[]
  activity?: ActivityItem[]

  // Thông tin chung (kinh doanh)
  bizSuccess?: string
  bizError?: string
  // Bảo mật — đổi mật khẩu xử lý ở trang riêng /admin/cai-dat/doi-mat-khau

  // Cửa hàng
  storeSuccess?: string
  storeError?: string
  socialSuccess?: string
  socialError?: string

  // Vận chuyển
  shippingSuccess?: string
  shippingError?: string

  // Email & Thông báo (giữ nguyên từ v2.1)
  success?: string
  error?: string
  testResult?: { sent: boolean; error?: string }
  telegramSuccess?: string
  telegramError?: string
  telegramTestResult?: { sent: boolean; error?: string }
}

/** Ẩn phần giữa của API key khi hiển thị, chỉ để lộ vài ký tự đầu/cuối để xác nhận đã lưu key nào */
function maskApiKey(key: string): string {
  if (!key) return ''
  if (key.length <= 8) return '••••••••'
  return `${key.slice(0, 6)}${'•'.repeat(Math.max(4, key.length - 10))}${key.slice(-4)}`
}

const TABS: Array<{ key: SettingsTab; label: string; icon: string }> = [
  { key: 'thong-tin-chung', label: 'Thông tin chung', icon: 'fa-sliders' },
  { key: 'cua-hang', label: 'Cửa hàng', icon: 'fa-store' },
  { key: 'thanh-toan', label: 'Thanh toán', icon: 'fa-credit-card' },
  { key: 'van-chuyen', label: 'Vận chuyển', icon: 'fa-truck' },
  { key: 'email-thong-bao', label: 'Email & Thông báo', icon: 'fa-bell' },
  { key: 'phan-quyen', label: 'Phân quyền', icon: 'fa-user-shield' },
  { key: 'nhat-ky', label: 'Nhật ký hoạt động', icon: 'fa-clock-rotate-left' }
]

const SuccessBanner: FC<{ text?: string }> = ({ text }) =>
  text ? (
    <div class="admin-form-error" style="background:#f0fdf4;color:#166534;">
      <i class="fas fa-check-circle mr-1"></i>{text}
    </div>
  ) : null

const ErrorBanner: FC<{ text?: string }> = ({ text }) =>
  text ? (
    <div class="admin-form-error">
      <i class="fas fa-exclamation-circle mr-1"></i>{text}
    </div>
  ) : null

export const SettingsPage: FC<SettingsPageProps> = (props) => {
  const { user, settings, activeTab } = props
  const hasKey = !!settings.resend_api_key
  const hasTelegram = !!settings.telegram_bot_token && !!settings.telegram_chat_id

  return (
    <AdminLayout title="Cài đặt" activePath="/admin/cai-dat" user={user}>
      <nav class="settings-tabs" aria-label="Các nhóm cài đặt">
        {TABS.map((t) => (
          <a href={`/admin/cai-dat?tab=${t.key}`} class={`settings-tab ${activeTab === t.key ? 'active' : ''}`}>
            <i class={`fas ${t.icon}`}></i>
            <span>{t.label}</span>
          </a>
        ))}
      </nav>

      {activeTab === 'thong-tin-chung' ? <ThongTinChungTab {...props} /> : null}
      {activeTab === 'cua-hang' ? <CuaHangTab {...props} /> : null}
      {activeTab === 'thanh-toan' ? <ThanhToanTab /> : null}
      {activeTab === 'van-chuyen' ? <VanChuyenTab {...props} /> : null}
      {activeTab === 'email-thong-bao' ? <EmailThongBaoTab {...props} hasKey={hasKey} hasTelegram={hasTelegram} /> : null}
      {activeTab === 'phan-quyen' ? <PhanQuyenTab {...props} /> : null}
      {activeTab === 'nhat-ky' ? <NhatKyTab {...props} /> : null}
    </AdminLayout>
  )
}

// ==================== Tab "Thông tin chung": Cài đặt kinh doanh + Bảo mật tài khoản ====================
// Thích ứng: ảnh tham chiếu gán panel "Thông tin cửa hàng"/"Mạng xã hội" VÀO CHÍNH tab "Thông tin
// chung" trong khi tab bar lại có RIÊNG 1 tab "Cửa hàng" khác — 2 tab trùng nội dung trong ảnh gốc.
// Quyết định: tách rõ theo đúng TÊN tab để không trùng lặp — "Thông tin chung" giữ Cài đặt kinh
// doanh (tiền tệ/ngày/ngôn ngữ/múi giờ + 4 công tắc) và Bảo mật tài khoản (đúng như ảnh, cột phải);
// "Cửa hàng" giữ Thông tin cửa hàng + Mạng xã hội (đúng như ảnh, cột trái) — không thiếu panel nào
// so với ảnh gốc, chỉ đổi tab chứa cho hợp lý về ngữ nghĩa.
const ThongTinChungTab: FC<SettingsPageProps> = ({ settings, bizSuccess, bizError, user }) => {
  return (
    <div class="settings-grid">
      <div class="settings-main">
        <div class="admin-panel">
          <div class="admin-panel-header">
            <span><i class="fas fa-sliders mr-2" style="color:#66a530;"></i>Cài đặt kinh doanh</span>
          </div>
          <div class="admin-panel-body">
            <SuccessBanner text={bizSuccess} />
            <ErrorBanner text={bizError} />
            <p style="color:#6b7280;font-size:0.85rem;margin-bottom:1.25rem;">
              Các tuỳ chọn hiển thị chung cho website. <strong>Lưu ý</strong>: website hiện chỉ vận hành
              bằng VNĐ / tiếng Việt / múi giờ Việt Nam — đổi các mục dưới đây chỉ lưu lại lựa chọn, chưa
              kích hoạt hệ thống đa tiền tệ/đa ngôn ngữ thật phía sau.
            </p>
            <form method="post" action="/admin/cai-dat/thong-tin-chung">
              <div class="admin-form-grid">
                <div class="admin-form-group">
                  <label>Đơn vị tiền tệ</label>
                  <select name="biz_currency">
                    <option value="VND" selected={settings.biz_currency === 'VND'}>VND (đ)</option>
                  </select>
                </div>
                <div class="admin-form-group">
                  <label>Định dạng ngày</label>
                  <select name="biz_date_format">
                    <option value="DD/MM/YYYY" selected={settings.biz_date_format === 'DD/MM/YYYY'}>DD/MM/YYYY</option>
                  </select>
                </div>
                <div class="admin-form-group">
                  <label>Ngôn ngữ</label>
                  <select name="biz_language">
                    <option value="vi" selected={settings.biz_language === 'vi'}>Tiếng Việt</option>
                  </select>
                </div>
                <div class="admin-form-group">
                  <label>Múi giờ</label>
                  <select name="biz_timezone">
                    <option value="Asia/Ho_Chi_Minh" selected={settings.biz_timezone === 'Asia/Ho_Chi_Minh'}>(GMT+7) Asia/Ho_Chi_Minh</option>
                  </select>
                </div>
              </div>

              <div style="margin-top:0.75rem;">
                <ToggleRow
                  name="biz_show_stock"
                  checked={settings.biz_show_stock === '1'}
                  label="Hiển thị tồn kho"
                  desc="Hiển thị số lượng tồn kho trên website"
                />
                <ToggleRow
                  name="biz_allow_out_of_stock_order"
                  checked={settings.biz_allow_out_of_stock_order === '1'}
                  label="Cho phép đặt hàng khi hết hàng"
                  desc="Khách vẫn đặt được sản phẩm dù đã hết tồn kho"
                />
                <ToggleRow
                  name="biz_auto_confirm_order"
                  checked={settings.biz_auto_confirm_order === '1'}
                  label="Tự động xác nhận đơn hàng"
                  desc="Tự động chuyển trạng thái đơn sang “Đang xử lý” ngay khi đặt (bỏ qua bước duyệt “Mới”)"
                />
                <ToggleRow
                  name="biz_enable_reviews"
                  checked={settings.biz_enable_reviews === '1'}
                  label="Bật đánh giá sản phẩm"
                  desc="Cho phép khách đánh giá sản phẩm — tính năng đang phát triển, bật ở đây chỉ lưu lựa chọn"
                />
              </div>

              <div style="margin-top:1.25rem;">
                <button type="submit" class="admin-btn admin-btn-primary">
                  <i class="fas fa-save mr-1"></i>Lưu thay đổi
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <div class="settings-sidebar">
        <div class="admin-side-card">
          <span class="admin-side-card-title">Bảo mật tài khoản</span>

          <a href="/admin/cai-dat/doi-mat-khau" class="settings-security-row">
            <span class="settings-security-icon"><i class="fas fa-key"></i></span>
            <span class="settings-security-main">
              <span class="settings-security-label">Đổi mật khẩu</span>
              <span class="settings-security-desc">Cập nhật mật khẩu cho tài khoản {user.role === 'admin' ? 'quản trị' : 'nhân viên'}</span>
            </span>
            <i class="fas fa-chevron-right settings-security-chevron"></i>
          </a>

          <span class="settings-security-row" style="cursor:default;">
            <span class="settings-security-icon"><i class="fas fa-shield-halved"></i></span>
            <span class="settings-security-main">
              <span class="settings-security-label">
                Xác thực 2 lớp (2FA)
                <span class="settings-security-badge badge-soon">Sắp có</span>
              </span>
              <span class="settings-security-desc">Tăng cường bảo mật cho tài khoản của bạn — hạ tầng 2FA chưa được xây, chưa bật được ở phiên bản này</span>
            </span>
          </span>

          <a href="/admin/cai-dat/phien-dang-nhap" class="settings-security-row">
            <span class="settings-security-icon"><i class="fas fa-desktop"></i></span>
            <span class="settings-security-main">
              <span class="settings-security-label">Phiên đăng nhập</span>
              <span class="settings-security-desc">Quản lý các phiên đang đăng nhập của tài khoản này</span>
            </span>
            <i class="fas fa-chevron-right settings-security-chevron"></i>
          </a>

          <span class="settings-danger-row" style="cursor:default;">
            <span class="settings-security-icon"><i class="fas fa-trash"></i></span>
            <span class="settings-security-main">
              <span class="settings-security-label">Xóa tài khoản</span>
              <span class="settings-security-desc">Chưa hỗ trợ tự xoá tài khoản đang đăng nhập — vui lòng nhờ 1 Quản trị viên khác xoá giúp tại trang “Nhân viên” để tránh mất quyền truy cập giữa chừng.</span>
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}

const ToggleRow: FC<{ name: string; checked: boolean; label: string; desc: string }> = ({ name, checked, label, desc }) => (
  <div class="settings-toggle-row">
    <span>
      <span class="settings-toggle-label">{label}</span>
      <span class="settings-toggle-desc">{desc}</span>
    </span>
    <label class="settings-toggle-switch">
      <input type="checkbox" name={name} value="1" checked={checked} />
      <span class="settings-toggle-slider"></span>
    </label>
  </div>
)

// ==================== Tab "Cửa hàng": Thông tin cửa hàng + Mạng xã hội ====================
const CuaHangTab: FC<SettingsPageProps> = ({ settings, storeSuccess, storeError, socialSuccess, socialError }) => {
  return (
    <div class="settings-main" style="max-width:900px;">
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span><i class="fas fa-store mr-2" style="color:#66a530;"></i>Thông tin cửa hàng</span>
        </div>
        <div class="admin-panel-body">
          <SuccessBanner text={storeSuccess} />
          <ErrorBanner text={storeError} />
          <p style="color:#6b7280;font-size:0.85rem;margin-bottom:1.25rem;">
            Cập nhật thông tin cơ bản của cửa hàng và hiển thị trên website.
          </p>

          <form method="post" action="/admin/cai-dat/cua-hang">
            <div class="settings-logo-row" style="margin-bottom:1.25rem;">
              <div class="admin-form-grid" style="flex:1;grid-template-columns:1fr;">
                <div class="admin-form-group">
                  <label>Tên cửa hàng *</label>
                  <input type="text" name="store_name" required value={settings.store_name} placeholder="HLA FreshFarm" />
                </div>
                <div class="admin-form-group">
                  <label>Slogan</label>
                  <input type="text" name="store_slogan" value={settings.store_slogan} placeholder="Nông sản sạch cho cuộc sống xanh" />
                </div>
              </div>
              <div class="settings-logo-actions">
                <div class="settings-logo-preview">
                  {settings.store_logo ? <img src={settings.store_logo} alt="Logo" /> : <i class="fas fa-leaf settings-logo-preview-fallback"></i>}
                </div>
                <input
                  type="text"
                  name="store_logo"
                  value={settings.store_logo}
                  placeholder="/static/images/logo.webp"
                  style="width:150px;font-size:0.75rem;padding:0.4rem 0.5rem;"
                  title="Đường dẫn ảnh logo (Cloudflare Pages chưa hỗ trợ upload file trực tiếp — dán URL/đường dẫn ảnh có sẵn trong /static/images/)"
                />
                <span class="settings-logo-hint">Dán đường dẫn ảnh (PNG/JPG/SVG). Chưa hỗ trợ tải file trực tiếp — xem hướng dẫn ở README.</span>
              </div>
            </div>

            <div class="admin-form-grid">
              <div class="admin-form-group admin-form-grid-full">
                <label>Mô tả cửa hàng</label>
                <textarea name="store_description" rows={3} placeholder="HLA FreshFarm cung cấp nông sản sạch, an toàn và chất lượng cao...">{settings.store_description}</textarea>
              </div>
              <div class="admin-form-group">
                <label>Email liên hệ</label>
                <input type="email" name="store_email" value={settings.store_email} placeholder="support@hlafreshfarm.com" />
              </div>
              <div class="admin-form-group">
                <label>Số điện thoại</label>
                <input type="text" name="store_phone" value={settings.store_phone} placeholder="0901 234 567" />
              </div>
              <div class="admin-form-group admin-form-grid-full">
                <label>Địa chỉ</label>
                <input type="text" name="store_address" value={settings.store_address} placeholder="123 Cầu Giấy, Hà Nội" />
              </div>
            </div>

            <div style="margin-top:1.25rem;text-align:right;">
              <button type="submit" class="admin-btn admin-btn-primary">
                <i class="fas fa-save mr-1"></i>Lưu thay đổi
              </button>
            </div>
          </form>
        </div>
      </div>

      <div class="admin-panel">
        <div class="admin-panel-header">
          <span><i class="fas fa-share-nodes mr-2" style="color:#66a530;"></i>Mạng xã hội</span>
        </div>
        <div class="admin-panel-body">
          <SuccessBanner text={socialSuccess} />
          <ErrorBanner text={socialError} />
          <p style="color:#6b7280;font-size:0.85rem;margin-bottom:1.25rem;">
            HLA FreshFarm chưa xác nhận trang mạng xã hội chính thức nào — các ô dưới đây đang để trống,
            chỉ điền khi đã có link thật để tránh dẫn khách tới trang sai.
          </p>
          <form method="post" action="/admin/cai-dat/mang-xa-hoi">
            <div class="settings-social-row">
              <span class="settings-social-icon social-facebook"><i class="fab fa-facebook-f"></i></span>
              <input type="text" name="social_facebook" value={settings.social_facebook} placeholder="facebook.com/hlafreshfarm" />
            </div>
            <div class="settings-social-row">
              <span class="settings-social-icon social-instagram"><i class="fab fa-instagram"></i></span>
              <input type="text" name="social_instagram" value={settings.social_instagram} placeholder="instagram.com/hlafreshfarm" />
            </div>
            <div class="settings-social-row">
              <span class="settings-social-icon social-zalo"><i class="fas fa-comment-dots"></i></span>
              <input type="text" name="social_zalo" value={settings.social_zalo} placeholder="zalo.me/hlafreshfarm" />
            </div>
            <div class="settings-social-row">
              <span class="settings-social-icon social-youtube"><i class="fab fa-youtube"></i></span>
              <input type="text" name="social_youtube" value={settings.social_youtube} placeholder="youtube.com/@hlafreshfarm" />
            </div>
            <div style="margin-top:0.5rem;text-align:right;">
              <button type="submit" class="admin-btn admin-btn-primary">
                <i class="fas fa-save mr-1"></i>Lưu thay đổi
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// ==================== Tab "Thanh toán": trỏ sang module đã có sẵn, không xây trùng ====================
const ThanhToanTab: FC = () => (
  <div class="admin-panel">
    <div class="admin-panel-body" style="text-align:center;padding:3rem 1.5rem;">
      <i class="fas fa-credit-card" style="font-size:2.5rem;color:var(--brand-green);margin-bottom:1rem;display:block;"></i>
      <h3 style="margin:0 0 0.5rem;color:var(--text-main);">Quản lý phương thức thanh toán</h3>
      <p style="color:#6b7280;font-size:0.88rem;max-width:420px;margin:0 auto 1.25rem;">
        Cấu hình COD, chuyển khoản (ngân hàng/số tài khoản) và bật/tắt các phương thức thanh toán
        hiển thị cho khách đã có trang quản lý riêng đầy đủ chức năng — không lặp lại ở đây để tránh
        2 nơi lưu trùng dữ liệu.
      </p>
      <a href="/admin/phuong-thuc-thanh-toan" class="admin-btn admin-btn-primary">
        <i class="fas fa-arrow-right mr-1"></i>Đi tới trang Phương thức thanh toán
      </a>
    </div>
  </div>
)

// ==================== Tab "Vận chuyển": chưa có hạ tầng phí ship thật — lưu cấu hình minh bạch ====================
const VanChuyenTab: FC<SettingsPageProps> = ({ settings, shippingSuccess, shippingError }) => (
  <div class="settings-main" style="max-width:640px;">
    <div class="admin-panel">
      <div class="admin-panel-header">
        <span><i class="fas fa-truck mr-2" style="color:#66a530;"></i>Cấu hình vận chuyển</span>
      </div>
      <div class="admin-panel-body">
        <SuccessBanner text={shippingSuccess} />
        <ErrorBanner text={shippingError} />
        <div class="admin-form-error" style="background:#fffbeb;color:#92400e;">
          <i class="fas fa-triangle-exclamation mr-1"></i>
          HLA FreshFarm hiện giao hàng theo thoả thuận trực tiếp với khách (chưa có bảng giá ship cố
          định). 2 ô dưới đây lưu lại số liệu tham khảo, <strong>chưa được tự động cộng vào tổng tiền
          đơn hàng ở luồng đặt hàng công khai</strong> — cần xây thêm mới nối được (xem CHANGELOG).
        </div>
        <form method="post" action="/admin/cai-dat/van-chuyen">
          <div class="admin-form-grid">
            <div class="admin-form-group">
              <label>Phí vận chuyển mặc định (đ)</label>
              <input type="number" min="0" step="1000" name="shipping_default_fee" value={settings.shipping_default_fee} placeholder="20000" />
            </div>
            <div class="admin-form-group">
              <label>Miễn phí ship từ đơn (đ)</label>
              <input type="number" min="0" step="10000" name="shipping_freeship_threshold" value={settings.shipping_freeship_threshold} placeholder="300000" />
              <p style="font-size:0.78rem;color:#9ca3af;margin-top:0.35rem;margin-bottom:0;">Để trống nếu chưa áp dụng miễn phí ship theo giá trị đơn.</p>
            </div>
          </div>
          <div style="margin-top:1.25rem;">
            <button type="submit" class="admin-btn admin-btn-primary">
              <i class="fas fa-save mr-1"></i>Lưu thay đổi
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
)

// ==================== Tab "Email & Thông báo": giữ nguyên 2 panel gốc (v2.1) ====================
const EmailThongBaoTab: FC<SettingsPageProps & { hasKey: boolean; hasTelegram: boolean }> = ({
  settings, success, error, testResult, telegramSuccess, telegramError, telegramTestResult, hasKey, hasTelegram
}) => (
  <>
    <div class="admin-panel">
      <div class="admin-panel-header">
        <span><i class="fas fa-envelope mr-2" style="color:#66a530;"></i>Cài đặt thông báo đơn hàng mới (Email qua Resend)</span>
      </div>
      <div class="admin-panel-body">
        <SuccessBanner text={success} />
        <ErrorBanner text={error} />
        {testResult ? (
          testResult.sent ? (
            <div class="admin-form-error" style="background:#f0fdf4;color:#166534;">
              <i class="fas fa-check-circle mr-1"></i>Đã gửi email test thành công! Vui lòng kiểm tra hộp thư (kể cả mục Spam).
            </div>
          ) : (
            <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>Gửi email test thất bại: {testResult.error}</div>
          )
        ) : null}

        <p style="color:#6b7280;font-size:0.9rem;margin-bottom:1.5rem;">
          Mỗi khi có khách đặt hàng mới trên website, hệ thống sẽ tự động gửi email thông báo chi tiết đơn hàng
          đến địa chỉ email cấu hình bên dưới, thông qua dịch vụ <a href="https://resend.com" target="_blank" style="color:#66a530;text-decoration:underline;">Resend</a>.
        </p>

        <form method="post" action="/admin/cai-dat">
          <div class="admin-form-grid">
            <div class="admin-form-group admin-form-grid-full">
              <label>Email nhận thông báo đơn hàng mới *</label>
              <input type="email" name="notification_email" required value={settings.notification_email || ''} placeholder="hlafreshfarm@gmail.com" />
            </div>
            <div class="admin-form-group admin-form-grid-full">
              <label>Resend API Key {hasKey ? <span style="color:#66a530;font-weight:400;">(đã lưu: {maskApiKey(settings.resend_api_key)})</span> : null}</label>
              <input type="text" name="resend_api_key" placeholder={hasKey ? 'Để trống nếu không muốn đổi API Key' : 're_xxxxxxxxxxxxxxxxxxxx'} autocomplete="off" />
              <p style="font-size:0.78rem;color:#9ca3af;margin-top:0.35rem;margin-bottom:0;">
                Lấy API Key tại <a href="https://resend.com/api-keys" target="_blank" style="color:#66a530;">resend.com/api-keys</a>.
                Để trống nếu chỉ muốn đổi email nhận thông báo mà giữ nguyên API Key hiện tại.
              </p>
            </div>
          </div>
          <div style="margin-top:1.5rem;display:flex;gap:0.75rem;">
            <button type="submit" class="admin-btn admin-btn-primary"><i class="fas fa-save mr-1"></i>Lưu cài đặt</button>
          </div>
        </form>

        {hasKey ? (
          <form method="post" action="/admin/cai-dat/gui-test" style="margin-top:1rem;">
            <button type="submit" class="admin-btn admin-btn-secondary"><i class="fas fa-paper-plane mr-1"></i>Gửi email test</button>
          </form>
        ) : null}
      </div>
    </div>

    <div class="admin-panel">
      <div class="admin-panel-header">
        <span><i class="fab fa-telegram mr-2" style="color:#229ED9;"></i>Cài đặt thông báo đơn hàng mới (Group Telegram)</span>
      </div>
      <div class="admin-panel-body">
        <SuccessBanner text={telegramSuccess} />
        <ErrorBanner text={telegramError} />
        {telegramTestResult ? (
          telegramTestResult.sent ? (
            <div class="admin-form-error" style="background:#f0fdf4;color:#166534;">
              <i class="fas fa-check-circle mr-1"></i>Đã gửi tin nhắn test thành công! Vui lòng kiểm tra Group Telegram.
            </div>
          ) : (
            <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>Gửi Telegram test thất bại: {telegramTestResult.error}</div>
          )
        ) : null}

        <p style="color:#6b7280;font-size:0.9rem;margin-bottom:1rem;">
          Mỗi khi có khách đặt hàng mới, hệ thống sẽ tự động gửi tin nhắn thông báo chi tiết đơn hàng
          vào Group Telegram — giúp <strong>Admin và Nhân viên</strong> đều theo dõi được ngay lập tức,
          tránh trường hợp Admin chưa kịp kiểm tra email.
        </p>

        <details style="margin-bottom:1.25rem;">
          <summary style="cursor:pointer;color:#229ED9;font-size:0.85rem;font-weight:600;">
            <i class="fas fa-circle-question mr-1"></i>Hướng dẫn lấy Bot Token và Chat ID
          </summary>
          <ol style="font-size:0.82rem;color:#6b7280;margin-top:0.6rem;padding-left:1.2rem;line-height:1.7;">
            <li>Mở Telegram, tìm <strong>@BotFather</strong> → gửi lệnh <code>/newbot</code> → đặt tên bot → nhận về <strong>Bot Token</strong> (dạng <code>123456789:ABCdefGhIJKlmNoPQRstuVWXyz</code>)</li>
            <li>Tạo 1 <strong>Group</strong> Telegram, thêm Admin + tất cả Nhân viên vào group</li>
            <li>Thêm bot vừa tạo vào group đó (tìm theo username của bot)</li>
            <li>Gửi thử 1 tin nhắn bất kỳ trong group, rồi mở đường dẫn sau trên trình duyệt (thay <code>BOT_TOKEN</code> bằng token thật):<br />
              <code style="word-break:break-all;">https://api.telegram.org/botBOT_TOKEN/getUpdates</code>
            </li>
            <li>Tìm giá trị <code>"chat":&#123;"id":-100xxxxxxxxxx&#125;</code> trong kết quả trả về — đó chính là <strong>Chat ID</strong> (thường là số âm với group)</li>
            <li>Dán Bot Token và Chat ID vào 2 ô bên dưới → Lưu → bấm "Gửi Telegram test" để xác nhận</li>
          </ol>
        </details>

        <form method="post" action="/admin/cai-dat/telegram">
          <div class="admin-form-grid">
            <div class="admin-form-group admin-form-grid-full">
              <label>Telegram Bot Token {settings.telegram_bot_token ? <span style="color:#229ED9;font-weight:400;">(đã lưu: {maskApiKey(settings.telegram_bot_token)})</span> : null}</label>
              <input type="text" name="telegram_bot_token" placeholder={settings.telegram_bot_token ? 'Để trống nếu không muốn đổi Bot Token' : '123456789:ABCdefGhIJKlmNoPQRstuVWXyz'} autocomplete="off" />
            </div>
            <div class="admin-form-group admin-form-grid-full">
              <label>Telegram Chat ID (Group)</label>
              <input type="text" name="telegram_chat_id" value={settings.telegram_chat_id || ''} placeholder="-1001234567890" />
              <p style="font-size:0.78rem;color:#9ca3af;margin-top:0.35rem;margin-bottom:0;">ID của Group Telegram (bấm hướng dẫn phía trên nếu chưa biết cách lấy).</p>
            </div>
          </div>
          <div style="margin-top:1.5rem;display:flex;gap:0.75rem;">
            <button type="submit" class="admin-btn admin-btn-primary"><i class="fas fa-save mr-1"></i>Lưu cài đặt Telegram</button>
          </div>
        </form>

        {hasTelegram ? (
          <form method="post" action="/admin/cai-dat/telegram/gui-test" style="margin-top:1rem;">
            <button type="submit" class="admin-btn admin-btn-secondary"><i class="fas fa-paper-plane mr-1"></i>Gửi Telegram test</button>
          </form>
        ) : null}
      </div>
    </div>
  </>
)

// ==================== Tab "Phân quyền": ma trận quyền thật (theo NAV_ITEMS.roles) + link sang Nhân viên ====================
const PhanQuyenTab: FC<SettingsPageProps> = ({ staffList = [] }) => {
  const adminCount = staffList.filter((s) => s.role === 'admin' && s.is_active).length
  const staffCount = staffList.filter((s) => s.role === 'staff' && s.is_active).length

  // Danh sách module + quyền — lấy đúng theo NAV_ITEMS thật trong AdminLayout.tsx (roles: ['admin'] hoặc ['admin','staff'])
  const MODULES: Array<{ label: string; adminOnly: boolean }> = [
    { label: 'Tổng quan', adminOnly: false },
    { label: 'Đơn hàng', adminOnly: false },
    { label: 'Sản phẩm', adminOnly: true },
    { label: 'Danh mục', adminOnly: true },
    { label: 'Kho hàng', adminOnly: true },
    { label: 'Khách hàng', adminOnly: false },
    { label: 'Báo cáo', adminOnly: true },
    { label: 'Khuyến mãi', adminOnly: true },
    { label: 'Thanh toán', adminOnly: true },
    { label: 'Nhân viên', adminOnly: true },
    { label: 'Cài đặt', adminOnly: true }
  ]

  return (
    <div class="settings-grid">
      <div class="settings-main">
        <div class="admin-panel">
          <div class="admin-panel-header">
            <span><i class="fas fa-user-shield mr-2" style="color:#66a530;"></i>Ma trận quyền theo vai trò</span>
          </div>
          <div class="admin-panel-body">
            <p style="color:#6b7280;font-size:0.85rem;margin-bottom:1.25rem;">
              Hệ thống hiện chỉ có 2 vai trò cố định (chưa hỗ trợ tạo vai trò tuỳ chỉnh) — bảng dưới đây
              phản ánh đúng quyền thật đang áp dụng cho từng module trong sidebar Admin.
            </p>
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Module</th>
                  <th style="text-align:center;">Quản trị viên</th>
                  <th style="text-align:center;">Nhân viên</th>
                </tr>
              </thead>
              <tbody>
                {MODULES.map((m) => (
                  <tr>
                    <td>{m.label}</td>
                    <td style="text-align:center;color:var(--brand-green-dark);"><i class="fas fa-check"></i></td>
                    <td style="text-align:center;">
                      {m.adminOnly ? <span style="color:#d1d5db;"><i class="fas fa-xmark"></i></span> : <span style="color:var(--brand-green-dark);"><i class="fas fa-check"></i></span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="settings-sidebar">
        <div class="admin-side-card">
          <span class="admin-side-card-title">Tài khoản theo vai trò</span>
          <div class="revenue-overview-row"><span>Quản trị viên đang hoạt động</span><strong>{adminCount}</strong></div>
          <div class="revenue-overview-row"><span>Nhân viên đang hoạt động</span><strong>{staffCount}</strong></div>
          <div style="margin-top:1rem;">
            <a href="/admin/nhan-vien" class="admin-btn admin-btn-primary" style="width:100%;justify-content:center;">
              <i class="fas fa-user-tie mr-1"></i>Quản lý tài khoản Nhân viên
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

// ==================== Tab "Nhật ký hoạt động": gộp đơn hàng mới + giao dịch kho thật, sắp theo thời gian ====================
const NhatKyTab: FC<SettingsPageProps> = ({ activity = [] }) => (
  <div class="admin-panel">
    <div class="admin-panel-header">
      <span><i class="fas fa-clock-rotate-left mr-2" style="color:#66a530;"></i>Hoạt động gần đây</span>
      <span class="admin-panel-header-sub" style="margin:0;">Gộp từ đơn hàng mới &amp; giao dịch kho thật — chưa có bảng nhật ký hệ thống (đăng nhập/sửa cài đặt...) riêng</span>
    </div>
    <div class="admin-panel-body">
      {activity.length === 0 ? (
        <div class="empty-state"><i class="fas fa-inbox"></i>Chưa có hoạt động nào được ghi nhận</div>
      ) : (
        activity.map((a) => (
          <div class="inventory-txn-row" style="padding:0.6rem 0;border-bottom:1px dashed var(--border-soft);">
            <span class={`inventory-txn-icon ${a.iconClass}`}><i class={`fas ${a.icon}`}></i></span>
            <span style="flex:1;font-size:0.85rem;color:var(--text-main);">{a.text}</span>
            <span class="inventory-txn-time">{a.time}</span>
          </div>
        ))
      )}
    </div>
  </div>
)

// ==================== Trang con "Đổi mật khẩu" (/admin/cai-dat/doi-mat-khau) ====================
// Tách trang riêng (không nhét vào tab) vì đây là hành động nhạy cảm cần xác nhận mật khẩu hiện tại —
// giống hàng "Đổi mật khẩu" trong ảnh tham chiếu dẫn tới 1 màn hình/khu vực riêng khi bấm vào.
interface ChangePasswordPageProps {
  user: AdminUser
  error?: string
  success?: string
}

export const ChangePasswordPage: FC<ChangePasswordPageProps> = ({ user, error, success }) => (
  <AdminLayout title="Đổi mật khẩu" activePath="/admin/cai-dat" user={user}>
    <a href="/admin/cai-dat" style="display:inline-flex;align-items:center;gap:0.4rem;color:var(--text-muted);font-size:0.85rem;margin-bottom:1rem;text-decoration:none;">
      <i class="fas fa-arrow-left"></i>Quay lại Cài đặt
    </a>

    <div class="admin-panel" style="max-width:520px;">
      <div class="admin-panel-header">
        <span><i class="fas fa-key mr-2" style="color:#66a530;"></i>Đổi mật khẩu</span>
      </div>
      <div class="admin-panel-body">
        <SuccessBanner text={success} />
        <ErrorBanner text={error} />
        <p style="color:#6b7280;font-size:0.85rem;margin-bottom:1.25rem;">
          Cần nhập đúng mật khẩu hiện tại của tài khoản <strong>{user.full_name}</strong> ({user.username}) để xác
          nhận trước khi đổi sang mật khẩu mới.
        </p>
        <form method="post" action="/admin/cai-dat/doi-mat-khau">
          <div class="admin-form-grid">
            <div class="admin-form-group admin-form-grid-full">
              <label>Mật khẩu hiện tại</label>
              <input type="password" name="current_password" required autocomplete="current-password" />
            </div>
            <div class="admin-form-group">
              <label>Mật khẩu mới</label>
              <input type="password" name="new_password" required minlength={6} autocomplete="new-password" />
            </div>
            <div class="admin-form-group">
              <label>Nhập lại mật khẩu mới</label>
              <input type="password" name="confirm_password" required minlength={6} autocomplete="new-password" />
            </div>
          </div>
          <p style="color:#9ca3af;font-size:0.78rem;margin:0.5rem 0 1.25rem;">Mật khẩu mới cần tối thiểu 6 ký tự.</p>
          <div style="display:flex;gap:0.6rem;">
            <button type="submit" class="admin-btn admin-btn-primary">
              <i class="fas fa-save mr-1"></i>Đổi mật khẩu
            </button>
            <a href="/admin/cai-dat" class="admin-btn admin-btn-secondary">Hủy</a>
          </div>
        </form>
      </div>
    </div>
  </AdminLayout>
)

// ==================== Trang con "Phiên đăng nhập" (/admin/cai-dat/phien-dang-nhap) ====================
// Danh sách THẬT từ bảng sessions của chính tài khoản đang đăng nhập (không có API xem thiết bị/IP nên
// chỉ hiển thị thời gian đăng nhập + hết hạn); phiên đang dùng có nhãn riêng và không cho thu hồi.
export interface SessionRow {
  id: string
  created_at: string
  expires_at: string
}

interface SessionsPageProps {
  user: AdminUser
  sessions: SessionRow[]
  currentSessionId: string | null
  error?: string
}

export const SessionsPage: FC<SessionsPageProps> = ({ user, sessions, currentSessionId, error }) => (
  <AdminLayout title="Phiên đăng nhập" activePath="/admin/cai-dat" user={user}>
    <a href="/admin/cai-dat" style="display:inline-flex;align-items:center;gap:0.4rem;color:var(--text-muted);font-size:0.85rem;margin-bottom:1rem;text-decoration:none;">
      <i class="fas fa-arrow-left"></i>Quay lại Cài đặt
    </a>

    <div class="admin-panel">
      <div class="admin-panel-header">
        <span><i class="fas fa-desktop mr-2" style="color:#66a530;"></i>Phiên đăng nhập</span>
        <span class="admin-panel-header-sub" style="margin:0;">Các phiên đăng nhập còn hiệu lực của tài khoản {user.username}</span>
      </div>
      <div class="admin-panel-body">
        <ErrorBanner text={error} />
        {sessions.length === 0 ? (
          <div class="empty-state"><i class="fas fa-inbox"></i>Không có phiên đăng nhập nào</div>
        ) : (
          sessions.map((s) => {
            const isCurrent = s.id === currentSessionId
            return (
              <div class="settings-security-row" style="cursor:default;">
                <span class="settings-security-icon"><i class="fas fa-desktop"></i></span>
                <span class="settings-security-main">
                  <span class="settings-security-label">
                    Đăng nhập lúc {new Date(s.created_at).toLocaleString('vi-VN')}
                    {isCurrent ? <span class="settings-security-badge">Phiên hiện tại</span> : null}
                  </span>
                  <span class="settings-security-desc">Hết hạn: {new Date(s.expires_at).toLocaleString('vi-VN')}</span>
                </span>
                {isCurrent ? null : (
                  <form method="post" action={`/admin/cai-dat/phien-dang-nhap/${s.id}/thu-hoi`}>
                    <button type="submit" class="admin-btn admin-btn-secondary" style="padding:0.35rem 0.7rem;font-size:0.8rem;">
                      <i class="fas fa-right-from-bracket mr-1"></i>Thu hồi
                    </button>
                  </form>
                )}
              </div>
            )
          })
        )}
        <p style="color:#9ca3af;font-size:0.78rem;margin-top:1rem;">
          Thu hồi một phiên sẽ buộc đăng xuất trên thiết bị/trình duyệt đang giữ phiên đó. Muốn đăng xuất phiên
          hiện tại, vui lòng dùng nút Đăng xuất ở menu tài khoản.
        </p>
      </div>
    </div>
  </AdminLayout>
)
