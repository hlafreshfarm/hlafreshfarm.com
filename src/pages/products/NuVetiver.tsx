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

export const NuVetiverPage: FC<PageProps> = ({ product: p, navProducts = [], paymentMethods = [] }) => {
  return (
    <Layout
      title="Nụ Vetiver Nguyên Chất - Đất, Gốc Rễ, Sự Ổn Định Sâu | HLA FreshFarm"
      description="Nụ Vetiver HLA FreshFarm - 95% bột rễ Vetiver Quảng Bình nguyên chất. Hương đất sâu lắng, bình an, ổn định. Phù hợp thiền định, yoga, thư giãn, thanh lọc không gian."
      activePath="/products/nu-vetiver"
      ogImage={p.image}
      navProducts={navProducts}
    >
      {/* Hero */}
      <section class={`relative gradient-bg text-white py-16 ${p.theme}`}>
        <div class="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div class="badge-earth mb-4">{p.badge || 'ĐẤT – GỐC RỄ – SỰ ỔN ĐỊNH SÂU'}</div>
            <h1 class="text-4xl font-black heading-font mb-6">Nụ Vetiver – Đất, Gốc Rễ, Sự Ổn Định Sâu</h1>
            <p class="text-gray-200 mb-6">
              Từ rễ Vetiver Quảng Bình, chúng tôi nén lại một mùi hương đất – sâu – lắng. Không gì phức tạp. Chỉ là sự trở về.
            </p>
            <div class="grid grid-cols-3 gap-4 mb-8 text-center">
              <div><div class="text-2xl mb-1">🌱</div><p class="text-sm">95% rễ Vetiver<br/>nguyên chất</p></div>
              <div><div class="text-2xl mb-1">⏳</div><p class="text-sm">20-30 phút/nụ<br/>Cháy chậm, lắng</p></div>
              <div><div class="text-2xl mb-1">🧘</div><p class="text-sm">Thiền – Yoga<br/>Thư giãn sâu</p></div>
            </div>
            <div class="flex gap-4">
              <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            </div>
          </div>
          <img src={p.image} alt={p.name} class="floating rounded-2xl shadow-2xl w-full object-cover" />
        </div>
      </section>

      {/* Opening zen quote */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <p class="quote-large text-left mx-auto max-w-xl" style="border-left-color:#8b6f47;">
            Từ những rễ cây bám sâu vào đất, chúng tôi tìm thấy một loại hương không phải để làm thơm,
            mà để <strong style="color:#8b6f47;">làm yên</strong>.
          </p>
        </div>
      </section>

      {/* Nụ Vetiver là gì? */}
      <section class="section-padding beige-bg">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-earth text-sm uppercase tracking-widest mb-4 inline-block">Giới thiệu</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Nụ Vetiver Là Gì?</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div class="space-y-4">
              <p class="text-gray-700">
                Nụ Vetiver là dạng <strong style="color:#8b6f47;">xông hương tự nhiên</strong>, được nén từ{' '}
                <strong style="color:#5a4a3a;">bột rễ cỏ Vetiver</strong> – một loại cây có hệ rễ sâu và bền vững.
              </p>
              <p class="text-gray-700">Khi đốt lên, mùi hương lan tỏa chậm rãi – không mạnh – không gắt – không ngọt lịm.</p>
              <p class="text-gray-700">Đây là mùi của đất, của gốc rễ, của sự bám vào trung tâm.</p>
              <p class="quote-large text-left" style="border-left-color:#8b6f47; font-size:1.1rem; line-height:1.75rem;">
                Không phải để "làm thơm nhanh" mà để <strong>ổn định và lắng sâu</strong>.
              </p>
            </div>
            <div>
              <img src="/static/images/Nu-vetiver-alt.jpg" alt="Nụ Vetiver - hương xông tự nhiên từ rễ cây" class="rounded-2xl shadow-xl w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Nguồn gốc & Chất liệu */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-green text-sm uppercase tracking-widest mb-4 inline-block">Nguồn gốc</span>
            <h2 class="text-3xl font-bold heading-font mb-2 vetiver-color" style="color:#66a530;">🌿 Từ Rễ Vetiver Quảng Bình</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10 items-center mb-10">
            <div>
              <img src="/static/images/Re-vetiver.webp" alt="Rễ Vetiver nguyên liệu tự nhiên từ Quảng Bình" class="rounded-2xl shadow-xl w-full object-cover" />
            </div>
            <div class="space-y-4">
              <h3 class="text-xl font-bold mb-2" style="color:#8b6f47;"><i class="fas fa-seedling mr-2"></i>Thành phần</h3>
              <div class="bg-green-50 p-5 rounded-xl border-l-4 border-green-500">
                <p class="text-lg font-bold mb-1" style="color:#66a530;">✓ 95% bột rễ Vetiver Quảng Bình</p>
                <p class="text-gray-600 text-sm">Thu hoạch từ những vùng đất cát ven biển</p>
              </div>
              <div class="bg-amber-50 p-5 rounded-xl border-l-4 border-amber-500">
                <p class="text-lg font-bold mb-1" style="color:#8b6f47;">✓ 5% keo bời lời</p>
                <p class="text-gray-600 text-sm">Kết dính tự nhiên từ cây bời lời</p>
              </div>
              <div class="bg-gray-100 p-5 rounded-xl">
                <h4 class="font-bold mb-2" style="color:#5a4a3a;"><i class="fas fa-ban mr-2"></i>Không có:</h4>
                <ul class="space-y-1 text-gray-700 text-sm">
                  <li><i class="fas fa-times-circle text-red-500 mr-2"></i>Không hương liệu tổng hợp</li>
                  <li><i class="fas fa-times-circle text-red-500 mr-2"></i>Không phụ gia hóa học</li>
                  <li><i class="fas fa-times-circle text-red-500 mr-2"></i>Không chất tạo màu</li>
                </ul>
              </div>
            </div>
          </div>
          <blockquote class="quote-large mx-auto max-w-xl text-center" style="border-left:none; padding-left:0;">
            Rễ Vetiver không chỉ giữ đất,<br/>mà còn giữ lại cái gốc cho những ai đang tìm về.
          </blockquote>
        </div>
      </section>

      {/* Hương Vetiver & cảm nhận */}
      <section class="section-padding" style="background-color:#ede7dd;">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-earth text-sm uppercase tracking-widest mb-4 inline-block">Hương thơm</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Hương Vetiver – Sâu, Đất, Lắng</h2>
          </div>
          <div class="grid md:grid-cols-3 gap-6 mb-10">
            {[
              ['fa-mountain', 'Hương Đất', 'Mùi của rễ cây, của đất ẩm sau mưa, của sự chân thực', '#8b6f47'],
              ['fa-water', 'Sâu Lắng', 'Không bay bổng, không ngọt ngào – mà chìm, trầm, ổn định', '#66a530'],
              ['fa-spa', 'Bình An', 'Cảm giác như được neo giữ, không trôi nổi', '#8b6f47']
            ].map(([icon, title, desc, color]) => (
              <div class="contact-card bg-white p-6 rounded-xl text-center">
                <i class={`fas ${icon} text-4xl mb-3`} style={`color:${color};`}></i>
                <h3 class="font-bold mb-2" style="color:#5a4a3a;">{title}</h3>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <div class="bg-white p-8 rounded-2xl shadow-lg">
            <h3 class="text-xl font-bold mb-6 text-center" style="color:#5a4a3a;"><i class="fas fa-user-check mr-2" style="color:#66a530;"></i>Phù hợp với</h3>
            <div class="grid md:grid-cols-2 gap-6">
              <ul class="space-y-3">
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-3 mt-1"></i><span>Người thích hương gỗ, hương đất</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-3 mt-1"></i><span>Người cần sự ổn định, bình tâm</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-3 mt-1"></i><span>Ai đang mệt mỏi, cần chậm lại</span></li>
              </ul>
              <ul class="space-y-3">
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-3 mt-1"></i><span>Không gian thiền, yoga</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-3 mt-1"></i><span>Phòng làm việc cần tập trung sâu</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-3 mt-1"></i><span>Phòng ngủ – trước khi ngủ</span></li>
              </ul>
            </div>
          </div>
          <p class="quote-large mt-10 max-w-xl mx-auto text-center" style="border-left:none; padding-left:0; font-size:1.15rem;">
            Một nụ Vetiver cháy lên, không gian như được neo lại – không còn trôi nổi.
          </p>
        </div>
      </section>

      {/* Thời gian cháy & cách dùng */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-green text-sm uppercase tracking-widest mb-4 inline-block">Hướng dẫn</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#66a530;">⏳ Thời Gian Cháy & Cách Dùng</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div class="space-y-6">
              <div class="bg-green-50 p-6 rounded-xl border-l-4 border-green-500">
                <h3 class="text-xl font-bold mb-2" style="color:#66a530;"><i class="fas fa-hourglass-half mr-2"></i>20-30 phút / nụ</h3>
                <p class="text-gray-700">Cháy chậm, đều, không vội vã</p>
              </div>
              <div>
                <h4 class="font-bold mb-3" style="color:#5a4a3a;"><i class="fas fa-info-circle mr-2" style="color:#8b6f47;"></i>Cách sử dụng:</h4>
                <ul class="space-y-2 text-gray-700 text-sm">
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#66a530;"></i><span>Đặt nụ lên đế chịu nhiệt (đế gốm, đế đá)</span></li>
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#66a530;"></i><span>Châm lửa đầu nụ, để cháy 5-10 giây</span></li>
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#66a530;"></i><span>Thổi nhẹ để tắt ngọn lửa, để hương lan tỏa</span></li>
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#66a530;"></i><span>Không cần quạt, không thổi mạnh</span></li>
                </ul>
              </div>
            </div>
            <div>
              <img src="/static/images/cach-dung-Vetiver.jpg" alt="Cách sử dụng Nụ Vetiver cùng lư xông" class="rounded-2xl shadow-lg w-full object-cover mb-6" />
              <div class="bg-amber-50 p-5 rounded-xl">
                <h4 class="font-bold mb-2" style="color:#8b6f47;"><i class="fas fa-lightbulb mr-2"></i>Gợi ý theo không gian:</h4>
                <ul class="space-y-1 text-gray-700 text-sm">
                  <li><strong>1 nụ:</strong> Phòng ngủ, phòng làm việc (15-20m²)</li>
                  <li><strong>2 nụ:</strong> Phòng khách, phòng thiền (30-40m²)</li>
                  <li><strong>3 nụ:</strong> Không gian lớn, spa, studio yoga</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Order / CTA */}
      <section id="order-form" class="section-padding gradient-earth text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <div class="badge-earth mb-4" style="background:rgba(255,255,255,0.2);">🎁 Ưu Đãi Đặc Biệt Hôm Nay</div>
          <h2 class="text-3xl font-bold heading-font mb-4">Đặt Hàng Nụ Vetiver {p.unit || '20 nụ/hộp'}</h2>
          <p class="text-gray-200 mb-6">Hãy để không gian của bạn được lắng sâu với hương đất từ rễ Vetiver Quảng Bình</p>
          <PriceBlock priceOriginal={p.price_original} priceSale={p.price_sale} />
          <p class="text-gray-200 mt-4 mb-8">
            🎁 Đóng gói cẩn thận &nbsp;|&nbsp; Giao nhanh toàn quốc &nbsp;|&nbsp; Hoàn tiền 100% nếu không hài lòng
          </p>
          <div class="flex justify-center gap-4 flex-wrap">
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            <a href={SITE_PHONE_LINK} class="border-2 border-white text-white px-6 py-4 rounded-xl font-bold hover:bg-white hover:text-[#5a4a3a] transition">
              <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Công dụng & ứng dụng */}
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-earth text-sm uppercase tracking-widest mb-4 inline-block">Công dụng</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Nụ Vetiver Dùng Để Làm Gì?</h2>
          </div>
          <div class="grid md:grid-cols-3 gap-6 mb-10">
            {[
              ['fa-brain', 'Giúp Tập Trung Sâu', ['Hỗ trợ thiền định, mindfulness', 'Tăng khả năng tập trung làm việc', 'Giảm rối loạn tư tưởng'], '#66a530'],
              ['fa-heart', 'Xoa Dịu Căng Thẳng', ['Giảm lo âu, stress', 'Tạo cảm giác an toàn, ổn định', 'Cân bằng cảm xúc'], '#8b6f47'],
              ['fa-moon', 'Cải Thiện Giấc Ngủ', ['Giúp dễ ngủ hơn, ngủ sâu', 'Ít mơ, thức dậy tỉnh táo', 'Thư giãn trước khi ngủ'], '#66a530']
            ].map(([icon, title, items, color]) => (
              <div class="contact-card bg-white p-6 rounded-xl">
                <div class="text-center mb-3"><i class={`fas ${icon} text-4xl`} style={`color:${color};`}></i></div>
                <h3 class="font-bold mb-3 text-center" style="color:#5a4a3a;">{title}</h3>
                <ul class="space-y-1 text-gray-600 text-sm">
                  {(items as string[]).map((it) => <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-2" style={`color:${color};`}></i><span>{it}</span></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div class="bg-white p-8 rounded-2xl shadow-lg">
            <h3 class="text-xl font-bold mb-6 text-center" style="color:#5a4a3a;"><i class="fas fa-map-signs mr-2" style="color:#8b6f47;"></i>Ứng dụng thực tế</h3>
            <div class="grid md:grid-cols-2 gap-8">
              <div>
                <h4 class="font-bold mb-3" style="color:#66a530;"><i class="fas fa-home mr-2"></i>Tại nhà:</h4>
                <ul class="space-y-2 text-gray-700 text-sm">
                  <li class="flex items-start"><i class="fas fa-bed text-green-600 mr-3 mt-1"></i><span>Phòng ngủ – trước khi ngủ</span></li>
                  <li class="flex items-start"><i class="fas fa-couch text-green-600 mr-3 mt-1"></i><span>Phòng khách – thư giãn cuối tuần</span></li>
                  <li class="flex items-start"><i class="fas fa-book text-green-600 mr-3 mt-1"></i><span>Phòng làm việc – tập trung cao độ</span></li>
                </ul>
              </div>
              <div>
                <h4 class="font-bold mb-3" style="color:#8b6f47;"><i class="fas fa-building mr-2"></i>Không gian chuyên nghiệp:</h4>
                <ul class="space-y-2 text-gray-700 text-sm">
                  <li class="flex items-start"><i class="fas fa-spa text-amber-600 mr-3 mt-1"></i><span>Studio yoga, thiền định</span></li>
                  <li class="flex items-start"><i class="fas fa-hand-sparkles text-amber-600 mr-3 mt-1"></i><span>Spa, phòng trị liệu thư giãn</span></li>
                  <li class="flex items-start"><i class="fas fa-heartbeat text-amber-600 mr-3 mt-1"></i><span>Phòng tham vấn tâm lý</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vetiver & phong thủy */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 class="text-3xl font-bold heading-font mb-4" style="color:#66a530;">🧭 Vetiver & Năng Lượng Đất: Tìm Về Sự Ổn Định</h2>
              <p class="text-gray-700 mb-4">
                Trong phong thủy, rễ Vetiver cắm sâu và lan rộng trong đất, tượng trưng cho Hành Thổ – sự ổn định, vững chắc và cân bằng âm dương.
              </p>
              <p class="text-gray-700 mb-6">
                Khi bắt đầu một dự án mới, dọn về nhà mới, hoặc cảm thấy mất phương hướng trong cuộc sống, nhiều người chọn xông Nụ Vetiver để giúp tâm trí lắng lại và không gian sống thêm vững vàng.
              </p>
              <ul class="space-y-2 text-gray-700">
                <li><i class="fas fa-circle-check mr-2" style="color:#8b6f47;"></i><strong>Hành Thổ (Đất)</strong> – yếu tố ổn định, neo giữ, bám rễ</li>
                <li><i class="fas fa-circle-check mr-2" style="color:#66a530;"></i><strong>Trung tâm</strong> – cân bằng năng lượng, không quá dương, không quá âm</li>
                <li><i class="fas fa-circle-check mr-2" style="color:#8b6f47;"></i><strong>Gốc rễ</strong> – nền tảng vững chắc, giúp định hướng, không lung lay</li>
              </ul>
            </div>
            <div>
              <img src="/static/images/Vetiver-nang-luong.jpg" alt="Vetiver và năng lượng đất - Tìm về sự ổn định" class="rounded-2xl shadow-xl w-full object-cover mb-6" />
              <blockquote class="quote-large" style="border-left-color:#8b6f47; font-size:1.1rem;">
                Như rễ Vetiver giữ đất không trôi, hương Vetiver giữ tâm không lung lay.
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Thành phần & cam kết */}
      <section class="section-padding" style="background-color:#ede7dd;">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-earth text-sm uppercase tracking-widest mb-4 inline-block">Cam kết</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">✅ Thành Phần & Cam Kết Chất Lượng</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-8 mb-8">
            <div class="bg-white p-6 rounded-2xl shadow-lg">
              <h3 class="text-xl font-bold mb-4" style="color:#66a530;"><i class="fas fa-leaf mr-2"></i>Thành phần</h3>
              <div class="space-y-3">
                <div class="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span class="font-semibold text-sm">Bột rễ Vetiver Quảng Bình</span>
                  <span class="badge-green">95%</span>
                </div>
                <div class="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                  <span class="font-semibold text-sm">Keo bời lời tự nhiên</span>
                  <span class="badge-earth">5%</span>
                </div>
              </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-lg">
              <h3 class="text-xl font-bold mb-4" style="color:#8b6f47;"><i class="fas fa-check-double mr-2"></i>Cam kết HLA FreshFarm</h3>
              <ul class="space-y-2 text-sm">
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i><span>100% nguyên liệu tự nhiên</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i><span>Không hương liệu tổng hợp</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i><span>Không chất bảo quản độc hại</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i><span>Dịu nhẹ, an toàn khi dùng đúng cách</span></li>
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
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#66a530;">📦 Thông Tin Sản Phẩm</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="contact-card bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-4" style="color:#5a4a3a;"><i class="fas fa-box-open mr-2" style="color:#66a530;"></i>Quy cách đóng gói</h3>
              <div class="space-y-3 text-sm">
                <div class="flex justify-between items-center py-2 border-b"><span class="text-gray-700">Số lượng / hộp:</span><span class="font-bold" style="color:#5a4a3a;">{p.unit || '20 nụ'}</span></div>
                <div class="flex justify-between items-center py-2 border-b"><span class="text-gray-700">Thời gian cháy / nụ:</span><span class="font-bold" style="color:#5a4a3a;">20-30 phút</span></div>
                <div class="flex justify-between items-center py-2 border-b"><span class="text-gray-700">Đủ dùng:</span><span class="font-bold" style="color:#5a4a3a;">10-20 lần xông</span></div>
                <div class="flex justify-between items-center py-2"><span class="text-gray-700">Hạn sử dụng:</span><span class="font-bold" style="color:#5a4a3a;">12 tháng kể từ NSX</span></div>
              </div>
            </div>
            <div class="contact-card bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-4" style="color:#5a4a3a;"><i class="fas fa-industry mr-2" style="color:#8b6f47;"></i>Sản xuất tại</h3>
              <p class="text-gray-700 text-sm mb-2"><strong style="color:#5a4a3a;">Công ty TNHH Nông sản & Du lịch HLA</strong></p>
              <p class="text-gray-600 text-sm mb-3"><i class="fas fa-map-marker-alt mr-2 text-green-600"></i>Thôn Trúc Ly, Xã Quảng Ninh, Huyện Quảng Ninh, Tỉnh Quảng Trị</p>
              <div class="bg-green-50 p-3 rounded-lg">
                <p class="text-xs text-gray-700"><i class="fas fa-shield-alt mr-2 text-green-600"></i>Sản phẩm đã được kiểm định chất lượng và an toàn vệ sinh thực phẩm</p>
              </div>
            </div>
          </div>
          <div class="mt-8 bg-gradient-to-r from-green-50 to-amber-50 p-6 rounded-2xl text-center">
            <h3 class="text-xl font-bold mb-2" style="color:#5a4a3a;"><i class="fas fa-shipping-fast mr-2" style="color:#66a530;"></i>Giao hàng toàn quốc</h3>
            <p class="text-gray-700 text-sm mb-4">Miễn phí vận chuyển cho đơn hàng từ 500.000đ • Thời gian giao: 1-5 ngày tùy khu vực</p>
            <div class="flex flex-wrap justify-center gap-3">
              <span class="bg-white px-4 py-2 rounded-full text-sm font-semibold"><i class="fas fa-truck mr-2" style="color:#66a530;"></i>Giao hàng nhanh</span>
              <span class="bg-white px-4 py-2 rounded-full text-sm font-semibold"><i class="fas fa-box mr-2" style="color:#8b6f47;"></i>Đóng gói cẩn thận</span>
              <span class="bg-white px-4 py-2 rounded-full text-sm font-semibold"><i class="fas fa-undo text-blue-600 mr-2"></i>Đổi trả dễ dàng</span>
            </div>
          </div>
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
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-4xl">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">❓ Câu Hỏi Thường Gặp</h2>
            <p class="text-gray-600">Giải đáp mọi thắc mắc của bạn</p>
          </div>
          <div class="space-y-4">
            {[
              ['Nụ Vetiver có gây khói nhiều không?', 'Không. Nụ Vetiver cháy chậm và tỏa khói rất nhẹ, mỏng – phù hợp cả với phòng kín, phòng máy lạnh hoặc không gian nhỏ như phòng ngủ, phòng thiền.'],
              ['Đốt một nụ Vetiver mất bao lâu?', 'Khoảng 20-30 phút mỗi nụ, cháy chậm và đều. Bạn nên đặt trên đế chịu nhiệt (đế gốm, đế đá) để đảm bảo an toàn trong suốt thời gian cháy.'],
              ['Nụ Vetiver khác gì với Nhang Vetiver dạng tăm?', 'Cùng nguyên liệu 95% bột rễ Vetiver Quảng Bình, nhưng Nụ Vetiver không có tăm tre, cháy chậm hơn (20-30 phút so với 40-55 phút của nhang), phù hợp đế xông – lư xông hơn là cắm lư hương truyền thống.'],
              ['Có phù hợp dùng khi thiền, tập yoga không?', 'Rất phù hợp. Hương đất sâu lắng của Nụ Vetiver giúp tâm trí ổn định, hỗ trợ tập trung trong thiền định, yoga và các bài tập thư giãn, mindfulness.'],
              ['Trẻ nhỏ có thể ở gần khi đốt không?', 'Sản phẩm 100% tự nhiên, không hóa chất nên tương đối an toàn, nhưng khi đốt vẫn có lửa và khói nên cần đặt xa tầm tay trẻ em và luôn có người lớn giám sát.'],
              [`Một hộp ${p.unit || '20 nụ'} dùng được bao lâu?`, `Một hộp ${p.unit || '20 nụ'} đủ dùng cho 10-20 lần xông, tương đương khoảng 2-4 tuần sử dụng đều đặn mỗi ngày, tùy vào tần suất và số nụ dùng mỗi lần.`]
            ].map(([q, a]) => (
              <details class="faq-item">
                <summary class="faq-summary">
                  <span class="font-bold text-gray-800">❓ {q}</span>
                  <i class="fas fa-chevron-down faq-chevron" style="color:#8b6f47;"></i>
                </summary>
                <div class="faq-answer">
                  <p>{a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ProductToastAndSpinner />
      <QuickOrderFormModal paymentMethods={paymentMethods} />
    </Layout>
  )
}
