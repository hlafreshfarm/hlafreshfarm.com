// Gửi thông báo đơn hàng mới qua Resend API (email, https://resend.com) và qua Telegram Bot API
// (https://core.telegram.org/bots/api) tới Group Telegram có Admin + Nhân viên — giúp không bị bỏ lỡ
// đơn hàng nếu Admin chưa kiểm tra email kịp. Toàn bộ cấu hình (Resend API key, email nhận, Telegram
// Bot Token, Telegram Chat ID) được đọc từ D1 (bảng settings, quản lý qua UI /admin/cai-dat),
// KHÔNG dùng Cloudflare secret cố định — vì admin có thể cần đổi trực tiếp trên UI.
//
// Lưu ý: việc gửi thông báo (email hoặc Telegram) KHÔNG bao giờ được làm hỏng luồng đặt hàng của khách
// — mọi lỗi ở đây đều bị bắt (catch) và chỉ log lại, đơn hàng vẫn được lưu và trả về thành công như thường.

import { getSettings } from './db-settings'
import { SITE_PHONE } from '../components/Layout'
import { getPaymentMethodByCode, type PaymentMethod } from './db-payment-methods'

// Nhãn/thông tin chuyển khoản mặc định dùng khi KHÔNG tìm thấy phương thức thanh toán trong D1
// (ví dụ đơn hàng cũ tham chiếu 1 phương thức đã bị Admin xóa sau đó) — đảm bảo không làm hỏng
// việc gửi thông báo cho các đơn hàng lịch sử.
const FALLBACK_PAYMENT_LABEL = 'Phương thức thanh toán'

// Địa chỉ gửi email — dùng domain hlafreshfarm.com đã được xác minh trên Resend
// (trước đây phải dùng onboarding@resend.dev do domain chưa verify).
const FROM_ADDRESS = 'HLA FreshFarm <donhang@hlafreshfarm.com>'

export interface OrderNotificationData {
  orderCode: string
  customerName: string
  phone: string
  email?: string | null
  address: string
  note?: string | null
  paymentMethod: string
  totalAmount: number
  totalQuantity: number
  items: Array<{ product_name: string; price: number; quantity: number; subtotal: number }>
}

function formatCurrency(amount: number): string {
  return amount.toLocaleString('vi-VN') + 'đ'
}

