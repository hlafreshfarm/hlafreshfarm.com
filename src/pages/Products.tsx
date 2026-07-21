import type { FC } from 'hono/jsx'
import { Layout, SITE_PHONE_LINK, SITE_PHONE } from '../components/Layout'
import { formatPrice, type Product, type Category } from '../lib/db-products'
import { OrderModals } from '../components/OrderModals'
import type { NavProduct } from '../components/Layout'
import type { PaymentMethod } from '../lib/db-payment-methods'

interface ProductsProps {
  products: Product[]
  categories: Category[]
  navProducts: NavProduct[]
  paymentMethods: PaymentMethod[]
}

export const Products: FC<ProductsProps> = ({ products, categories, navProducts, paymentMethods }) => {
  return (
    <Layout
      title="Sản Phẩm - Nông Sản Sạch Từ Quê Hương | HLA FreshFarm"
      description="Khám phá các sản phẩm nông sản sạch từ Quảng Bình: Nhang Thơm, Nụ Hương Thảo Mộc, Đặc Sản Quê. 100% tự nhiên, thủ công truyền thống."
      activePath="/products"
      navProducts={navProducts}
    >
      {/* Hero */}
      <section class="relative gradient-bg text-white py-20">
        <div class="container mx-auto px-4 text-center max-w-3xl">
          <div class="inline-block bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 floating">
            <i class="fas fa-leaf mr-2"></i>Sản Phẩm HLA FreshFarm
          </div>
          <h1 class="text-4xl md:text-5xl font-black heading-font mb-6">Sản Phẩm Của Chúng Tôi</h1>
          <p class="text-xl text-gray-200 mb-2">100% tự nhiên – Thủ công truyền thống – Không hóa chất</p>
          <p class="text-gray-300">Từ đất Quảng Bình đến tay bạn, mỗi sản phẩm đều mang theo tình yêu thiên nhiên và sự chăm sóc tận tâm</p>
        </div>
      </section>

      {/* Products grid */}
      <section id="sanpham" class="section-padding bg-white">
        <div class="container mx-auto px-4">
          <div class="category-filter">
            <button class="filter-btn active" onclick="filterProducts('all', this)">Tất cả</button>
            {categories.map((cat) => (
              <button class="filter-btn" onclick={`filterProducts('${cat.slug}', this)`}>{cat.name}</button>
            ))}
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((p) => {
              const qtyId = `qty-${p.slug}`
              return (
                <div class={`product-card ${p.theme || ''}`} data-category={p.category_slug}>
                  <div class="product-image">
                    <img src={p.image || ''} alt={p.name} loading="lazy" />
                    {p.badge ? <span class="product-badge gradient-green">{p.badge}</span> : null}
                  </div>
                  <div class="product-content">
                    <h3 class="product-title">{p.name}</h3>
                    <p class="product-desc">{p.short_desc}</p>
                    <div class="product-features">
                      {p.features.map((f) => <span class="feature-tag">{f}</span>)}
                    </div>
                    <div class="price-quantity-row">
                      <div class="product-price">
                        <span class="price-original">{formatPrice(p.price_original)}</span>
                        <span class="price-sale">{formatPrice(p.price_sale)}</span>
                      </div>
                      <div class="quantity-control">
                        <input type="number" id={qtyId} value="1" min="1" max="99" />
                        <button
                          class="btn-add-cart"
                          data-sku={p.sku}
                          data-name={p.name}
                          data-price={p.price_sale}
                          data-image={p.image || ''}
                          data-qty-input={qtyId}
                          onclick="addToCartFromButton(this)"
                        >
                          <i class="fas fa-cart-plus"></i>
                        </button>
                      </div>
                    </div>
                    <a href={`/products/${p.slug}`} class="btn-view-detail">Xem Chi Tiết <i class="fas fa-arrow-right ml-1"></i></a>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-12">
            <div class="badge-green mb-4">Cam Kết Của Chúng Tôi</div>
            <h2 class="text-3xl md:text-4xl font-bold heading-font" style="color:#5a4a3a;">Tại Sao Nên Chọn HLA FreshFarm?</h2>
          </div>
          <div class="grid md:grid-cols-4 gap-8 text-center">
            <div class="contact-card p-6">
              <i class="fas fa-leaf text-4xl text-green-600 mb-4"></i>
              <h3 class="font-bold mb-2">100% Tự Nhiên</h3>
              <p class="text-gray-600 text-sm">Không hóa chất, không chất bảo quản</p>
            </div>
            <div class="contact-card p-6">
              <i class="fas fa-hands text-4xl text-green-600 mb-4"></i>
              <h3 class="font-bold mb-2">Thủ Công</h3>
              <p class="text-gray-600 text-sm">Làm bằng tay, tỉ mỉ từng chi tiết</p>
            </div>
            <div class="contact-card p-6">
              <i class="fas fa-truck text-4xl text-green-600 mb-4"></i>
              <h3 class="font-bold mb-2">Giao Toàn Quốc</h3>
              <p class="text-gray-600 text-sm">Nhanh chóng, an toàn, thanh toán COD</p>
            </div>
            <div class="contact-card p-6">
              <i class="fas fa-undo text-4xl text-green-600 mb-4"></i>
              <h3 class="font-bold mb-2">Đổi Trả Dễ Dàng</h3>
              <p class="text-gray-600 text-sm">100% nếu không đúng chất lượng</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section class="gradient-green py-16 text-white">
        <div class="container mx-auto px-4 text-center">
          <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4">Bắt Đầu Trải Nghiệm Sản Phẩm Tự Nhiên</h2>
          <p class="text-lg mb-8 opacity-90">Đặt hàng ngay hôm nay để nhận ưu đãi đặc biệt. Giao tận nhà – Thanh toán khi nhận hàng</p>
          <div class="flex flex-wrap justify-center gap-6 text-sm font-semibold mb-8">
            <div><i class="fas fa-truck mr-2"></i>Giao hàng toàn quốc</div>
            <div><i class="fas fa-money-bill-wave mr-2"></i>Thanh toán COD</div>
            <div><i class="fas fa-headset mr-2"></i>Hỗ trợ 7:00 - 20:00</div>
          </div>
          <a href={SITE_PHONE_LINK} class="bg-white text-green-700 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition inline-block">
            <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
          </a>
        </div>
      </section>

      <OrderModals paymentMethods={paymentMethods} />
    </Layout>
  )
}
