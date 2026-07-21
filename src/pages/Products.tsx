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

// Metadata trực quan (badge gradient / icon) theo từng "theme" sản phẩm — khớp với
// thiết kế mẫu products.html. Không cần thêm cột DB mới vì suy ra được từ p.theme có sẵn.
interface ThemeMeta {
  badgeGradient: string
  badgeIcon: string
  iconClass?: string
  iconStyle?: string
  featureIconClass: string
}

const THEME_META: Record<string, ThemeMeta> = {
  'theme-nhangvetiver': { badgeGradient: 'gradient-green', badgeIcon: 'fa-star', iconClass: 'text-green-600', featureIconClass: 'text-green-600' },
  'theme-nuvetiver': { badgeGradient: 'gradient-nu', badgeIcon: 'fa-leaf', iconStyle: 'color:#8b6f47;', featureIconClass: 'text-yellow-600' },
  'theme-thaomoc': { badgeGradient: 'gradient-herbal', badgeIcon: 'fa-spa', iconStyle: 'color:#5d8c4b;', featureIconClass: 'text-green-600' },
  'theme-nutram': { badgeGradient: 'gradient-incense', badgeIcon: 'fa-om', iconStyle: 'color:#c9a76b;', featureIconClass: 'text-yellow-600' },
  'theme-hongtreogio': { badgeGradient: 'gradient-orange', badgeIcon: 'fa-gift', iconClass: 'text-orange-600', featureIconClass: 'text-orange-600' },
  'theme-khoaideoqb': { badgeGradient: 'gradient-khoai', badgeIcon: 'fa-home', iconClass: 'text-yellow-600', featureIconClass: 'text-yellow-600' }
}
const DEFAULT_THEME_META: ThemeMeta = { badgeGradient: 'gradient-green', badgeIcon: 'fa-star', iconClass: 'text-green-600', featureIconClass: 'text-green-600' }