function buildEmailHtml(data: OrderNotificationData, method: PaymentMethod | null): string {
  const itemsHtml = data.items
    .map(
      (it) =>
        `<tr>
          <td style="padding:6px 10px;border-bottom:1px solid #eee;">${escapeHtml(it.product_name)}</td>
          <td style="padding:6px 10px;border-bottom:1px solid #eee;text-align:center;">${it.quantity}</td>
          <td style="padding:6px 10px;border-bottom:1px solid #eee;text-align:right;">${formatCurrency(it.price)}</td>
          <td style="padding:6px 10px;border-bottom:1px solid #eee;text-align:right;">${formatCurrency(it.subtotal)}</td>
        </tr>`
    )
    .join('')

  const paymentLabel = method?.name || FALLBACK_PAYMENT_LABEL

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;color:#2d2a26;">
    <div style="background:#66a530;padding:16px 20px;border-radius:8px 8px 0 0;">
      <h2 style="color:#fff;margin:0;font-size:18px;">🛒 Đơn hàng mới — ${escapeHtml(data.orderCode)}</h2>
    </div>
    <div style="border:1px solid #eee;border-top:none;padding:20px;border-radius:0 0 8px 8px;">
      <p style="margin:0 0 12px;">Website HLA FreshFarm vừa nhận được một đơn hàng mới. Chi tiết như sau:</p>

      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:16px;">
        <tr><td style="padding:4px 0;font-weight:600;width:140px;">Khách hàng</td><td style="padding:4px 0;">${escapeHtml(data.customerName)}</td></tr>
        <tr><td style="padding:4px 0;font-weight:600;">Điện thoại</td><td style="padding:4px 0;">${escapeHtml(data.phone)}</td></tr>
        ${data.email ? `<tr><td style="padding:4px 0;font-weight:600;">Email</td><td style="padding:4px 0;">${escapeHtml(data.email)}</td></tr>` : ''}
        <tr><td style="padding:4px 0;font-weight:600;">Địa chỉ</td><td style="padding:4px 0;">${escapeHtml(data.address)}</td></tr>
        ${data.note ? `<tr><td style="padding:4px 0;font-weight:600;">Ghi chú</td><td style="padding:4px 0;">${escapeHtml(data.note)}</td></tr>` : ''}
        <tr><td style="padding:4px 0;font-weight:600;">Thanh toán</td><td style="padding:4px 0;">${paymentLabel}</td></tr>
      </table>

      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <thead>
          <tr style="background:#f7f6f3;">
            <th style="padding:6px 10px;text-align:left;">Sản phẩm</th>
            <th style="padding:6px 10px;text-align:center;">SL</th>
            <th style="padding:6px 10px;text-align:right;">Đơn giá</th>
            <th style="padding:6px 10px;text-align:right;">Thành tiền</th>
          </tr>
        </thead>
        <tbody>${itemsHtml}</tbody>
        <tfoot>
          <tr>
            <td colspan="3" style="padding:10px 10px;text-align:right;font-weight:700;">Tổng cộng (${data.totalQuantity} sản phẩm)</td>
            <td style="padding:10px 10px;text-align:right;font-weight:700;color:#66a530;">${formatCurrency(data.totalAmount)}</td>
          </tr>
        </tfoot>
      </table>

      <p style="margin-top:20px;font-size:13px;color:#6b7280;">
        Vào trang quản trị <strong>"Đơn hàng"</strong> để xử lý đơn hàng này.
      </p>
    </div>
  </div>`
}

function buildCustomerEmailHtml(data: OrderNotificationData, method: PaymentMethod | null): string {
  const itemsHtml = data.items
    .map(
      (it) =>
        `<tr>
          <td style="padding:6px 10px;border-bottom:1px solid #eee;">${escapeHtml(it.product_name)}</td>
          <td style="padding:6px 10px;border-bottom:1px solid #eee;text-align:center;">${it.quantity}</td>
          <td style="padding:6px 10px;border-bottom:1px solid #eee;text-align:right;">${formatCurrency(it.price)}</td>
          <td style="padding:6px 10px;border-bottom:1px solid #eee;text-align:right;">${formatCurrency(it.subtotal)}</td>
        </tr>`
    )
    .join('')

  const isBankTransfer = !!(method?.show_bank_info && method.bank_name && method.bank_account_number && method.bank_account_holder)
  const paymentLabel = method?.name || FALLBACK_PAYMENT_LABEL

  const bankBlockHtml = isBankTransfer
    ? `
    <div style="background:#fffbeb;border:2px solid #fde68a;border-radius:12px;padding:16px 20px;margin:16px 0;">
      <h3 style="margin:0 0 10px;font-size:15px;color:#5a4a3a;">🏦 Thông Tin Chuyển Khoản</h3>
      <p style="margin:4px 0;font-size:14px;"><strong>Ngân hàng:</strong> ${escapeHtml(method!.bank_name!)}</p>
      <p style="margin:4px 0;font-size:14px;"><strong>Số tài khoản:</strong> <span style="color:#66a530;font-weight:700;">${escapeHtml(method!.bank_account_number!)}</span></p>
      <p style="margin:4px 0;font-size:14px;"><strong>Chủ tài khoản:</strong> ${escapeHtml(method!.bank_account_holder!)}</p>
      <p style="margin:4px 0;font-size:14px;"><strong>Nội dung chuyển khoản:</strong> <span style="color:#66a530;font-weight:700;">${escapeHtml(data.orderCode)}</span></p>
      <p style="margin:10px 0 0;font-size:13px;color:#92722a;">Vui lòng chuyển khoản đúng nội dung để đơn hàng được xác nhận và xử lý nhanh nhất.</p>
    </div>`
    : `
    <p style="font-size:14px;color:#4b5563;margin:16px 0;">
      Bạn đã chọn <strong>${escapeHtml(paymentLabel)}</strong>. Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất để xác nhận đơn hàng.
    </p>`

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;color:#2d2a26;">
    <div style="background:#66a530;padding:20px;border-radius:8px 8px 0 0;text-align:center;">
      <h2 style="color:#fff;margin:0;font-size:20px;">🎉 Đặt Hàng Thành Công!</h2>
    </div>
    <div style="border:1px solid #eee;border-top:none;padding:24px;border-radius:0 0 8px 8px;">
      <p style="margin:0 0 12px;font-size:15px;">Chào ${escapeHtml(data.customerName)},</p>
      <p style="margin:0 0 16px;font-size:14px;color:#4b5563;">
        Cảm ơn bạn đã tin tưởng và đặt hàng tại <strong>HLA FreshFarm</strong>. Đơn hàng của bạn đã được ghi nhận với mã:
      </p>
      <p style="text-align:center;margin:0 0 20px;">
        <span style="display:inline-block;background:#f0fdf4;border:1px solid #bbf7d0;color:#66a530;font-weight:700;font-size:18px;padding:8px 20px;border-radius:8px;">${escapeHtml(data.orderCode)}</span>
      </p>

      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <thead>
          <tr style="background:#f7f6f3;">
            <th style="padding:6px 10px;text-align:left;">Sản phẩm</th>
            <th style="padding:6px 10px;text-align:center;">SL</th>
            <th style="padding:6px 10px;text-align:right;">Đơn giá</th>
            <th style="padding:6px 10px;text-align:right;">Thành tiền</th>
          </tr>
        </thead>
        <tbody>${itemsHtml}</tbody>
        <tfoot>
          <tr>
            <td colspan="3" style="padding:10px 10px;text-align:right;font-weight:700;">Tổng cộng (${data.totalQuantity} sản phẩm)</td>
            <td style="padding:10px 10px;text-align:right;font-weight:700;color:#66a530;">${formatCurrency(data.totalAmount)}</td>
          </tr>
        </tfoot>
      </table>

      <table style="width:100%;border-collapse:collapse;font-size:14px;margin-top:12px;">
        <tr><td style="padding:4px 0;font-weight:600;width:140px;">Người nhận</td><td style="padding:4px 0;">${escapeHtml(data.customerName)}</td></tr>
        <tr><td style="padding:4px 0;font-weight:600;">Điện thoại</td><td style="padding:4px 0;">${escapeHtml(data.phone)}</td></tr>
        <tr><td style="padding:4px 0;font-weight:600;">Địa chỉ</td><td style="padding:4px 0;">${escapeHtml(data.address)}</td></tr>
        ${data.note ? `<tr><td style="padding:4px 0;font-weight:600;">Ghi chú</td><td style="padding:4px 0;">${escapeHtml(data.note)}</td></tr>` : ''}
        <tr><td style="padding:4px 0;font-weight:600;">Thanh toán</td><td style="padding:4px 0;">${paymentLabel}</td></tr>
      </table>

      ${bankBlockHtml}

      <p style="margin-top:20px;font-size:13px;color:#6b7280;">
        Cần hỗ trợ? Gọi hotline <strong>${escapeHtml(SITE_PHONE)}</strong> — HLA FreshFarm luôn sẵn sàng phục vụ bạn.
      </p>
      <p style="margin-top:16px;font-size:13px;color:#9ca3af;text-align:center;">HLA FreshFarm — Nông sản sạch, tươi ngon mỗi ngày</p>
    </div>
  </div>`
}

function escapeHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

// Telegram Bot API dùng parse_mode "HTML" chỉ cần escape 3 ký tự & < > (khác với email HTML đầy đủ)
function escapeTelegramHtml(str: string): string {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function buildTelegramMessage(data: OrderNotificationData, method: PaymentMethod | null): string {
  const paymentLabel = method?.name || FALLBACK_PAYMENT_LABEL

  const itemsText = data.items
    .map((it) => `• ${escapeTelegramHtml(it.product_name)} × ${it.quantity} = <b>${formatCurrency(it.subtotal)}</b>`)
    .join('\n')

  const isBankTransfer = !!(method?.show_bank_info && method.bank_name && method.bank_account_number && method.bank_account_holder)
  const bankLines = isBankTransfer
    ? `\n🏦 <b>Chuyển khoản:</b> ${escapeTelegramHtml(method!.bank_name!)} — STK ${escapeTelegramHtml(method!.bank_account_number!)} (${escapeTelegramHtml(method!.bank_account_holder!)})`
    : ''

  return (
    `🛒 <b>ĐƠN HÀNG MỚI — ${escapeTelegramHtml(data.orderCode)}</b>\n\n` +
    `👤 <b>Khách hàng:</b> ${escapeTelegramHtml(data.customerName)}\n` +
    `📞 <b>Điện thoại:</b> ${escapeTelegramHtml(data.phone)}\n` +
    (data.email ? `✉️ <b>Email:</b> ${escapeTelegramHtml(data.email)}\n` : '') +
    `📍 <b>Địa chỉ:</b> ${escapeTelegramHtml(data.address)}\n` +
    (data.note ? `📝 <b>Ghi chú:</b> ${escapeTelegramHtml(data.note)}\n` : '') +
    `💳 <b>Thanh toán:</b> ${paymentLabel}${bankLines}\n\n` +
    `<b>Sản phẩm:</b>\n${itemsText}\n\n` +
    `💰 <b>Tổng cộng (${data.totalQuantity} sản phẩm):</b> ${formatCurrency(data.totalAmount)}\n\n` +
    `👉 Vào trang quản trị "Đơn hàng" để xử lý.`
  )
}

/**
 * Gửi email thông báo đơn hàng mới đến địa chỉ đã cấu hình trong settings.
 * Không throw lỗi — chỉ trả về { sent: boolean, error?: string } để caller log lại nếu cần,
 * KHÔNG được làm fail luồng đặt hàng của khách.
 */
export async function sendOrderNotificationEmail(
  db: D1Database,
  data: OrderNotificationData
): Promise<{ sent: boolean; error?: string }> {
  try {
    const settings = await getSettings(db)
    const apiKey = settings.resend_api_key?.trim()
    const toEmail = settings.notification_email?.trim()

    if (!apiKey || !toEmail) {
      return { sent: false, error: 'Chưa cấu hình Resend API key hoặc email nhận thông báo (xem /admin/cai-dat)' }
    }

    const paymentMethodRecord = await getPaymentMethodByCode(db, data.paymentMethod).catch(() => null)

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
           body: JSON.stringify({
             from: FROM_ADDRESS,
             to: [toEmail],
             subject: `🛒 Đơn hàng mới ${data.orderCode} — HLA FreshFarm`,
             html: buildEmailHtml(data, paymentMethodRecord)
           })
         })

         if (!res.ok) {
           const text = await res.text().catch(() => '')
           return { sent: false, error: `Resend API lỗi (${res.status}): ${text}` }
         }

         return { sent: true }
       } catch (err: any) {
         return { sent: false, error: err?.message || 'Lỗi không xác định khi gửi email' }
       }
     }

     // Gửi email xác nhận đơn hàng cho KHÁCH HÀNG (chỉ gửi khi khách có điền email lúc đặt hàng).
     // Dùng cùng Resend API key lấy từ settings, gửi từ địa chỉ donhang@hlafreshfarm.com.
     export async function sendCustomerOrderConfirmationEmail(
       db: D1Database,
       data: OrderNotificationData
     ): Promise<{ sent: boolean; error?: string }> {
       try {
         if (!data.email || !data.email.trim()) {
           return { sent: false, error: 'Khách không cung cấp email, bỏ qua gửi email xác nhận' }
         }

         const settings = await getSettings(db)
         const apiKey = settings.resend_api_key?.trim()

         if (!apiKey) {
           return { sent: false, error: 'Chưa cấu hình Resend API key (xem /admin/cai-dat)' }
         }

         const paymentMethodRecord = await getPaymentMethodByCode(db, data.paymentMethod).catch(() => null)

         const res = await fetch('https://api.resend.com/emails', {
           method: 'POST',
           headers: {
             Authorization: `Bearer ${apiKey}`,
             'Content-Type': 'application/json'
           },
           body: JSON.stringify({
             from: FROM_ADDRESS,
             to: [data.email.trim()],
             subject: `🎉 Xác nhận đơn hàng ${data.orderCode} — HLA FreshFarm`,
             html: buildCustomerEmailHtml(data, paymentMethodRecord)
           })
         })

         if (!res.ok) {
           const text = await res.text().catch(() => '')
           return { sent: false, error: `Resend API lỗi (${res.status}): ${text}` }
         }

         return { sent: true }
       } catch (err: any) {
         return { sent: false, error: err?.message || 'Lỗi không xác định khi gửi email xác nhận cho khách' }
       }
     }

