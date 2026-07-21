// ==================== HLA FreshFarm - Frontend App ====================

// ---------- Mobile menu ----------
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('mobile-menu-btn')
  const menu = document.getElementById('mobile-menu')
  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => menu.classList.toggle('hidden'))
  }

  const subBtn = document.getElementById('mobile-submenu-btn')
  const subMenu = document.getElementById('mobile-submenu')
  if (subBtn && subMenu) {
    subBtn.addEventListener('click', () => subMenu.classList.toggle('hidden'))
  }

  loadCartFromStorage()
  updateCartBadge()
})

// ---------- Helpers ----------
function formatPrice(value) {
  return Number(value).toLocaleString('vi-VN') + 'đ'
}

function showSuccessMessage(text) {
  const el = document.getElementById('successMessage')
  if (!el) return
  const msgEl = el.querySelector('[data-msg]')
  if (msgEl) msgEl.textContent = text
  el.classList.add('show')
  setTimeout(() => el.classList.remove('show'), 3000)
}

function showErrorMessage(text) {
  const el = document.getElementById('errorMessage')
  if (!el) return
  const msgEl = el.querySelector('[data-msg]') || document.getElementById('errorText')
  if (msgEl) msgEl.textContent = text
  el.classList.add('show')
  setTimeout(() => el.classList.remove('show'), 4000)
}

// ---------- Cart management ----------
let cart = []

function saveCartToStorage() {
  localStorage.setItem('hla_cart', JSON.stringify(cart))
}

function loadCartFromStorage() {
  const saved = localStorage.getItem('hla_cart')
  if (saved) {
    try { cart = JSON.parse(saved) } catch (e) { cart = [] }
  }
}

function updateCartBadge() {
  const badge = document.getElementById('cartBadge')
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  if (badge) {
    badge.textContent = totalItems
    badge.style.display = totalItems > 0 ? 'flex' : 'none'
  }
}

function addToCart(sku, productName, priceValue, imageUrl, qty) {
  qty = parseInt(qty) || 1
  if (qty < 1) qty = 1
  if (qty > 99) qty = 99

  const existing = cart.find((item) => item.sku === sku)
  if (existing) {
    existing.quantity += qty
  } else {
    cart.push({ sku, name: productName, priceValue: Number(priceValue), imageUrl, quantity: qty })
  }
  saveCartToStorage()
  updateCartBadge()
  showSuccessMessage('Đã thêm vào giỏ hàng!')
}

function addToCartFromButton(btn) {
  const sku = btn.dataset.sku
  const name = btn.dataset.name
  const price = btn.dataset.price
  const image = btn.dataset.image
  const qtyInputId = btn.dataset.qtyInput
  let qty = 1
  if (qtyInputId) {
    const input = document.getElementById(qtyInputId)
    if (input) qty = input.value
  }
  addToCart(sku, name, price, image, qty)
}

function removeFromCart(sku) {
  cart = cart.filter((item) => item.sku !== sku)
  saveCartToStorage()
  updateCartBadge()
  renderCart()
}

function updateCartItemQty(sku, qty) {
  qty = parseInt(qty) || 1
  if (qty < 1) qty = 1
  if (qty > 99) qty = 99
  const item = cart.find((i) => i.sku === sku)
  if (item) {
    item.quantity = qty
    saveCartToStorage()
    updateCartBadge()
    renderCart()
  }
}

function renderCart() {
  const container = document.getElementById('cartItemsContainer')
  const emptyEl = document.getElementById('emptyCart')
  const summaryEl = document.getElementById('cartSummary')
  if (!container) return

  if (cart.length === 0) {
    container.innerHTML = ''
    if (emptyEl) emptyEl.style.display = 'block'
    if (summaryEl) summaryEl.style.display = 'none'
    return
  }

  if (emptyEl) emptyEl.style.display = 'none'
  if (summaryEl) summaryEl.style.display = 'block'

  let html = ''
  cart.forEach((item) => {
    html += `
      <div class="cart-item">
        <img src="${item.imageUrl}" alt="${item.name}" class="cart-item-image" />
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">${formatPrice(item.priceValue)}</div>
          <div class="cart-item-controls">
            <input type="number" class="quantity-input" value="${item.quantity}" min="1" max="99"
              onchange="updateCartItemQty('${item.sku}', this.value)" />
            <button class="btn-remove" onclick="removeFromCart('${item.sku}')">
              <i class="fas fa-trash"></i> Xóa
            </button>
          </div>
        </div>
      </div>
    `
  })
  container.innerHTML = html

  const totalPrice = cart.reduce((sum, item) => sum + item.priceValue * item.quantity, 0)
  const totalEl = document.getElementById('cartTotalPrice')
  if (totalEl) totalEl.textContent = formatPrice(totalPrice)
}

