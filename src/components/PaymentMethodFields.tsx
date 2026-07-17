import type { FC } from 'hono/jsx'
import { BANK_NAME, BANK_ACCOUNT_NUMBER, BANK_ACCOUNT_HOLDER } from './Layout'

// Khối chọn phương thức thanh toán (COD / Chuyển khoản), dùng chung cho
// form đặt hàng ở OrderModals.tsx (giỏ hàng) và ProductDetailParts.tsx (đặt hàng nhanh 1 sản phẩm).
// Cả 2 form đều có id="checkoutForm" nên input name="payment_method" là duy nhất trên trang tại 1 thời điểm.
export const PaymentMethodFields: FC = () => {
  return (
    <div class="form-group">
      <label>Phương thức thanh toán *</label>
      <div class="payment-method-options">
        <label class="payment-method-option active" onclick="selectPaymentMethod('cod', this)">
          <input type="radio" name="payment_method" value="cod" checked onchange="selectPaymentMethod('cod', this.parentElement)" />
          <i class="fas fa-money-bill-wave pm-icon"></i>
          <div>
            <div class="pm-label">Thanh toán khi nhận hàng (COD)</div>
            <div class="pm-desc">Trả tiền mặt cho shipper khi nhận hàng</div>
          </div>
        </label>
        <label class="payment-method-option" onclick="selectPaymentMethod('bank_transfer', this)">
          <input type="radio" name="payment_method" value="bank_transfer" onchange="selectPaymentMethod('bank_transfer', this.parentElement)" />
          <i class="fas fa-university pm-icon"></i>
          <div>
            <div class="pm-label">Chuyển khoản ngân hàng</div>
            <div class="pm-desc">Chuyển khoản trước, chúng tôi xác nhận và giao hàng</div>
          </div>
        </label>
      </div>
      <div id="bankInfoBox" class="bank-info-box">
        <p><strong>Ngân hàng:</strong> {BANK_NAME}</p>
        <p><strong>Số tài khoản:</strong> {BANK_ACCOUNT_NUMBER}</p>
        <p><strong>Chủ tài khoản:</strong> {BANK_ACCOUNT_HOLDER}</p>
        <p class="text-gray-500">Nội dung chuyển khoản (mã đơn hàng) sẽ hiển thị ở trang xác nhận sau khi đặt hàng.</p>
      </div>
    </div>
  )
}