/**
 * Gửi thông báo đơn hàng mới tới Group Telegram (có Admin + Nhân viên) qua Telegram Bot API.
 * Dùng để Admin/Nhân viên theo dõi đơn hàng ngay lập tức, không cần chờ kiểm tra email.
 * Cấu hình (telegram_bot_token, telegram_chat_id) đọc từ D1 settings, quản lý qua UI /admin/cai-dat.
 * Không throw lỗi — chỉ trả về { sent: boolean, error?: string }, KHÔNG làm fail luồng đặt hàng của khách.
 */
export async function sendOrderTelegramNotification(
  db: D1Database,
  data: OrderNotificationData
): Promise<{ sent: boolean; error?: string }> {
  try {
    const settings = await getSettings(db)
    const botToken = settings.telegram_bot_token?.trim()
    const chatId = settings.telegram_chat_id?.trim()

    if (!botToken || !chatId) {
      return { sent: false, error: 'Chưa cấu hình Telegram Bot Token hoặc Chat ID (xem /admin/cai-dat)' }
    }

    const paymentMethodRecord = await getPaymentMethodByCode(db, data.paymentMethod).catch(() => null)

    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: buildTelegramMessage(data, paymentMethodRecord),
        parse_mode: 'HTML',
        disable_web_page_preview: true
      })
    })

    const json = await res.json<any>().catch(() => null)

    if (!res.ok || !json?.ok) {
      const errMsg = json?.description || `Telegram API lỗi (${res.status})`
      return { sent: false, error: errMsg }
    }

    return { sent: true }
  } catch (err: any) {
    return { sent: false, error: err?.message || 'Lỗi không xác định khi gửi thông báo Telegram' }
  }
}