function openCartModal() {
  renderCart()
  const modal = document.getElementById('cartModal')
  if (modal) modal.classList.add('show')
}

function closeCartModal() {
  const modal = document.getElementById('cartModal')
  if (modal) modal.classList.remove('show')
}

function openOrderFormModal() {
  if (cart.length === 0) {
    showErrorMessage('Giỏ hàng đang trống!')
    return
  }
  closeCartModal()
  renderOrderSummary()
  const modal = document.getElementById('orderFormModal')
  if (modal) modal.classList.add('show')
}

function closeOrderFormModal() {
  const modal = document.getElementById('orderFormModal')
  if (modal) modal.classList.remove('show')
}

function renderOrderSummary() {
  const summary = document.getElementById('orderSummary')
  if (!summary) return
  let html = ''
  cart.forEach((item) => {
    const itemTotal = item.priceValue * item.quantity
    html += `
      <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem;padding-bottom:0.5rem;border-bottom:1px solid #e5e7eb;">
        <div>
          <div style="font-weight:600;color:#374151;">${item.name}</div>
          <div style="font-size:0.875rem;color:#6b7280;">${formatPrice(item.priceValue)} x ${item.quantity}</div>
        </div>
        <div style="font-weight:600;color:#66a530;">${formatPrice(itemTotal)}</div>
      </div>
    `
  })
  summary.innerHTML = html
  const totalPrice = cart.reduce((sum, item) => sum + item.priceValue * item.quantity, 0)
  const totalEl = document.getElementById('orderTotalPrice')
  if (totalEl) totalEl.textContent = formatPrice(totalPrice)
}

// ---------- Payment method selection ----------
// Mỗi phương thức có thể có 1 khối "Thông tin chuyển khoản" riêng (id="bankInfoBox-<code>"),
// vì Admin có thể tạo nhiều phương thức chuyển khoản khác nhau qua /admin/phuong-thuc-thanh-toan.
function selectPaymentMethod(method, optionEl) {
  document.querySelectorAll('.payment-method-option').forEach((el) => el.classList.remove('active'))
  if (optionEl) optionEl.classList.add('active')

  const radios = document.querySelectorAll('input[name="payment_method"]')
  radios.forEach((r) => { r.checked = r.value === method })

  document.querySelectorAll('[id^="bankInfoBox-"]').forEach((box) => {
    if (box.id === `bankInfoBox-${method}`) {
      box.classList.add('show')
    } else {
      box.classList.remove('show')
    }
  })
}

function getSelectedPaymentMethod() {
  const checked = document.querySelector('input[name="payment_method"]:checked')
  return checked ? checked.value : 'cod'
}

// ---------- Single-product quick order (product detail pages) ----------
function openQuickOrderModal(sku, productName, priceValue, imageUrl) {
  cart = [{ sku, name: productName, priceValue: Number(priceValue), imageUrl, quantity: 1 }]
  renderOrderSummary()
  const modal = document.getElementById('orderFormModal')
  if (modal) modal.classList.add('show')
}

// ---------- Rate limiting (basic client-side guard) ----------
const ORDER_LIMIT_PER_HOUR = 5

function checkRateLimit() {
  const now = Date.now()
  const history = JSON.parse(localStorage.getItem('hla_order_history') || '[]')
  const recent = history.filter((t) => now - t < 3600000)
  if (recent.length >= ORDER_LIMIT_PER_HOUR) {
    return { allowed: false, message: 'Bạn đã đặt quá nhiều đơn trong 1 giờ. Vui lòng thử lại sau.' }
  }
  return { allowed: true }
}

function recordOrderTimestamp() {
  const now = Date.now()
  const history = JSON.parse(localStorage.getItem('hla_order_history') || '[]')
  history.push(now)
  localStorage.setItem('hla_order_history', JSON.stringify(history.filter((t) => now - t < 3600000)))
}

function generateOrderId() {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const h = String(now.getHours()).padStart(2, '0')
  const mi = String(now.getMinutes()).padStart(2, '0')
  const s = String(now.getSeconds()).padStart(2, '0')
  const r = String(Math.floor(Math.random() * 1000)).padStart(3, '0')
  return `HLA-${y}${m}${d}-${h}${mi}${s}-${r}`
}