// Icon cho từng danh mục ở bộ lọc — khớp thiết kế mẫu (Nhang: fa-fire, Nụ: fa-spa, Đặc sản: fa-gift)
const CATEGORY_ICON: Record<string, string> = {
  'nhang-thom': 'fa-fire',
  'nu-huong-thao-moc': 'fa-spa',
  'dac-san-que': 'fa-gift'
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
      <section
        class="relative bg-cover bg-center min-h-[70vh] flex items-center"
        style="background-image: url('/static/images/qb.webp');"
      >
        <div class="hero-overlay absolute inset-0"></div>
        <div class="container mx-auto px-4 relative z-10 text-center text-white py-20">
          <div class="max-w-4xl mx-auto">
            <div class="inline-block bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 float-animation">
              <i class="fas fa-leaf mr-2"></i>Sản Phẩm Từ Thiên Nhiên
            </div>

            <h1 class="text-5xl md:text-7xl font-black heading-font mb-6 leading-tight" style="text-shadow: 2px 2px 8px rgba(0,0,0,0.5);">
              Nông Sản Sạch<br />
              Từ Quê Hương
            </h1>

            <p class="text-xl md:text-2xl mb-4 text-gray-100">
              100% tự nhiên – Thủ công truyền thống – Không hóa chất
            </p>

            <p class="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
              Từ đất Quảng Bình đến tay bạn, mỗi sản phẩm đều mang theo tình yêu thiên nhiên và sự chăm sóc tận tâm
            </p>

            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#sanpham" class="gradient-green text-white px-10 py-4 rounded-full text-lg font-bold hover:opacity-90 transition shadow-2xl">
                <i class="fas fa-shopping-bag mr-2"></i>
                Khám Phá Sản Phẩm
              </a>
              <a href={SITE_PHONE_LINK} class="bg-white text-green-700 px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition shadow-2xl">
                <i class="fas fa-phone-alt mr-2"></i>
                Tư vấn: {SITE_PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Products grid */}
      <section id="sanpham" class="section-padding" style="background-color:#faf8f3;">
        <div class="container mx-auto px-4">
          <div class="text-center mb-12">
            <div class="inline-block bg-green-100 px-6 py-3 rounded-full mb-6">
              <i class="fas fa-box-open mr-2 text-green-600"></i>
              <span class="font-semibold text-green-700">Sản Phẩm HLA FreshFarm</span>
            </div>

            <h2 class="text-4xl md:text-5xl font-bold heading-font mb-4" style="color:#5a4a3a;">
              Sản Phẩm Của Chúng Tôi
            </h2>

            <p class="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Những sản phẩm nông sản sạch lý tưởng được sản xuất thủ công từ Quảng Bình
            </p>

            <div class="category-filter">
              <button class="filter-btn active" onclick="filterProducts('all', this)">
                <i class="fas fa-th mr-2"></i>Tất Cả
              </button>
              {categories.map((cat) => (
                <button class="filter-btn" onclick={`filterProducts('${cat.slug}', this)`}>
                  <i class={`fas ${CATEGORY_ICON[cat.slug] || 'fa-tag'} mr-2`}></i>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {products.map((p) => {
              const qtyId = `qty-${p.slug}`
              const meta = (p.theme && THEME_META[p.theme]) || DEFAULT_THEME_META
              return (
                <div class={`product-card ${p.theme || ''}`} data-category={p.category_slug}>
                  <div class="product-image">
                    <img src={p.image || ''} alt={p.name} loading="lazy" />
                    {p.badge ? (
                      <span class={`product-badge ${meta.badgeGradient}`}>
                        <i class={`fas ${meta.badgeIcon} mr-1`}></i>{p.badge}
                      </span>
                    ) : null}
                  </div>
                  <div class="product-content">
                    <h3 class="product-title heading-font">
                      <i class={`fas ${p.icon || 'fa-box'} mr-2 ${meta.iconClass || ''}`} style={meta.iconStyle || ''}></i>
                      {p.name}
                    </h3>
                    <p class="product-desc">{p.short_desc}</p>
                    <div class="product-features">
                      {p.features.map((f) => (
                        <span class="feature-tag"><i class={`fas fa-check mr-1 ${meta.featureIconClass}`}></i>{f}</span>
                      ))}
                    </div>
                    <div class="price-quantity-row">
                      <div class="product-price">
                        <span class="price-original">{formatPrice(p.price_original)}</span>
                        <span class="price-sale"><i class="fas fa-tag mr-1"></i>{formatPrice(p.price_sale)}</span>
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
                    <div class="product-actions">
                      <a href={`/products/${p.slug}`} class="btn-detail">
                        <i class="fas fa-info-circle mr-1"></i>Chi tiết
                      </a>
                      <button
                        class="btn-buy-now"
                        onclick={`openQuickOrderModal('${p.sku}', '${p.name.replace(/'/g, "\\'")}', ${p.price_sale}, '${p.image || ''}')`}
                      >
                        <i class="fas fa-shopping-bag mr-1"></i>Mua ngay
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4">
          <div class="max-w-6xl mx-auto">
            <div class="text-center mb-12">
              <div class="inline-block bg-green-100 px-6 py-3 rounded-full mb-6">
                <i class="fas fa-award mr-2 text-green-600"></i>
                <span class="font-semibold text-green-700">Cam Kết Của Chúng Tôi</span>
              </div>

              <h2 class="text-4xl md:text-5xl font-bold heading-font mb-4" style="color:#5a4a3a;">
                Tại Sao Nên Chọn HLA FreshFarm?
              </h2>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div class="text-center p-6 rounded-2xl bg-green-50 hover:shadow-lg transition">
                <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 flex items-center justify-center">
                  <i class="fas fa-leaf text-3xl text-green-600"></i>
                </div>
                <h3 class="text-lg font-bold mb-2" style="color:#5a4a3a;">100% Tự Nhiên</h3>
                <p class="text-gray-600 text-sm">Không hóa chất, không chất bảo quản</p>
              </div>

              <div class="text-center p-6 rounded-2xl bg-yellow-50 hover:shadow-lg transition">
                <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-yellow-100 flex items-center justify-center">
                  <i class="fas fa-hand-holding-heart text-3xl text-yellow-600"></i>
                </div>
                <h3 class="text-lg font-bold mb-2" style="color:#5a4a3a;">Thủ Công</h3>
                <p class="text-gray-600 text-sm">Làm bằng tay, tỉ mỉ từng chi tiết</p>
              </div>

              <div class="text-center p-6 rounded-2xl bg-orange-50 hover:shadow-lg transition">
                <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-orange-100 flex items-center justify-center">
                  <i class="fas fa-shipping-fast text-3xl text-orange-600"></i>
                </div>
                <h3 class="text-lg font-bold mb-2" style="color:#5a4a3a;">Giao Toàn Quốc</h3>
                <p class="text-gray-600 text-sm">Nhanh chóng, an toàn, thanh toán COD</p>
              </div>

              <div class="text-center p-6 rounded-2xl bg-blue-50 hover:shadow-lg transition">
                <div class="w-16 h-16 mx-auto mb-4 rounded-full bg-blue-100 flex items-center justify-center">
                  <i class="fas fa-undo-alt text-3xl text-blue-600"></i>
                </div>
                <h3 class="text-lg font-bold mb-2" style="color:#5a4a3a;">Đổi Trả Dễ Dàng</h3>
                <p class="text-gray-600 text-sm">100% nếu không đúng chất lượng</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section class="section-padding gradient-green text-white text-center">
        <div class="container mx-auto px-4">
          <div class="max-w-3xl mx-auto">
            <h2 class="text-4xl md:text-5xl font-bold heading-font mb-6">
              Bắt Đầu Trải Nghiệm<br />
              Sản Phẩm Tự Nhiên
            </h2>
            <p class="text-xl md:text-2xl mb-8 text-white/90">
              Đặt hàng ngay hôm nay để nhận ưu đãi đặc biệt<br />
              Giao tận nhà – Thanh toán khi nhận hàng
            </p>

            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact" class="bg-white text-green-700 px-10 py-5 rounded-full text-xl font-bold hover:bg-gray-100 transition shadow-2xl">
                <i class="fas fa-shopping-cart mr-2"></i>
                ĐẶT HÀNG NGAY
              </a>
              <a href={SITE_PHONE_LINK} class="bg-white/20 backdrop-blur-sm text-white border-2 border-white px-10 py-5 rounded-full text-xl font-bold hover:bg-white/30 transition shadow-2xl">
                <i class="fas fa-phone-alt mr-2"></i>
                {SITE_PHONE}
              </a>
            </div>

            <div class="mt-12 grid md:grid-cols-3 gap-6 text-white/90">
              <div>
                <i class="fas fa-shipping-fast text-4xl mb-3"></i>
                <p class="font-semibold">Giao hàng toàn quốc</p>
                <p class="text-sm">Nhanh chóng – An toàn</p>
              </div>
              <div>
                <i class="fas fa-money-bill-wave text-4xl mb-3"></i>
                <p class="font-semibold">Thanh toán COD</p>
                <p class="text-sm">Nhận hàng mới thanh toán</p>
              </div>
              <div>
                <i class="fas fa-headset text-4xl mb-3"></i>
                <p class="font-semibold">Hỗ trợ 7:00 - 20:00</p>
                <p class="text-sm">Tư vấn nhiệt tình</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <OrderModals paymentMethods={paymentMethods} />
    </Layout>
  )
}
