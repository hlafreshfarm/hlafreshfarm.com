import type { FC } from 'hono/jsx'
import { formatPrice } from '../lib/db-products'
import { PaymentMethodFields } from './PaymentMethodFields'
import type { PaymentMethod } from '../lib/db-payment-methods'

interface QuickOrderButtonProps {
  sku: string
  name: string
  price: number
  image: string
  label?: string
}

export const QuickOrderButton: FC<QuickOrderButtonProps> = ({ sku, name, price, image, label }) => {
  return (
    <button
      class="btn-submit"
      onclick={`openQuickOrderModal('${sku}', '${name.replace(/'/g, "\\'")}', ${price}, '${image}')`}
    >
      <i class="fas fa-shopping-cart mr-2"></i>{label || 'Đặt Hàng Ngay'}
    </button>
  )
}

interface PriceBlockProps {
  priceOriginal: number
  priceSale: number
}

export const PriceBlock: FC<PriceBlockProps> = ({ priceOriginal, priceSale }) => {
  return (
    <div class="flex items-center gap-4 justify-center">
      <span class="price-original text-2xl">{formatPrice(priceOriginal)}</span>
      <span class="price-sale text-4xl">{formatPrice(priceSale)}</span>
    </div>
  )
}

export const ProductToastAndSpinner: FC = () => {
  return (
    <>
      <div id="successMessage" class="success-message">
        <i class="fas fa-check-circle" style="font-size:1.5rem;"></i>
        <div>
          <strong>Thành công!</strong>
          <p data-msg style="font-size:0.875rem;margin-top:0.25rem;">Chúng tôi sẽ liên hệ với bạn sớm nhất.</p>
        </div>
      </div>
      <div id="errorMessage" class="error-message">
        <i class="fas fa-exclamation-circle" style="font-size:1.5rem;"></i>
        <div>
          <strong>Có lỗi xảy ra!</strong>
          <p id="errorText" data-msg style="font-size:0.875rem;margin-top:0.25rem;">Vui lòng thử lại sau.</p>
        </div>
      </div>
      <div id="loadingSpinner" class="loading-spinner">
        <div class="spinner"></div>
      </div>
    </>
  )
}

// Modal đặt hàng nhanh cho 1 sản phẩm (dùng chung form #checkoutForm)
interface QuickOrderFormModalProps {
  paymentMethods: PaymentMethod[]
}

export const QuickOrderFormModal: FC<QuickOrderFormModalProps> = ({ paymentMethods }) => {
  return (
    <div id="orderFormModal" class="modal">
      <div class="modal-content">
        <div class="modal-header">
          <div class="modal-close" onclick="closeOrderFormModal()">&times;</div>
          <h3><i class="fas fa-clipboard-list mr-2"></i>Thông Tin Đặt Hàng</h3>
        </div>
        <div class="modal-body">
          <div id="orderSummary" class="mb-4"></div>
          <div class="cart-summary mb-4">
            <div class="cart-total">
              <span>Tổng tiền:</span>
              <span id="orderTotalPrice">0đ</span>
            </div>
          </div>
          <form id="checkoutForm">
            <input type="text" id="websiteField" style="position:absolute;left:-9999px;" tabindex="-1" autocomplete="off" />
            <div class="form-group">
              <label for="orderName">Họ và tên *</label>
              <input type="text" id="orderName" class="form-input" required />
            </div>
            <div class="form-group">
              <label for="orderPhone">Số điện thoại *</label>
              <input type="tel" id="orderPhone" class="form-input" required pattern="[0-9]{10,11}" />
            </div>
            <div class="form-group">
              <label for="orderEmail">Email (tùy chọn)</label>
              <input type="email" id="orderEmail" class="form-input" />
            </div>
            <div class="form-group">
              <label for="orderAddress">Địa chỉ giao hàng *</label>
              <textarea id="orderAddress" class="form-input" required></textarea>
            </div>
            <div class="form-group">
              <label for="orderNote">Số lượng / Ghi chú</label>
              <textarea id="orderNote" class="form-input" placeholder="Ví dụ: 2 hộp"></textarea>
            </div>
            <PaymentMethodFields methods={paymentMethods} />
            <div class="form-actions">
              <button type="button" class="btn-detail" onclick="closeOrderFormModal()">Quay lại</button>
              <button type="submit" class="btn-submit">Xác Nhận Đặt Hàng</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