/**
 * Gửi 1 tin nhắn test đơn giản tới Group Telegram để admin xác nhận cấu hình đúng
 * (dùng cho nút "Gửi Telegram test" trên trang /admin/cai-dat).
 */
export async function sendTelegramTestMessage(
  botToken: string,
  chatId: string
): Promise<{ sent: boolean; error?: string }> {
  try {
    if (!botToken || !chatId) {
      return { sent: false, error: 'Vui lòng nhập Bot Token và Chat ID' }
    }

    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: '✅ <b>Kết nối thành công!</b>\nGroup này sẽ nhận thông báo đơn hàng mới từ website HLA FreshFarm.',
        parse_mode: 'HTML'
      })
    })

    const json = await res.json<any>().catch(() => null)

    if (!res.ok || !json?.ok) {
      const errMsg = json?.description || `Telegram API lỗi (${res.status})`
      return { sent: false, error: errMsg }
    }

    return { sent: true }
  } catch (err: any) {
    return { sent: false, error: err?.message || 'Lỗi không xác định khi gửi tin nhắn test Telegram' }
  }
}

// ===========================================================================
// Thông báo LIÊN HỆ (Contact Form) — gửi email qua Resend + Telegram tới
// Group đã khai báo trong /admin/cai-dat, để Admin/Nhân viên biết ngay khi có
// người liên hệ qua website. Tái sử dụng đúng pattern/hạ tầng của thông báo
// đơn hàng phía trên (đọc settings từ D1, không throw lỗi, chỉ trả về
// { sent, error? } để route gọi không bị chặn nếu gửi thất bại).
// ===========================================================================

export interface ContactNotificationData {
  name: string
  phone?: string | null
  email?: string | null
  subject?: string | null
  message: string
}

