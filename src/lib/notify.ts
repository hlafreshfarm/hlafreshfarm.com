// Gửi email thông báo đơn hàng mới qua Resend API (https://resend.com).
// API key và email nhận thông báo được đọc từ D1 (bảng settings, quản lý qua UI /admin/cai-dat),
// KHÔNG dùng Cloudflare secret cố định — vì admin có thể cần đổi key trực tiếp trên UI.
//
// Lưu ý: việc gửi email KHÔNG bao giờ được làm hỏng luồng đặt hàng của khách — mọi lỗi ở đây
// đều bị bắt (catch) và chỉ log lại, đơn hàng vẫn được lưu và trả về thành công như thường.

import { getSettings } from './db-settings'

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
        from: 'HLA FreshFarm <onboarding@resend.dev>',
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
