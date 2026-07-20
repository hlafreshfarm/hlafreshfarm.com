import type { FC } from 'hono/jsx'
import { AdminLayout } from '../../components/AdminLayout'
import type { AdminUser } from '../../lib/auth'
import type { SettingsMap } from '../../lib/db-settings'

interface SettingsPageProps {
  user: AdminUser
  settings: SettingsMap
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

export const SettingsPage: FC<SettingsPageProps> = ({
  user,
  settings,
  success,
  error,
  testResult,
  telegramSuccess,
  telegramError,
  telegramTestResult
}) => {
  const hasKey = !!settings.resend_api_key
  const hasTelegram = !!settings.telegram_bot_token && !!settings.telegram_chat_id

  return (
    <AdminLayout title="Cài đặt thông báo" activePath="/admin/cai-dat" user={user}>
      {/* ==================== Email qua Resend ==================== */}
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span>
            <i class="fas fa-envelope mr-2" style="color:#66a530;"></i>
            Cài đặt thông báo đơn hàng mới (Email qua Resend)
          </span>
        </div>
        <div style="padding:1.5rem;">
          {success ? (
            <div class="admin-form-error" style="background:#f0fdf4;color:#166534;">
              <i class="fas fa-check-circle mr-1"></i>{success}
            </div>
          ) : null}
          {error ? (
            <div class="admin-form-error">
              <i class="fas fa-exclamation-circle mr-1"></i>{error}
            </div>
          ) : null}
          {testResult ? (
            testResult.sent ? (
              <div class="admin-form-error" style="background:#f0fdf4;color:#166534;">
                <i class="fas fa-check-circle mr-1"></i>Đã gửi email test thành công! Vui lòng kiểm tra hộp thư (kể cả mục Spam).
              </div>
            ) : (
              <div class="admin-form-error">
                <i class="fas fa-exclamation-circle mr-1"></i>Gửi email test thất bại: {testResult.error}
              </div>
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
                <input
                  type="email"
                  name="notification_email"
                  required
                  value={settings.notification_email || ''}
                  placeholder="hlafreshfarm@gmail.com"
                />
              </div>
              <div class="admin-form-group admin-form-grid-full">
                <label>Resend API Key {hasKey ? <span style="color:#66a530;font-weight:400;">(đã lưu: {maskApiKey(settings.resend_api_key)})</span> : null}</label>
                <input
                  type="text"
                  name="resend_api_key"
                  placeholder={hasKey ? 'Để trống nếu không muốn đổi API Key' : 're_xxxxxxxxxxxxxxxxxxxx'}
                  autocomplete="off"
                />
                <p style="font-size:0.78rem;color:#9ca3af;margin-top:0.35rem;margin-bottom:0;">
                  Lấy API Key tại <a href="https://resend.com/api-keys" target="_blank" style="color:#66a530;">resend.com/api-keys</a>.
                  Để trống nếu chỉ muốn đổi email nhận thông báo mà giữ nguyên API Key hiện tại.
                </p>
              </div>
            </div>

            <div style="margin-top:1.5rem;display:flex;gap:0.75rem;">
              <button type="submit" class="admin-btn admin-btn-primary">
                <i class="fas fa-save mr-1"></i>Lưu cài đặt
              </button>
            </div>
          </form>

          {hasKey ? (
            <form method="post" action="/admin/cai-dat/gui-test" style="margin-top:1rem;">
              <button type="submit" class="admin-btn admin-btn-secondary">
                <i class="fas fa-paper-plane mr-1"></i>Gửi email test
              </button>
            </form>
          ) : null}
        </div>
      </div>

      {/* ==================== Telegram Group ==================== */}
      <div class="admin-panel">
        <div class="admin-panel-header">
          <span>
            <i class="fab fa-telegram mr-2" style="color:#229ED9;"></i>
            Cài đặt thông báo đơn hàng mới (Group Telegram)
          </span>
        </div>
        <div style="padding:1.5rem;">
          {telegramSuccess ? (
            <div class="admin-form-error" style="background:#f0fdf4;color:#166534;">
              <i class="fas fa-check-circle mr-1"></i>{telegramSuccess}
            </div>
          ) : null}
          {telegramError ? (
            <div class="admin-form-error">
              <i class="fas fa-exclamation-circle mr-1"></i>{telegramError}
            </div>
          ) : null}
          {telegramTestResult ? (
            telegramTestResult.sent ? (
              <div class="admin-form-error" style="background:#f0fdf4;color:#166534;">
                <i class="fas fa-check-circle mr-1"></i>Đã gửi tin nhắn test thành công! Vui lòng kiểm tra Group Telegram.
              </div>
            ) : (
              <div class="admin-form-error">
                <i class="fas fa-exclamation-circle mr-1"></i>Gửi Telegram test thất bại: {telegramTestResult.error}
              </div>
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
                <input
                  type="text"
                  name="telegram_bot_token"
                  placeholder={settings.telegram_bot_token ? 'Để trống nếu không muốn đổi Bot Token' : '123456789:ABCdefGhIJKlmNoPQRstuVWXyz'}
                  autocomplete="off"
                />
              </div>
              <div class="admin-form-group admin-form-grid-full">
                <label>Telegram Chat ID (Group)</label>
                <input
                  type="text"
                  name="telegram_chat_id"
                  value={settings.telegram_chat_id || ''}
                  placeholder="-1001234567890"
                />
                <p style="font-size:0.78rem;color:#9ca3af;margin-top:0.35rem;margin-bottom:0;">
                  ID của Group Telegram (bấm hướng dẫn phía trên nếu chưa biết cách lấy).
                </p>
              </div>
            </div>

            <div style="margin-top:1.5rem;display:flex;gap:0.75rem;">
              <button type="submit" class="admin-btn admin-btn-primary">
                <i class="fas fa-save mr-1"></i>Lưu cài đặt Telegram
              </button>
            </div>
          </form>

          {hasTelegram ? (
            <form method="post" action="/admin/cai-dat/telegram/gui-test" style="margin-top:1rem;">
              <button type="submit" class="admin-btn admin-btn-secondary">
                <i class="fas fa-paper-plane mr-1"></i>Gửi Telegram test
              </button>
            </form>
          ) : null}
        </div>
      </div>
    </AdminLayout>
  )
}
