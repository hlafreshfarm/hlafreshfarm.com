import type { FC } from 'hono/jsx'
import { PaymentMethodFields } from './PaymentMethodFields'
import type { PaymentMethod } from '../lib/db-payment-methods'

// Component chứa: nút giỏ hàng nổi, modal giỏ hàng, modal đặt hàng, toast thông báo, loading spinner
// Dùng chung cho trang /products và các trang chi tiết sản phẩm

interface OrderModalsProps {
  paymentMethods: PaymentMethod[]
}

export const OrderModals: FC<OrderModalsProps> = ({ paymentMethods }) => {
  return (
    <>
      {/* Floating cart button */}
      <button
        onclick="openCartModal()"
        class="fixed bottom-6 right-6 z-30 gradient-green text-white w-16 h-16 rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition"
        aria-label="Giỏ hàng"
      >
        <i class="fas fa-shopping-cart text-2xl"></i>
        <span id="cartBadge" class="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center" style="display:none;">0</span>
      </button>

      {/* Cart Modal */}
      <div id="cartModal" class="modal">
        <div class="modal-content">
          <div class="modal-header">
            <div class="modal-close" onclick="closeCartModal()">&times;</div>
            <h3><i class="fas fa-shopping-cart mr-2"></i>Giỏ Hàng Của Bạn</h3>
          </div>
          <div class="modal-body">
            <div id="emptyCart" class="empty-cart" style="display:none;">
              <i class="fas fa-shopping-cart"></i>
              <p>Giỏ hàng đang trống</p>
            </div>
            <div id="cartItemsContainer"></div>
            <div id="cartSummary" class="cart-summary" style="display:none;">
              <div class="cart-total">
                <span>Tổng cộng:</span>
                <span id="cartTotalPrice">0đ</span>
              </div>
            </div>
            <div class="form-actions">
              <button class="btn-detail" onclick="closeCartModal()">Tiếp tục mua</button>
              <button class="btn-submit" onclick="openOrderFormModal()">Đặt Hàng Ngay</button>
            </div>
          </div>
        </div>
      </div>

      {/* Order Form Modal */}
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
              {/* Honeypot field - ẩn khỏi người dùng, chống bot */}
              <input type="text" id="websiteField" name="website" style="position:absolute;left:-9999px;" tabindex="-1" autocomplete="off" />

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
                <label for="orderNote">Ghi chú (tùy chọn)</label>
                <textarea id="orderNote" class="form-input"></textarea>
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

      {/* Toast messages */}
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

      {/* Loading spinner */}
      <div id="loadingSpinner" class="loading-spinner">
        <div class="spinner"></div>
      </div>
    </>
  )
}
