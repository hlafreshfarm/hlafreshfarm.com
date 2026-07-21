import type { FC } from 'hono/jsx'
import type { PaymentMethod } from '../lib/db-payment-methods'

// Khối chọn phương thức thanh toán, dùng chung cho form đặt hàng ở OrderModals.tsx (giỏ hàng)
// và ProductDetailParts.tsx (đặt hàng nhanh 1 sản phẩm). Cả 2 form đều có id="checkoutForm" nên
// input name="payment_method" là duy nhất trên trang tại 1 thời điểm.
//
// Danh sách phương thức được đọc từ D1 (bảng payment_methods, quản lý qua UI
// /admin/phuong-thuc-thanh-toan) — Admin có thể Thêm/Sửa/Xóa/Ẩn-Hiện từng phương thức, và với
// phương thức chuyển khoản có thể đổi Ngân hàng/Số tài khoản/Chủ tài khoản trực tiếp trên UI,
// KHÔNG còn hardcode cố định trong code như trước v2.5.0.
interface PaymentMethodFieldsProps {
  methods: PaymentMethod[]
}

export const PaymentMethodFields: FC<PaymentMethodFieldsProps> = ({ methods }) => {
  if (!methods || methods.length === 0) {
    // Fallback an toàn nếu vì lý do gì đó chưa có phương thức nào trong DB (không nên xảy ra ở production)
    return (
      <div class="form-group">
        <label>Phương thức thanh toán *</label>
        <p style="color:#dc2626;font-size:0.85rem;">
          Hiện chưa có phương thức thanh toán nào được cấu hình. Vui lòng liên hệ hotline để đặt hàng.
        </p>
      </div>
    )
  }

  return (
    <div class="form-group">
      <label>Phương thức thanh toán *</label>
      <div class="payment-method-options">
        {methods.map((m, idx) => (
          <label class={`payment-method-option ${idx === 0 ? 'active' : ''}`} onclick={`selectPaymentMethod('${m.code}', this)`}>
            <input
              type="radio"
              name="payment_method"
              value={m.code}
              checked={idx === 0}
              onchange={`selectPaymentMethod('${m.code}', this.parentElement)`}
            />
            <i class={`fas ${m.icon} pm-icon`}></i>
            <div>
              <div class="pm-label">{m.name}</div>
              {m.description ? <div class="pm-desc">{m.description}</div> : null}
            </div>
          </label>
        ))}
      </div>
      {methods
        .filter((m) => m.show_bank_info)
        .map((m) => (
          <div id={`bankInfoBox-${m.code}`} class={`bank-info-box ${methods[0]?.code === m.code ? 'show' : ''}`}>
            <p><strong>Ngân hàng:</strong> {m.bank_name}</p>
            <p><strong>Số tài khoản:</strong> {m.bank_account_number}</p>
            <p><strong>Chủ tài khoản:</strong> {m.bank_account_holder}</p>
            <p class="text-gray-500">Nội dung chuyển khoản (mã đơn hàng) sẽ hiển thị ở trang xác nhận sau khi đặt hàng.</p>
          </div>
        ))}
    </div>
  )
}