// ---------- Order submission ----------
document.addEventListener('DOMContentLoaded', () => {
  const checkoutForm = document.getElementById('checkoutForm')
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', async function (e) {
      e.preventDefault()

      // Honeypot check
      const honeypot = document.getElementById('websiteField')
      if (honeypot && honeypot.value !== '') {
        showErrorMessage('Yêu cầu không hợp lệ.')
        return
      }

      const rate = checkRateLimit()
      if (!rate.allowed) {
        showErrorMessage(rate.message)
        return
      }

      const name = document.getElementById('orderName').value.trim()
      const phone = document.getElementById('orderPhone').value.trim()
      const email = (document.getElementById('orderEmail')?.value || '').trim()
      const address = document.getElementById('orderAddress').value.trim()
      const note = (document.getElementById('orderNote')?.value || '').trim()

      const phonePattern = /^[0-9]{10,11}$/
      if (!phonePattern.test(phone)) {
        showErrorMessage('Vui lòng nhập số điện thoại hợp lệ (10-11 số)')
        return
      }
      if (email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailPattern.test(email)) {
          showErrorMessage('Vui lòng nhập email hợp lệ')
          return
        }
      }
      if (cart.length === 0) {
        showErrorMessage('Giỏ hàng đang trống!')
        return
      }

      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
      const totalPrice = cart.reduce((sum, item) => sum + item.priceValue * item.quantity, 0)
      const orderId = generateOrderId()
      const paymentMethod = getSelectedPaymentMethod()

      const payload = {
        order: {
          order_id: orderId,
          customer_name: name,
          phone,
          email,
          address,
          note,
          total_quantity: totalItems,
          total_amount: totalPrice,
          source: 'website',
          payment_method: paymentMethod
        },
        items: cart.map((item) => ({
          sku: item.sku,
          product_name: item.name,
          price: item.priceValue,
          quantity: item.quantity,
          subtotal: item.priceValue * item.quantity
        }))
      }

      const loadingSpinner = document.getElementById('loadingSpinner')
      if (loadingSpinner) loadingSpinner.classList.add('show')
      const submitBtn = checkoutForm.querySelector('.btn-submit')
      if (submitBtn) submitBtn.disabled = true

      try {
        const response = await fetch('/api/order', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })

        if (response.ok) {
          recordOrderTimestamp()
          showSuccessMessage('Đặt hàng thành công! Chúng tôi sẽ liên hệ với bạn sớm nhất.')
          cart = []
          saveCartToStorage()
          updateCartBadge()
          closeOrderFormModal()
          checkoutForm.reset()
          setTimeout(() => {
            window.location.href = '/thanks?order_id=' + encodeURIComponent(orderId) + '&payment_method=' + encodeURIComponent(paymentMethod)
          }, 1500)
        } else {
          const errorData = await response.json().catch(() => ({}))
          showErrorMessage(errorData.error || 'Không thể xử lý đơn hàng. Vui lòng thử lại!')
        }
      } catch (err) {
        console.error('Order error:', err)
        showErrorMessage('Có lỗi xảy ra khi gửi đơn hàng. Vui lòng thử lại!')
      } finally {
        if (loadingSpinner) loadingSpinner.classList.remove('show')
        if (submitBtn) submitBtn.disabled = false
      }
    })
  }

  // Contact form submission
  const contactForm = document.getElementById('contactForm')
  if (contactForm) {
    contactForm.addEventListener('submit', async function (e) {
      e.preventDefault()
      const honeypot = document.getElementById('contactWebsiteField')
      if (honeypot && honeypot.value !== '') {
        showErrorMessage('Yêu cầu không hợp lệ.')
        return
      }

      const name = document.getElementById('contactName').value.trim()
      const phone = document.getElementById('contactPhone')?.value.trim() || ''
      const email = document.getElementById('contactEmail')?.value.trim() || ''
      const subject = document.getElementById('contactSubject')?.value.trim() || ''
      const message = document.getElementById('contactMessage').value.trim()

      if (!name || !message) {
        showErrorMessage('Vui lòng điền đầy đủ thông tin bắt buộc.')
        return
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]')
      if (submitBtn) submitBtn.disabled = true

      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, phone, email, subject, message })
        })
        if (response.ok) {
          showSuccessMessage('Gửi liên hệ thành công! Chúng tôi sẽ phản hồi sớm nhất.')
          contactForm.reset()
        } else {
          const errorData = await response.json().catch(() => ({}))
          showErrorMessage(errorData.error || 'Không thể gửi liên hệ. Vui lòng thử lại!')
        }
      } catch (err) {
        console.error('Contact error:', err)
        showErrorMessage('Có lỗi xảy ra. Vui lòng thử lại!')
      } finally {
        if (submitBtn) submitBtn.disabled = false
      }
    })
  }
})

// ---------- Product filter (products listing page) ----------
function filterProducts(category, btn) {
  document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'))
  if (btn) btn.classList.add('active')

  document.querySelectorAll('.product-card').forEach((card) => {
    if (category === 'all' || card.dataset.category === category) {
      card.style.display = ''
    } else {
      card.style.display = 'none'
    }
  })
}
