import type { FC } from 'hono/jsx'
import { Layout, SITE_PHONE_LINK, SITE_PHONE } from '../../components/Layout'
import type { NavProduct } from '../../components/Layout'
import type { PaymentMethod } from '../../lib/db-payment-methods'
import type { Product } from '../../lib/db-products'
import { QuickOrderButton, PriceBlock, ProductToastAndSpinner, QuickOrderFormModal } from '../../components/ProductDetailParts'

interface PageProps {
  product: Product
  navProducts?: NavProduct[]
  paymentMethods?: PaymentMethod[]
}

export const NuThaoMocPage: FC<PageProps> = ({ product: p, navProducts = [], paymentMethods = [] }) => {
  return (
    <Layout
      title="Nụ Thảo Mộc - Bình An, Thư Thái, Thanh Tẩy | HLA FreshFarm"
      description="Nụ thảo mộc HLA FreshFarm - 95% bột thảo mộc tự nhiên từ ngải cứu, vỏ bưởi, tía tô, sả, Vetiver. Hương thanh sạch, khử mùi, xua côn trùng. Phù hợp thiền, yoga, spa, thanh tẩy không gian."
      activePath="/products/nu-thao-moc"
      ogImage={p.image}
      navProducts={navProducts}
    >
      {/* Hero */}
      <section class={`relative gradient-bg text-white py-16 ${p.theme}`}>
        <div class="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div class="badge-warm mb-4">{p.badge || 'Thảo mộc tự nhiên'}</div>
            <h1 class="text-4xl font-black heading-font mb-6">Nụ Thảo Mộc HLA FreshFarm</h1>
            <p class="text-gray-200 mb-6">
              Hương thơm thanh – tự nhiên – ấm dịu. Thanh lọc không khí – thư giãn – khử mùi hiệu quả.
            </p>
            <div class="grid grid-cols-3 gap-4 mb-8 text-center">
              <div><div class="text-2xl mb-1">📦</div><p class="text-sm">{p.unit || '20 nụ / hộp'}</p></div>
              <div><div class="text-2xl mb-1">⏳</div><p class="text-sm">20-30 phút<br/>mỗi nụ</p></div>
              <div><div class="text-2xl mb-1">🧘</div><p class="text-sm">Thiền – Yoga<br/>Spa – Nhà ở</p></div>
            </div>
            <div class="flex gap-4">
              <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            </div>
          </div>
          <img src={p.image} alt={p.name} class="floating rounded-2xl shadow-2xl w-full object-cover" />
        </div>
      </section>

      {/* Opening zen quote */}
      <section class="section-padding beige-bg">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <p class="quote-large text-left mx-auto max-w-xl" style="border-left-color:#7fb069;">
            Từ những loại thảo mộc quen thuộc trong đời sống người Việt, chúng tôi phối trộn, nén lại
            và thổi vào đó <strong style="color:#5d8c4b;">một nhịp sống chậm</strong>.
          </p>
          <p class="text-gray-600 mt-4">Không gian được làm sạch. Hơi thở trở nên nhẹ. Và tâm trí dần yên.</p>
        </div>
      </section>

      {/* Nụ Thảo Mộc là gì? */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-green text-sm uppercase tracking-widest mb-4 inline-block">Giới thiệu</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5d8c4b;">🌿 Nụ Thảo Mộc Là Gì?</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <img src="/static/images/Nu-thao-moc.webp" alt="Nụ Thảo Mộc HLA FreshFarm - xông hương tự nhiên" class="rounded-2xl shadow-xl w-full object-cover" />
            </div>
            <div class="space-y-4">
              <p class="text-gray-700">
                Nụ thảo mộc là dạng <strong style="color:#5d8c4b;">xông hương tự nhiên</strong>, được nén từ{' '}
                <strong style="color:#8b6f47;">nhiều loại lá, vỏ, rễ cây quen thuộc</strong> trong đời sống người Việt.
              </p>
              <p class="text-gray-700">Khi đốt lên, mùi hương lan tỏa nhẹ nhàng – không nồng – không gắt – không hóa chất.</p>
              <p class="quote-large text-left" style="border-left-color:#7fb069; font-size:1.1rem; line-height:1.75rem;">
                Không phải để "làm thơm nhanh" mà để <strong>làm sạch và cân bằng</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Thành phần từ thiên nhiên */}
      <section class="section-padding" style="background-color:#e8f3e0;">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-warm text-sm uppercase tracking-widest mb-4 inline-block">Thành phần</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5d8c4b;">🌿 Thành Phần Từ Thiên Nhiên</h2>
            <p class="text-gray-600">Nụ thảo mộc HLA FreshFarm gồm:</p>
          </div>
          <div class="flex flex-wrap justify-center gap-3 mb-10">
            {['Lá ngải cứu', 'Vỏ bưởi', 'Lá tía tô', 'Bột Vetiver', 'Sả', 'Lá trầm'].map((tag) => (
              <span class="feature-tag" style="background:white; color:#5d8c4b; font-weight:600;">{tag}</span>
            ))}
          </div>
          <div class="grid md:grid-cols-2 gap-8 mb-8">
            <div class="bg-white p-6 rounded-2xl text-center shadow-lg">
              <div class="text-5xl font-black mb-2" style="color:#7fb069;">95%</div>
              <h3 class="font-bold mb-1">Bột thảo mộc tự nhiên</h3>
              <p class="text-gray-600 text-sm">Từ lá, vỏ, rễ cây quen thuộc trong đời sống người Việt</p>
            </div>
            <div class="bg-white p-6 rounded-2xl text-center shadow-lg">
              <div class="text-5xl font-black mb-2" style="color:#d4a574;">5%</div>
              <h3 class="font-bold mb-1">Keo bời lời</h3>
              <p class="text-gray-600 text-sm">Chất kết dính tự nhiên, an toàn với sức khỏe</p>
            </div>
          </div>
          <div class="bg-white p-6 rounded-2xl shadow-lg text-center">
            <div class="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-10">
              <div class="flex items-center text-green-600"><i class="fas fa-check-circle text-3xl mr-3"></i><span class="font-semibold">Không hương liệu</span></div>
              <div class="flex items-center text-green-600"><i class="fas fa-check-circle text-3xl mr-3"></i><span class="font-semibold">Không phụ gia hóa học</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Hương thơm & cảm nhận */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-green text-sm uppercase tracking-widest mb-4 inline-block">Trải nghiệm</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5d8c4b;">🌿 Hương Thơm & Cảm Nhận</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div class="space-y-6">
              <div>
                <h3 class="text-xl font-bold mb-3" style="color:#5d8c4b;"><i class="fas fa-spa mr-2"></i>Hương nụ thảo mộc:</h3>
                <ul class="space-y-2 text-gray-700">
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#7fb069;"></i><span>Thanh, sạch, thoáng</span></li>
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#7fb069;"></i><span>Có chiều sâu, không "mùi công nghiệp"</span></li>
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#7fb069;"></i><span>Ấm nhẹ, dễ chịu với mọi độ tuổi</span></li>
                </ul>
              </div>
              <div>
                <h3 class="text-xl font-bold mb-3" style="color:#8b6f47;"><i class="fas fa-users mr-2"></i>Phù hợp:</h3>
                <ul class="space-y-2 text-gray-700">
                  <li class="flex items-start"><i class="fas fa-check mr-3 mt-1" style="color:#7fb069;"></i><span>Người nhạy mùi</span></li>
                  <li class="flex items-start"><i class="fas fa-check mr-3 mt-1" style="color:#7fb069;"></i><span>Gia đình có trẻ nhỏ, người lớn tuổi</span></li>
                  <li class="flex items-start"><i class="fas fa-check mr-3 mt-1" style="color:#7fb069;"></i><span>Không gian kín cần làm sạch khí</span></li>
                </ul>
              </div>
            </div>
            <div>
              <img src="/static/images/thien-dinh-voi-tram-huong.webp" alt="Thiền định với hương thảo mộc thanh nhẹ" class="rounded-2xl shadow-xl w-full object-cover mb-6" />
              <p class="quote-large text-left" style="border-left-color:#7fb069; font-size:1.05rem;">
                Một nụ thảo mộc cháy lên, không gian như vừa được "thở".
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Thời gian cháy & cách dùng */}
      <section class="section-padding" style="background-color:#fef9f3;">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-warm text-sm uppercase tracking-widest mb-4 inline-block">Hướng dẫn</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5d8c4b;">🌿 Thời Gian Cháy & Cách Dùng</h2>
          </div>
          <div class="grid md:grid-cols-3 gap-6 mb-10">
            {[
              ['fa-hourglass-half', '20-30 phút / nụ', 'Thời gian cháy vừa phải', '#7fb069'],
              ['fa-fire-alt', 'Đốt trên đế chịu nhiệt', 'An toàn, dễ sử dụng', '#d4a574'],
              ['fa-wind', 'Không cần quạt mạnh', 'Tự nhiên lan tỏa', '#7fb069']
            ].map(([icon, title, desc, color]) => (
              <div class="contact-card bg-white p-6 rounded-xl text-center">
                <i class={`fas ${icon} text-4xl mb-3`} style={`color:${color};`}></i>
                <h3 class="font-bold mb-1" style="color:#5a4a3a;">{title}</h3>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <div class="bg-white p-8 rounded-2xl shadow-lg">
            <h3 class="text-xl font-bold mb-6 text-center" style="color:#5d8c4b;"><i class="fas fa-lightbulb mr-2"></i>Gợi ý sử dụng</h3>
            <div class="grid md:grid-cols-2 gap-6">
              <div class="flex items-start">
                <i class="fas fa-bed text-3xl mr-4 mt-1" style="color:#7fb069;"></i>
                <div>
                  <h4 class="font-bold mb-1" style="color:#5a4a3a;">Phòng ngủ, phòng làm việc</h4>
                  <p class="text-gray-600 text-sm">1 nụ cho không gian 15-20m²</p>
                </div>
              </div>
              <div class="flex items-start">
                <i class="fas fa-couch text-3xl mr-4 mt-1" style="color:#d4a574;"></i>
                <div>
                  <h4 class="font-bold mb-1" style="color:#5a4a3a;">Phòng khách, spa, cửa tiệm</h4>
                  <p class="text-gray-600 text-sm">1-2 nụ cho không gian rộng hơn</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Order / CTA */}
      <section id="order-form" class="section-padding gradient-herbal text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <div class="badge-warm mb-4" style="background:rgba(255,255,255,0.25);">🎁 Ưu Đãi Đặc Biệt Hôm Nay</div>
          <h2 class="text-3xl font-bold heading-font mb-4">Đặt Hàng Nụ Thảo Mộc {p.unit || '20 nụ/hộp'}</h2>
          <p class="text-gray-100 mb-6">Mang hương thảo mộc tự nhiên về không gian sống của bạn</p>
          <PriceBlock priceOriginal={p.price_original} priceSale={p.price_sale} />
          <p class="text-gray-100 mt-4 mb-8">
            🎁 Đóng gói cẩn thận &nbsp;|&nbsp; Giao nhanh toàn quốc &nbsp;|&nbsp; Hoàn tiền 100% nếu không hài lòng
          </p>
          <div class="flex justify-center gap-4 flex-wrap">
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            <a href={SITE_PHONE_LINK} class="border-2 border-white text-white px-6 py-4 rounded-xl font-bold hover:bg-white hover:text-[#5d8c4b] transition">
              <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Công dụng chính */}
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-green text-sm uppercase tracking-widest mb-4 inline-block">Lợi ích</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5d8c4b;">🌿 Công Dụng Chính</h2>
          </div>
          <h3 class="text-xl font-bold text-center mb-6" style="color:#5d8c4b;">Công dụng nổi bật</h3>
          <div class="grid md:grid-cols-4 gap-6 mb-12">
            {[
              ['fa-wind', 'Thanh lọc không khí', 'Làm sạch không gian tự nhiên', '#7fb069'],
              ['fa-spray-can', 'Khử mùi tự nhiên', 'Hiệu quả lâu dài', '#d4a574'],
              ['fa-spa', 'Thư giãn, dễ ngủ', 'Giảm căng thẳng', '#7fb069'],
              ['fa-heart', 'Bình an, dễ chịu', 'Tạo cảm giác ấm áp', '#d4a574']
            ].map(([icon, title, desc, color]) => (
              <div class="contact-card bg-white p-6 rounded-xl text-center">
                <i class={`fas ${icon} text-4xl mb-3`} style={`color:${color};`}></i>
                <h4 class="font-bold mb-1" style="color:#5a4a3a;">{title}</h4>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <div class="bg-white p-8 rounded-2xl shadow-lg">
            <h3 class="text-xl font-bold mb-6 text-center" style="color:#5d8c4b;"><i class="fas fa-map-signs mr-2"></i>Ứng dụng thực tế</h3>
            <div class="grid md:grid-cols-3 gap-6">
              {[
                ['fa-om', 'Thiền – Yoga – Spa', 'Tạo không gian tĩnh lặng, thư thái'],
                ['fa-home', 'Phòng khách – Phòng ngủ', 'Làm sạch không khí gia đình'],
                ['fa-store', 'Xông nhà, xông cửa tiệm', 'Thanh tẩy, thu hút vượng khí']
              ].map(([icon, title, desc]) => (
                <div class="bg-gray-50 p-6 rounded-xl text-center">
                  <i class={`fas ${icon} text-3xl mb-3`} style="color:#7fb069;"></i>
                  <h4 class="font-bold mb-2" style="color:#5a4a3a;">{title}</h4>
                  <p class="text-gray-600 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Xua đuổi côn trùng tự nhiên */}
      <section class="section-padding" style="background-color:#e8f3e0;">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-warm text-sm uppercase tracking-widest mb-4 inline-block">Bảo vệ tự nhiên</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5d8c4b;">🌿 Xua Đuổi Côn Trùng Tự Nhiên</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <img src="/static/images/Nu-tram-bg.webp" alt="Nụ thảo mộc xua đuổi côn trùng tự nhiên" class="rounded-2xl shadow-xl w-full object-cover" />
            </div>
            <div class="space-y-5">
              <p class="text-gray-700">Nhờ các thành phần như:</p>
              <div class="space-y-3">
                {[
                  ['fa-leaf', 'Ngải cứu', '#7fb069'],
                  ['fa-spa', 'Sả', '#d4a574'],
                  ['fa-lemon', 'Vỏ bưởi', '#7fb069']
                ].map(([icon, name, color]) => (
                  <div class="flex items-center bg-white p-4 rounded-lg shadow">
                    <i class={`fas ${icon} text-2xl mr-4`} style={`color:${color};`}></i>
                    <span class="font-semibold">{name}</span>
                  </div>
                ))}
              </div>
              <div class="bg-white p-6 rounded-xl shadow-lg">
                <h3 class="font-bold mb-3" style="color:#5d8c4b;"><i class="fas fa-check-circle mr-2"></i>Nụ thảo mộc có tác dụng:</h3>
                <ul class="space-y-2 text-gray-700 text-sm">
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#7fb069;"></i><span>Xua đuổi muỗi</span></li>
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#7fb069;"></i><span>Hạn chế côn trùng</span></li>
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#7fb069;"></i><span>An toàn hơn so với hóa chất xịt phòng</span></li>
                </ul>
              </div>
              <p class="quote-large text-left" style="border-left-color:#7fb069; font-size:1.05rem;">
                Một cách xông nhà vừa thơm vừa lành.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Giá trị phong thủy & tinh thần */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-green text-sm uppercase tracking-widest mb-4 inline-block">Phong thủy</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5d8c4b;">🌿 Giá Trị Phong Thủy & Tinh Thần</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div class="space-y-5">
              <p class="text-gray-700">Theo quan niệm dân gian:</p>
              <ul class="space-y-3 text-gray-700">
                <li class="flex items-start"><i class="fas fa-circle-check text-xl mr-3 mt-1" style="color:#7fb069;"></i><span>Xông thảo mộc giúp <strong style="color:#5d8c4b;">thanh tẩy uế khí</strong></span></li>
                <li class="flex items-start"><i class="fas fa-circle-check text-xl mr-3 mt-1" style="color:#d4a574;"></i><span>Làm mới không gian sống</span></li>
                <li class="flex items-start"><i class="fas fa-circle-check text-xl mr-3 mt-1" style="color:#7fb069;"></i><span>Thu hút năng lượng tích cực, vượng khí</span></li>
              </ul>
              <div class="bg-green-50 p-6 rounded-xl border-l-4" style="border-color:#7fb069;">
                <h3 class="text-lg font-bold mb-3" style="color:#5d8c4b;"><i class="fas fa-star mr-2"></i>Thường dùng:</h3>
                <ul class="space-y-2 text-gray-700 text-sm">
                  <li class="flex items-start"><i class="fas fa-home mr-3 mt-1" style="color:#66a530;"></i><span>Khi dọn về nhà mới</span></li>
                  <li class="flex items-start"><i class="fas fa-bed mr-3 mt-1" style="color:#66a530;"></i><span>Sau những ngày mệt mỏi</span></li>
                  <li class="flex items-start"><i class="fas fa-om mr-3 mt-1" style="color:#66a530;"></i><span>Trước giờ nghỉ ngơi, thiền định</span></li>
                </ul>
              </div>
            </div>
            <div>
              <img src="/static/images/nu-tram-huong-thien.webp" alt="Xông nụ thảo mộc mang giá trị phong thủy, tinh thần" class="rounded-2xl shadow-xl w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Thành phần & cam kết */}
      <section class="section-padding" style="background-color:#ede7dd;">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-warm text-sm uppercase tracking-widest mb-4 inline-block">Cam kết</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">✅ Thành Phần & Cam Kết Chất Lượng</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-8 mb-8">
            <div class="bg-white p-6 rounded-2xl shadow-lg">
              <h3 class="text-xl font-bold mb-4" style="color:#5d8c4b;"><i class="fas fa-leaf mr-2"></i>Thành phần</h3>
              <div class="space-y-3">
                <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span class="font-semibold text-sm">Bột thảo mộc tự nhiên (ngải cứu, vỏ bưởi, tía tô, sả, Vetiver, lá trầm)</span>
                  <span class="badge-green">95%</span>
                </div>
                <div class="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                  <span class="font-semibold text-sm">Keo bời lời tự nhiên</span>
                  <span class="badge-warm">5%</span>
                </div>
              </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-lg">
              <h3 class="text-xl font-bold mb-4" style="color:#8b6f47;"><i class="fas fa-shield-alt mr-2"></i>Cam kết HLA FreshFarm</h3>
              <ul class="space-y-2 text-sm">
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i><span>Không hương liệu tổng hợp – 100% mùi hương từ thảo mộc tự nhiên</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i><span>Không hóa chất độc hại – an toàn với người và môi trường</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i><span>Dịu nhẹ, an toàn khi sử dụng đúng cách</span></li>
              </ul>
            </div>
          </div>
          <div class="bg-white p-6 rounded-2xl text-center">
            <i class="fas fa-exclamation-triangle text-3xl text-amber-600 mb-3"></i>
            <h3 class="font-bold mb-2" style="color:#5a4a3a;">Lưu ý khi sử dụng</h3>
            <p class="text-gray-700 text-sm">
              Đốt trong không gian thoáng • Đặt xa vật dễ cháy • Tránh xa tầm tay trẻ em • Không dùng khi ngủ nếu không có giám sát
            </p>
          </div>
        </div>
      </section>

      {/* Thông tin sản phẩm */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-green text-sm uppercase tracking-widest mb-4 inline-block">Thông tin</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5d8c4b;">📦 Thông Tin Sản Phẩm</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="contact-card bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-4" style="color:#5a4a3a;"><i class="fas fa-box-open mr-2" style="color:#7fb069;"></i>Quy cách đóng gói</h3>
              <div class="space-y-3 text-sm">
                <div class="flex justify-between items-center py-2 border-b"><span class="text-gray-700">Số lượng / hộp:</span><span class="font-bold" style="color:#5a4a3a;">{p.unit || '20 nụ'}</span></div>
                <div class="flex justify-between items-center py-2 border-b"><span class="text-gray-700">Thời gian cháy / nụ:</span><span class="font-bold" style="color:#5a4a3a;">20-30 phút</span></div>
                <div class="flex justify-between items-center py-2 border-b"><span class="text-gray-700">Đủ dùng:</span><span class="font-bold" style="color:#5a4a3a;">10-20 lần xông</span></div>
                <div class="flex justify-between items-center py-2"><span class="text-gray-700">Hạn sử dụng:</span><span class="font-bold" style="color:#5a4a3a;">12 tháng kể từ NSX</span></div>
              </div>
            </div>
            <div class="contact-card bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-4" style="color:#5a4a3a;"><i class="fas fa-industry mr-2" style="color:#d4a574;"></i>Sản xuất tại</h3>
              <p class="text-gray-700 text-sm mb-2"><strong style="color:#5a4a3a;">Công ty TNHH Nông sản & Du lịch HLA</strong></p>
              <p class="text-gray-600 text-sm mb-3"><i class="fas fa-map-marker-alt mr-2 text-green-600"></i>Thôn Trúc Ly, Xã Quảng Ninh, Huyện Quảng Ninh, Tỉnh Quảng Trị</p>
              <div class="bg-green-50 p-3 rounded-lg">
                <p class="text-xs text-gray-700"><i class="fas fa-shield-alt mr-2 text-green-600"></i>Sản phẩm đã được kiểm định chất lượng và an toàn vệ sinh thực phẩm</p>
              </div>
            </div>
          </div>
          <div class="mt-8 bg-gradient-to-r from-green-50 to-amber-50 p-6 rounded-2xl text-center">
            <h3 class="text-xl font-bold mb-2" style="color:#5a4a3a;"><i class="fas fa-shipping-fast mr-2" style="color:#7fb069;"></i>Giao hàng toàn quốc</h3>
            <p class="text-gray-700 text-sm mb-4">Miễn phí vận chuyển cho đơn hàng từ 500.000đ • Thời gian giao: 1-5 ngày tùy khu vực</p>
            <div class="flex flex-wrap justify-center gap-3">
              <span class="bg-white px-4 py-2 rounded-full text-sm font-semibold"><i class="fas fa-truck mr-2" style="color:#7fb069;"></i>Giao hàng nhanh</span>
              <span class="bg-white px-4 py-2 rounded-full text-sm font-semibold"><i class="fas fa-box mr-2" style="color:#d4a574;"></i>Đóng gói cẩn thận</span>
              <span class="bg-white px-4 py-2 rounded-full text-sm font-semibold"><i class="fas fa-undo text-blue-600 mr-2"></i>Đổi trả dễ dàng</span>
            </div>
          </div>
        </div>
      </section>

      {/* Phù hợp làm quà tặng */}
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-warm text-sm uppercase tracking-widest mb-4 inline-block">Ý tưởng quà tặng</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5d8c4b;">🌿 Phù Hợp Làm Quà Tặng</h2>
            <p class="text-gray-600">Nụ thảo mộc HLA FreshFarm phù hợp:</p>
          </div>
          <div class="grid md:grid-cols-4 gap-6">
            {[
              ['fa-heartbeat', 'Quà sức khỏe', 'Tặng người thân', '#7fb069'],
              ['fa-home', 'Quà tân gia', 'Mở nhà mới', '#d4a574'],
              ['fa-yin-yang', 'Quà tinh thần', 'Phong thủy, tâm linh', '#7fb069'],
              ['fa-spa', 'Quà spa – yoga', 'Người yêu thiền', '#d4a574']
            ].map(([icon, title, desc, color]) => (
              <div class="contact-card bg-white p-6 rounded-xl text-center">
                <i class={`fas ${icon} text-4xl mb-3`} style={`color:${color};`}></i>
                <h4 class="font-bold mb-1" style="color:#5a4a3a;">{title}</h4>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <p class="quote-large mt-10 max-w-xl mx-auto text-center" style="border-left:none; padding-left:0; font-size:1.15rem;">
            Một món quà nhỏ, nhưng mang theo sự an lành.
          </p>
        </div>
      </section>

      {/* Cam kết từ HLA FreshFarm */}
      <section class="section-padding text-white" style="background-color:#3d2f24;">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold heading-font mb-2">🛡️ Cam Kết Từ HLA FreshFarm</h2>
            <p class="text-gray-300">Bạn hoàn toàn không có rủi ro khi đặt mua</p>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              ['fa-leaf', '100% Tự Nhiên', 'Nguyên liệu từ thiên nhiên', '#a3d977'],
              ['fa-ban', 'Không Hương Liệu', 'Không tẩm hương nhân tạo', '#a3d977'],
              ['fa-flask', 'Không Phụ Gia', 'Không chất công nghiệp', '#a3d977'],
              ['fa-industry', 'Sản Xuất Chuẩn', 'Quy trình sạch, đạt chuẩn', '#a3d977'],
              ['fa-money-bill-wave', 'Hoàn Tiền 100%', 'Nếu không đúng mô tả', '#facc15']
            ].map(([icon, title, desc, color]) => (
              <div class="commitment-card text-center p-6 rounded-xl">
                <div class="text-4xl mb-3" style={`color:${color};`}><i class={`fas ${icon}`}></i></div>
                <h4 class="font-bold mb-1">{title}</h4>
                <p class="text-gray-300 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-4xl">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">❓ Câu Hỏi Thường Gặp</h2>
            <p class="text-gray-600">Giải đáp mọi thắc mắc của bạn</p>
          </div>
          <div class="space-y-4">
            {[
              ['Nụ Thảo Mộc có gây khói nhiều không?', 'Không. Nụ thảo mộc cháy chậm và tỏa khói nhẹ, mỏng – phù hợp cả phòng kín, phòng máy lạnh hoặc không gian nhỏ như phòng ngủ, phòng thiền.'],
              ['Đốt một nụ thảo mộc mất bao lâu?', 'Khoảng 20-30 phút mỗi nụ, cháy đều và tỏa hương nhẹ nhàng. Nên đặt trên đế chịu nhiệt (đế gốm, đế đá) để đảm bảo an toàn trong suốt thời gian cháy.'],
              ['Nụ Thảo Mộc có thật sự xua được côn trùng không?', 'Nhờ thành phần ngải cứu, sả, vỏ bưởi – các loại thảo mộc dân gian vẫn dùng để đuổi muỗi – nụ thảo mộc có tác dụng hạn chế côn trùng tự nhiên, an toàn hơn so với hóa chất xịt phòng.'],
              ['Có phù hợp dùng khi thiền, tập yoga không?', 'Rất phù hợp. Hương thảo mộc thanh, sạch giúp không gian dễ chịu, hỗ trợ tập trung trong thiền định, yoga và các bài tập thư giãn.'],
              ['Trẻ nhỏ, người lớn tuổi có thể ở gần khi đốt không?', 'Sản phẩm 95% thảo mộc tự nhiên, không hương liệu, không phụ gia hóa học nên khá dịu nhẹ, nhưng khi đốt vẫn có lửa và khói nên cần đặt xa tầm tay trẻ em và luôn có người lớn giám sát.'],
              [`Một hộp ${p.unit || '20 nụ'} dùng được bao lâu?`, `Một hộp ${p.unit || '20 nụ'} đủ dùng cho 10-20 lần xông, tương đương khoảng 2-4 tuần sử dụng đều đặn mỗi ngày, tùy vào tần suất và số nụ dùng mỗi lần.`]
            ].map(([q, a]) => (
              <details class="faq-item">
                <summary class="faq-summary">
                  <span class="font-bold text-gray-800">❓ {q}</span>
                  <i class="fas fa-chevron-down faq-chevron" style="color:#7fb069;"></i>
                </summary>
                <div class="faq-answer">
                  <p>{a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section class="section-padding gradient-herbal text-white text-center">
        <div class="container mx-auto px-4 max-w-3xl">
          <h2 class="text-3xl font-bold heading-font mb-4">Khi bạn cần một không gian sạch – nhẹ – an</h2>
          <p class="text-gray-100 mb-8">hãy bắt đầu bằng một nụ thảo mộc.</p>
          <div class="flex flex-wrap justify-center gap-4">
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            <a href={SITE_PHONE_LINK} class="bg-white text-[#5d8c4b] px-6 py-4 rounded-xl font-bold hover:bg-gray-100 transition">
              <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
            </a>
          </div>
        </div>
      </section>

      <ProductToastAndSpinner />
      <QuickOrderFormModal paymentMethods={paymentMethods} />
    </Layout>
  )
}