function buildContactEmailHtml(data: ContactNotificationData): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <div style="background: linear-gradient(135deg, #66a530 0%, #4d7d24 100%); padding: 24px; border-radius: 8px 8px 0 0;">
        <h1 style="color: #fff; margin: 0; font-size: 20px;">📩 Liên hệ mới từ website</h1>
        <p style="color: #e8f3dc; margin: 4px 0 0; font-size: 14px;">HLA FreshFarm</p>
      </div>
      <div style="background: #f9fafb; padding: 24px; border-radius: 0 0 8px 8px;">
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 8px 0; color: #6b7280; font-size: 14px; width: 120px;">Họ và tên</td>
            <td style="padding: 8px 0; font-weight: 600; color: #111827;">${escapeHtml(data.name)}</td>
          </tr>
          ${
            data.phone
              ? `<tr>
            <td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Điện thoại</td>
            <td style="padding: 8px 0; font-weight: 600; color: #111827;"><a href="tel:${escapeHtml(data.phone)}" style="color:#4d7d24;">${escapeHtml(data.phone)}</a></td>
          </tr>`
              : ''
          }
          ${
            data.email
              ? `<tr>
            <td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Email</td>
            <td style="padding: 8px 0; font-weight: 600; color: #111827;"><a href="mailto:${escapeHtml(data.email)}" style="color:#4d7d24;">${escapeHtml(data.email)}</a></td>
          </tr>`
              : ''
          }
          ${
            data.subject
              ? `<tr>
            <td style="padding: 8px 0; color: #6b7280; font-size: 14px;">Chủ đề</td>
            <td style="padding: 8px 0; font-weight: 600; color: #111827;">${escapeHtml(data.subject)}</td>
          </tr>`
              : ''
          }
        </table>
        <div style="margin-top: 16px; padding-top: 16px; border-top: 1px solid #e5e7eb;">
          <p style="color: #6b7280; font-size: 14px; margin: 0 0 8px;">Nội dung:</p>
          <p style="color: #111827; white-space: pre-wrap; line-height: 1.6; margin: 0;">${escapeHtml(data.message)}</p>
        </div>
        <p style="margin-top: 24px; font-size: 13px; color: #9ca3af;">
          👉 Vui lòng phản hồi khách trong vòng 24-48 giờ làm việc.
        </p>
      </div>
    </div>
  `
}

function buildContactTelegramMessage(data: ContactNotificationData): string {
  return (
    `📩 <b>LIÊN HỆ MỚI TỪ WEBSITE</b>\n\n` +
    `👤 <b>Họ và tên:</b> ${escapeTelegramHtml(data.name)}\n` +
    (data.phone ? `📞 <b>Điện thoại:</b> ${escapeTelegramHtml(data.phone)}\n` : '') +
    (data.email ? `✉️ <b>Email:</b> ${escapeTelegramHtml(data.email)}\n` : '') +
    (data.subject ? `📝 <b>Chủ đề:</b> ${escapeTelegramHtml(data.subject)}\n` : '') +
    `\n💬 <b>Nội dung:</b>\n${escapeTelegramHtml(data.message)}\n\n` +
    `👉 Vào trang quản trị "Liên hệ" để phản hồi.`
  )
}

/**
 * Gửi email thông báo có người liên hệ mới qua website đến địa chỉ đã cấu hình trong settings.
 * Không throw lỗi — chỉ trả về { sent: boolean, error?: string }, KHÔNG được làm fail luồng
 * lưu liên hệ của khách.
 */
export async function sendContactNotificationEmail(
  db: D1Database,
  data: ContactNotificationData
): Promise<{ sent: boolean; error?: string }> {
  try {
    const settings = await getSettings(db)
    const apiKey = settings.resend_api_key?.trim()
    const toEmail = settings.notification_email?.trim()

    if (!apiKey || !toEmail) {
      return { sent: false, error: 'Chưa cấu hình Resend API key hoặc email nhận thông báo (xem /admin/cai-dat)' }
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        from: FROM_ADDRESS,
        to: [toEmail],
        subject: `📩 Liên hệ mới từ ${data.name} — HLA FreshFarm`,
        html: buildContactEmailHtml(data)
      })
    })

    if (!res.ok) {
      const text = await res.text().catch(() => '')
      return { sent: false, error: `Resend API lỗi (${res.status}): ${text}` }
    }

    return { sent: true }
  } catch (err: any) {
    return { sent: false, error: err?.message || 'Lỗi không xác định khi gửi email liên hệ' }
  }
}

/**
 * Gửi thông báo có người liên hệ mới qua website tới Group Telegram (Admin + Nhân viên)
 * đã khai báo trong /admin/cai-dat. Không throw lỗi — chỉ trả về { sent, error? }.
 */
export async function sendContactTelegramNotification(
  db: D1Database,
  data: ContactNotificationData
): Promise<{ sent: boolean; error?: string }> {
  try {
    const settings = await getSettings(db)
    const botToken = settings.telegram_bot_token?.trim()
    const chatId = settings.telegram_chat_id?.trim()

    if (!botToken || !chatId) {
      return { sent: false, error: 'Chưa cấu hình Telegram Bot Token hoặc Chat ID (xem /admin/cai-dat)' }
    }

    const res = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: buildContactTelegramMessage(data),
        parse_mode: 'HTML',
        disable_web_page_preview: true
      })
    })

    const json = await res.json<any>().catch(() => null)

    if (!res.ok || !json?.ok) {
      const errMsg = json?.description || `Telegram API lỗi (${res.status})`
      return { sent: false, error: errMsg }
    }

    return { sent: true }
  } catch (err: any) {
    return { sent: false, error: err?.message || 'Lỗi không xác định khi gửi thông báo Telegram liên hệ' }
  }
}
