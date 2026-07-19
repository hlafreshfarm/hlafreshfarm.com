// Gửi email thông báo đơn hàng mới qua Resend API (https://resend.com).
// API key và email nhận thông báo được đọc từ D1 (bảng settings, quản lý qua UI /admin/cai-dat),
// KHÔNG dùng Cloudflare secret cố định — vì admin có thể cần đổi key trực tiếp trên UI.
//
// Lưu ý: việc gửi email KHÔNG bao giờ được làm hỏng luồng đặt hàng của khách — mọi lỗi ở đây
// đều bị bắt (catch) và chỉ log lại, đơn hàng vẫn được lưu và trả về thành công như thường.

import { getSettings } from './db-settings'
import { BANK_NAME, BANK_ACCOUNT_NUMBER, BANK_ACCOUNT_HOLDER, SITE_PHONE } from '../components/Layout'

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

function buildEmailHtml(data: OrderNotificationData): string {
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

  const paymentLabel = data.paymentMethod === 'bank_transfer' ? 'Chuyển khoản ngân hàng' : 'Thanh toán khi nhận hàng (COD)'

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

function buildCustomerEmailHtml(data: OrderNotificationData): string {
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

  const isBankTransfer = data.paymentMethod === 'bank_transfer'
  const paymentLabel = isBankTransfer ? 'Chuyển khoản ngân hàng' : 'Thanh toán khi nhận hàng (COD)'

  const bankBlockHtml = isBankTransfer
    ? `
    <div style="background:#fffbeb;border:2px solid #fde68a;border-radius:12px;padding:16px 20px;margin:16px 0;">
      <h3 style="margin:0 0 10px;font-size:15px;color:#5a4a3a;">🏦 Thông Tin Chuyển Khoản</h3>
      <p style="margin:4px 0;font-size:14px;"><strong>Ngân hàng:</strong> ${escapeHtml(BANK_NAME)}</p>
      <p style="margin:4px 0;font-size:14px;"><strong>Số tài khoản:</strong> <span style="color:#66a530;font-weight:700;">${escapeHtml(BANK_ACCOUNT_NUMBER)}</span></p>
      <p style="margin:4px 0;font-size:14px;"><strong>Chủ tài khoản:</strong> ${escapeHtml(BANK_ACCOUNT_HOLDER)}</p>
      <p style="margin:4px 0;font-size:14px;"><strong>Nội dung chuyển khoản:</strong> <span style="color:#66a530;font-weight:700;">${escapeHtml(data.orderCode)}</span></p>
      <p style="margin:10px 0 0;font-size:13px;color:#92722a;">Vui lòng chuyển khoản đúng nội dung để đơn hàng được xác nhận và xử lý nhanh nhất.</p>
    </div>`
    : `
    <p style="font-size:14px;color:#4b5563;margin:16px 0;">
      Bạn đã chọn thanh toán khi nhận hàng (COD). Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất để xác nhận đơn hàng.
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
             html: buildEmailHtml(data)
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
             html: buildCustomerEmailHtml(data)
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
