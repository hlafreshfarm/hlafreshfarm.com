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

export const KhoaiDeoPage: FC<PageProps> = ({ product: p, navProducts = [], paymentMethods = [] }) => {
  return (
    <Layout
      title="Khoai Deo Quảng Bình - Đặc Sản Quê - Nắng Gió Của Đất Cát | HLA FreshFarm"
      description="Khoai Deo Quảng Bình HLA FreshFarm - 100% khoai lang tự nhiên, làm thủ công, không đường, không chất bảo quản. Ngọt dịu, dẻo mềm, thơm mùi nắng gió quê hương. Đặc sản của đất cát biển."
      activePath="/products/khoai-deo-quang-binh"
      ogImage={p.image}
      navProducts={navProducts}
    >
      {/* Hero */}
      <section class={`relative gradient-bg text-white py-16 ${p.theme}`}>
        <div class="absolute inset-0 hero-overlay" style={`background-image:url('${p.image}'); background-size:cover; background-position:center; opacity:0.32;`}></div>
        <div class="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10 items-center relative">
          <div>
            <div class="badge-khoai mb-4">{p.badge || 'Đặc Sản Quảng Bình'}</div>
            <h1 class="text-4xl font-black heading-font mb-2">Khoai Deo Quảng Bình</h1>
            <p class="text-lg text-amber-200 mb-6 italic">Đặc sản quê – Nắng gió – Ký ức của đất cát</p>
            <p class="text-gray-200 mb-6">
              100% khoai lang tự nhiên – Làm thủ công – Không đường – Không hóa chất.
              Đặc sản của đất cát biển Quảng Bình, ngọt dịu, dẻo mềm, thơm mùi nắng gió quê hương.
            </p>
            <div class="grid grid-cols-3 gap-4 mb-8 text-center">
              <div><div class="text-2xl mb-1">✅</div><p class="text-sm">500g<br/>/ túi</p></div>
              <div><div class="text-2xl mb-1">☀️</div><p class="text-sm">Phơi khô tự nhiên<br/>5-7 ngày</p></div>
              <div><div class="text-2xl mb-1">🤲</div><p class="text-sm">Làm thủ công<br/>truyền thống</p></div>
            </div>
            <div class="flex gap-4 flex-wrap">
              <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
              <a href={SITE_PHONE_LINK} class="border-2 border-white text-white px-6 py-4 rounded-xl font-bold hover:bg-white hover:text-[#d97706] transition">
                <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
              </a>
            </div>
          </div>
          <img src={p.image} alt={p.name} class="floating rounded-2xl shadow-2xl w-full object-cover" />
        </div>
      </section>

      {/* Khoai Deo là gì? */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-warm text-sm uppercase tracking-widest mb-4 inline-block">Khoai Deo Là Gì?</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Món Ăn Dân Dã Của Người Miền Biển</h2>
          </div>
          <div class="max-w-3xl mx-auto text-gray-700 space-y-3 mb-10 text-center">
            <p>Khoai deo là món ăn truyền thống của người Quảng Bình, được làm từ <strong style="color:#d97706;">khoai lang đỏ</strong> mọc trên <strong style="color:#5a4a3a;">đất cát ven biển</strong>, hấp chín, giã nhuyễn, ủ men, rồi phơi khô dưới nắng gió 5-7 ngày.</p>
          </div>
          <p class="quote-large mx-auto max-w-xl text-center italic" style="border-left:none; padding-left:0;">
            Không phải để "làm đẹp" mà để <strong style="color:#d97706;">lưu giữ mùa màng</strong>, để khi xa quê vẫn nhớ về.
          </p>
          <div class="grid md:grid-cols-3 gap-6 mt-10">
            {[
              ['fa-seedling', '100% Tự Nhiên', 'Không đường, không hóa chất, không màu nhân tạo'],
              ['fa-sun', 'Phơi Khô Thủ Công', 'Nắng gió Quảng Bình tạo nên vị ngọt đặc trưng'],
              ['fa-heart', 'Mùi Vị Quê Hương', 'Ký ức của đất cát, biển, và con người miền Trung']
            ].map(([icon, title, desc]) => (
              <div class="contact-card bg-gray-50 p-6 rounded-xl text-center">
                <i class={`fas ${icon} text-4xl mb-3`} style="color:#d97706;"></i>
                <h3 class="font-bold mb-2" style="color:#5a4a3a;">{title}</h3>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nguồn gốc */}
      <section class="section-padding beige-bg">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span class="badge-khoai text-sm uppercase tracking-widest mb-4 inline-block">Nguồn Gốc</span>
              <h2 class="text-3xl font-bold heading-font mb-4" style="color:#5a4a3a;">Từ Đất Cát Đến Đặc Sản</h2>
              <div class="space-y-3 text-gray-700">
                <p>Quảng Bình là vùng đất <strong style="color:#5a4a3a;">cát pha, khô cằn</strong>, nhưng lại là nơi <strong style="color:#d97706;">khoai lang</strong> sinh trưởng tốt nhất.</p>
                <p>Người dân nơi đây đã nghĩ ra cách <strong>bảo quản khoai lâu dài</strong> bằng cách làm khoai deo — vừa để dành, vừa để làm quà biếu.</p>
                <p>Ngày xưa, khoai deo là <strong>món ăn dân dã</strong> của người nghèo. Ngày nay, nó trở thành <strong style="color:#d97706;">đặc sản quê nhà</strong>, mang theo cả tình cảm và kỷ niệm của những người con xa xứ.</p>
              </div>
              <p class="quote-large mt-6 text-left" style="border-left-color:#f59e0b; font-size:1.1rem; line-height:1.75rem;">
                Ai về miền Trung, đừng quên mang theo vài túi khoai deo.
              </p>
            </div>
            <div>
              <img src="/static/images/khoai-deo-quang-binh.webp" alt="Khoai deo Quảng Bình trong túi kraft" class="rounded-2xl shadow-xl w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Quy trình 6 bước */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-warm text-sm uppercase tracking-widest mb-4 inline-block">Quy Trình Làm</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">6 Bước Làm Khoai Deo Truyền Thống</h2>
            <p class="text-gray-600">Thủ công – Tỉ mỉ – Chậm rãi – Đúng nghề</p>
          </div>
          <div class="gradient-khoai text-white p-8 md:p-10 rounded-2xl">
            <div class="grid md:grid-cols-2 gap-6">
              {[
                ['1', 'Chọn Khoai Lang', 'Chỉ chọn khoai lang đỏ trồng trên đất cát ven biển, to đều, ngọt tự nhiên, không sâu bệnh.'],
                ['2', 'Rửa & Hấp Chín', 'Rửa sạch đất cát, hấp khoai chín mềm trong 40-50 phút, để nguội tự nhiên.'],
                ['3', 'Bóc Vỏ & Giã Nhuyễn', 'Bóc vỏ, giã nhuyễn bằng tay hoặc máy, cho đến khi khoai mịn, dính như bột.'],
                ['4', 'Ủ Men Tự Nhiên', 'Ủ kín 24-48 giờ để khoai lên men tự nhiên, tạo vị chua nhẹ đặc trưng.'],
                ['5', 'Cán Mỏng & Phơi Nắng', 'Cán mỏng đều, phơi nắng gió 5-7 ngày, cho đến khi khô mềm, dẻo, không còn nước.'],
                ['6', 'Đóng Gói & Bảo Quản', 'Đóng gói túi kraft, bảo quản nơi khô ráo, giữ được 6 tháng không cần tủ lạnh.']
              ].map(([num, title, desc]) => (
                <div class="process-step-box flex items-start gap-4 text-left">
                  <div class="w-10 h-10 rounded-full bg-white/25 flex items-center justify-center font-bold flex-shrink-0">{num}</div>
                  <div><h4 class="font-bold mb-1">{title}</h4><p class="text-sm text-gray-100">{desc}</p></div>
                </div>
              ))}
            </div>
          </div>
          <p class="quote-large mt-10 max-w-xl mx-auto text-center" style="border-left:none; padding-left:0; font-size:1.15rem;">
            Mỗi túi khoai deo, là cả một tuần trời nắng gió.
          </p>
        </div>
      </section>

      {/* Mùi vị & cảm nhận */}
      <section class="section-padding gradient-bg text-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-khoai text-sm uppercase tracking-widest mb-4 inline-block">Mùi Vị & Cảm Nhận</span>
            <h2 class="text-3xl font-bold heading-font mb-2">Vị Ngọt Dịu Của Đất Cát & Nắng Gió</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10">
            <div>
              <h3 class="font-bold mb-3"><i class="fas fa-wind mr-2" style="color:#f59e0b;"></i>Mùi Vị</h3>
              <ul class="space-y-2 text-gray-200">
                <li class="flex items-start"><i class="fas fa-check-circle mr-3 mt-1" style="color:#f59e0b;"></i><span>Ngọt dịu tự nhiên, không cần đường</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle mr-3 mt-1" style="color:#f59e0b;"></i><span>Chua nhẹ từ quá trình lên men</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle mr-3 mt-1" style="color:#f59e0b;"></i><span>Thơm mùi nắng, mùi gió, mùi quê</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle mr-3 mt-1" style="color:#f59e0b;"></i><span>Mặn nhẹ, ấm áp như đất cát biển</span></li>
              </ul>
            </div>
            <div>
              <h3 class="font-bold mb-3"><i class="fas fa-hand-holding-heart mr-2" style="color:#f59e0b;"></i>Cảm Nhận</h3>
              <ul class="space-y-2 text-gray-200">
                <li class="flex items-start"><i class="fas fa-check-circle mr-3 mt-1" style="color:#f59e0b;"></i><span>Dẻo mềm, không khô, không cứng</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle mr-3 mt-1" style="color:#f59e0b;"></i><span>Dai nhẹ, nhai kỹ mới thấy ngọt</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle mr-3 mt-1" style="color:#f59e0b;"></i><span>Không ngán, không gây khó chịu</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle mr-3 mt-1" style="color:#f59e0b;"></i><span>Càng nhai càng nhớ, càng ăn càng thương</span></li>
              </ul>
            </div>
          </div>
          <p class="quote-large mt-10 max-w-lg mx-auto text-center italic" style="border-left:none; padding-left:0;">
            Một miếng khoai deo, vừa là món ăn, vừa là <strong style="color:#f59e0b;">ký ức quê hương</strong>.
          </p>
        </div>
      </section>

      {/* Cách dùng & bảo quản */}
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-warm text-sm uppercase tracking-widest mb-4 inline-block">Cách Dùng & Bảo Quản</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Đơn Giản – Tiện Lợi – Dễ Dàng</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-6">
            <div class="bg-white p-6 md:p-8 rounded-2xl shadow-lg">
              <h3 class="text-xl font-bold mb-4" style="color:#d97706;"><i class="fas fa-cookie-bite mr-2"></i>Cách Dùng</h3>
              <div class="space-y-3 text-gray-700 text-sm">
                {[
                  ['Ăn trực tiếp', 'Xé từng miếng nhỏ, nhai chậm, tận hưởng vị ngọt tự nhiên'],
                  ['Ăn với trà', 'Uống trà nóng, nhâm nhi khoai deo, thư giãn tuyệt vời'],
                  ['Ăn kèm cơm', 'Món ăn nhẹ, thanh mát, giải ngán sau bữa chính'],
                  ['Ăn vặt', 'Mang theo khi đi du lịch, đi làm, học tập']
                ].map(([title, desc], i) => (
                  <div class="flex items-start">
                    <div class="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold mr-3 flex-shrink-0 text-xs">{i + 1}</div>
                    <p><strong>{title}:</strong> {desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div class="bg-white p-6 md:p-8 rounded-2xl shadow-lg">
              <h3 class="text-xl font-bold mb-4" style="color:#8b6f47;"><i class="fas fa-box-open mr-2"></i>Bảo Quản</h3>
              <div class="space-y-3 text-gray-700 text-sm">
                {[
                  'Bảo quản nơi khô ráo, thoáng mát',
                  'Tránh ánh nắng trực tiếp và độ ẩm cao',
                  'Đậy kín túi sau khi mở để giữ độ mềm',
                  'Không cần tủ lạnh, giữ được 6 tháng',
                  'Lưu ý: Nếu khoai hơi khô, có thể phun ít nước, ủ 5 phút sẽ mềm lại'
                ].map((text) => (
                  <div class="flex items-start"><i class="fas fa-check-circle mr-2 mt-1" style="color:#d97706;"></i><p>{text}</p></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Đối tượng sử dụng */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-khoai text-sm uppercase tracking-widest mb-4 inline-block">Phù Hợp Với Ai?</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Món Ăn Cho Mọi Người, Mọi Lứa Tuổi</h2>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              ['fa-baby', 'Trẻ Em', 'Món ăn vặt lành mạnh, tự nhiên, không đường công nghiệp, giúp trẻ quen với vị ngọt tự nhiên.'],
              ['fa-running', 'Người Lớn', 'Món ăn nhẹ, ít calories, nhiều chất xơ, phù hợp cho người giảm cân, ăn kiêng, ăn chay.'],
              ['fa-user-friends', 'Người Cao Tuổi', 'Dễ nhai, dễ tiêu, bổ dưỡng, giúp bổ sung vitamin và chất xơ tự nhiên cho cơ thể.'],
              ['fa-plane-departure', 'Du Khách', 'Quà lưu niệm độc đáo, đặc sản địa phương, dễ mang theo, bảo quản lâu.'],
              ['fa-home', 'Người Xa Quê', 'Món ăn gợi nhớ về quê hương, về tuổi thơ, về những ngày tháng giản dị mộc mạc.'],
              ['fa-gift', 'Quà Biếu', 'Quà tặng ý nghĩa, chân thật, mang đậm dấu ấn văn hóa miền Trung, tình cảm và truyền thống.']
            ].map(([icon, title, desc]) => (
              <div class="contact-card bg-gray-50 p-6 rounded-xl text-center">
                <i class={`fas ${icon} text-4xl mb-3`} style="color:#d97706;"></i>
                <h3 class="font-bold mb-2" style="color:#5a4a3a;">{title}</h3>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Order / CTA */}
      <section id="order-form" class="section-padding gradient-khoai text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <div class="mb-4 inline-block px-4 py-2 rounded-full font-semibold" style="background:rgba(255,255,255,0.25);">📦 Đặt Hàng Ngay</div>
          <h2 class="text-3xl font-bold heading-font mb-4">Nhận Khoai Deo Quảng Bình {p.unit || '500g/túi'} Tận Nhà</h2>
          <p class="text-gray-100 mb-6 opacity-95">Giao hàng toàn quốc – Thanh toán khi nhận hàng (COD)</p>
          <PriceBlock priceOriginal={p.price_original} priceSale={p.price_sale} />
          <p class="text-gray-100 mt-4 mb-8 opacity-95">
            🚚 Giao tận nhà &nbsp;|&nbsp; Thanh toán COD &nbsp;|&nbsp; Đổi trả 100% nếu không đúng chất lượng
          </p>
          <div class="flex justify-center gap-4 flex-wrap">
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            <a href={SITE_PHONE_LINK} class="border-2 border-white text-white px-6 py-4 rounded-xl font-bold hover:bg-white transition" style="color:white;" onmouseover="this.style.color='#d97706'" onmouseout="this.style.color='white'">
              <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Thông tin sản phẩm & Giá */}
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-warm text-sm uppercase tracking-widest mb-4 inline-block">Thông Tin Sản Phẩm</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Khoai Deo Quảng Bình HLA FreshFarm</h2>
          </div>
          <div class="bg-white p-6 md:p-8 rounded-2xl shadow-xl grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 class="text-xl font-bold mb-4 flex items-center" style="color:#d97706;"><i class="fas fa-box mr-3"></i>Thông Tin Cơ Bản</h3>
              <div class="space-y-3 text-gray-700 text-sm">
                {[
                  ['Quy cách', p.unit || '500g / túi'],
                  ['Thành phần', '100% khoai lang đỏ'],
                  ['Hạn sử dụng', '6 tháng kể từ NSX'],
                  ['Bảo quản', 'Nơi khô ráo, thoáng mát'],
                  ['Sản xuất tại', 'Quảng Bình']
                ].map(([label, value]) => (
                  <div class="flex justify-between border-b pb-2">
                    <span class="font-semibold">{label}:</span>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 class="text-xl font-bold mb-4 flex items-center" style="color:#d97706;"><i class="fas fa-tags mr-3"></i>Giá Bán</h3>
              <div class="space-y-3">
                <div class="bg-amber-50 border-2 border-amber-200 p-4 rounded-xl">
                  <div class="flex justify-between items-center">
                    <span class="font-semibold text-sm">1 Túi (500g)</span>
                    <span class="text-xl font-bold" style="color:#d97706;">80.000đ</span>
                  </div>
                </div>
                <div class="bg-amber-50 border-2 border-amber-200 p-4 rounded-xl">
                  <div class="flex justify-between items-center">
                    <span class="font-semibold text-sm">3 Túi (1.5kg)</span>
                    <span class="text-xl font-bold" style="color:#d97706;">200.000đ</span>
                  </div>
                  <p class="text-xs text-green-600 mt-1"><i class="fas fa-tag mr-1"></i>Tiết kiệm 40.000đ</p>
                </div>
                <div class="bg-amber-50 border-2 border-amber-200 p-4 rounded-xl">
                  <div class="flex justify-between items-center">
                    <span class="font-semibold text-sm">5 Túi (2.5kg)</span>
                    <span class="text-xl font-bold" style="color:#d97706;">300.000đ</span>
                  </div>
                  <p class="text-xs text-green-600 mt-1"><i class="fas fa-tag mr-1"></i>Tiết kiệm 100.000đ</p>
                </div>
                <div class="p-4 rounded-xl border-2 border-amber-300" style="background:linear-gradient(135deg,#fef3c7,#ffedd5);">
                  <div class="flex justify-between items-center">
                    <span class="font-semibold text-sm">Đơn hàng từ 10 túi</span>
                    <span class="font-bold text-red-600">GIÁ SỈ</span>
                  </div>
                  <p class="text-xs text-gray-700 mt-1"><i class="fas fa-phone mr-1"></i>Liên hệ: {SITE_PHONE}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="p-6 md:p-8 rounded-2xl border-2 border-amber-200" style="background:linear-gradient(135deg,#fffbeb,#fefce8);">
            <h3 class="text-xl font-bold mb-6 text-center" style="color:#5a4a3a;"><i class="fas fa-shield-alt mr-2"></i>Cam Kết HLA FreshFarm</h3>
            <div class="grid md:grid-cols-2 gap-4">
              {[
                '100% khoai lang tự nhiên, không đường công nghiệp',
                'Làm thủ công truyền thống, phơi nắng tự nhiên',
                'Không chất bảo quản, không màu nhân tạo',
                'Đổi trả 100% nếu sản phẩm không đúng chất lượng'
              ].map((text) => (
                <div class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-3 mt-1"></i><span class="text-gray-700 text-sm">{text}</span></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA đặt số lượng lớn */}
      <section class="section-padding beige-bg">
        <div class="container mx-auto px-4 max-w-2xl text-center">
          <div class="text-5xl mb-4 floating">🎁</div>
          <h2 class="text-3xl font-bold heading-font mb-4" style="color:#5a4a3a;">Liên Hệ Đặt Số Lượng Lớn</h2>
          <p class="text-gray-600 mb-8">Dành cho doanh nghiệp, đối tác phân phối và quà biếu số lượng lớn</p>
          <div class="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a href={SITE_PHONE_LINK} class="gradient-khoai text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition">
              <i class="fas fa-phone-volume mr-2"></i>{SITE_PHONE}
            </a>
            <a href="/contact" class="border-2 border-gray-400 text-gray-700 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition">
              <i class="fas fa-envelope mr-2"></i>Liên Hệ
            </a>
          </div>
        </div>
      </section>

      {/* Phù hợp làm quà tặng */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-khoai text-sm uppercase tracking-widest mb-4 inline-block">Quà Tặng Ý Nghĩa</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Quà Biếu Từ Quê Hương</h2>
            <p class="text-gray-600 max-w-2xl mx-auto">
              Khoai deo không chỉ là món ăn, mà còn là tình cảm, là sự chia sẻ, là cách bạn nói "tôi nhớ bạn" bằng hương vị quê hương.
            </p>
          </div>
          <div class="grid md:grid-cols-2 gap-6 mb-10">
            {[
              ['fa-home', 'Quà Thăm Nhà', 'Thay vì bánh kẹo công nghiệp, khoai deo là món quà tự nhiên, mang đậm dấu ấn quê hương, tình cảm chân thật, đơn giản nhưng ý nghĩa.'],
              ['fa-plane-departure', 'Quà Du Lịch', 'Đặc sản địa phương, dễ mang theo, bảo quản lâu, là món quà lưu niệm lý tưởng cho du khách khi về thăm Quảng Bình.'],
              ['fa-heart', 'Quà Người Thân', 'Món quà dành tặng ông bà, bố mẹ, người thân xa quê, gợi nhớ về những ngày tháng giản dị, ấm áp của tuổi thơ.'],
              ['fa-briefcase', 'Quà Doanh Nghiệp', 'Quà tặng độc đáo, mang giá trị văn hóa địa phương, thể hiện sự chân thật, gần gũi và trân trọng đối tác.']
            ].map(([icon, title, desc]) => (
              <div class="contact-card bg-gray-50 p-6 rounded-xl">
                <h3 class="text-xl font-bold mb-2" style="color:#d97706;"><i class={`fas ${icon} mr-2`}></i>{title}</h3>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <p class="quote-large mx-auto max-w-lg text-center italic" style="border-left:none; padding-left:0;">
            Một túi khoai deo, vừa là món quà, vừa là <strong style="color:#d97706;">lời nhắn gửi yêu thương</strong>.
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
              ['fa-leaf', '100% Tự Nhiên', 'Khoai lang đỏ đất cát ven biển', '#fbbf24'],
              ['fa-ban', 'Không Đường', 'Vị ngọt hoàn toàn tự nhiên', '#fbbf24'],
              ['fa-flask', 'Không Bảo Quản', 'Không chất phụ gia công nghiệp', '#fbbf24'],
              ['fa-hand-holding-heart', 'Làm Thủ Công', 'Phơi nắng gió tự nhiên 5-7 ngày', '#fbbf24'],
              ['fa-money-bill-wave', 'Đổi Trả 100%', 'Nếu không đúng chất lượng', '#facc15']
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
              ['Khoai deo Quảng Bình khác gì khoai lang sấy thông thường?', 'Khoai deo được làm từ khoai lang đỏ hấp chín, giã nhuyễn, ủ men tự nhiên rồi cán mỏng phơi nắng gió 5-7 ngày, hoàn toàn không qua sấy nhiệt công nghiệp. Nhờ vậy khoai deo có vị ngọt dịu, dẻo mềm và hương thơm đặc trưng của nắng gió mà khoai sấy khô không có được.'],
              ['Vì sao khoai deo lại có vị chua nhẹ đặc trưng?', 'Trong quá trình ủ men tự nhiên 24-48 giờ, tinh bột trong khoai lên men nhẹ, tạo nên vị chua thanh đặc trưng hòa quyện cùng vị ngọt tự nhiên của khoai lang, đây là nét đặc trưng riêng của khoai deo Quảng Bình.'],
              ['Sản phẩm có dùng đường hay chất bảo quản không?', 'Không. Khoai Deo Quảng Bình HLA FreshFarm 100% khoai lang tự nhiên, không đường công nghiệp, không chất bảo quản, không màu nhân tạo.'],
              ['Nên bảo quản khoai deo như thế nào?', 'Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp và độ ẩm cao. Đậy kín túi sau khi mở để giữ độ mềm, không cần tủ lạnh vẫn giữ được 6 tháng. Nếu khoai hơi khô, có thể phun ít nước và ủ 5 phút cho mềm lại.'],
              ['Khoai deo có phù hợp làm quà biếu không?', 'Rất phù hợp. Khoai deo là đặc sản mộc mạc, chân thật của miền Trung, thích hợp làm quà thăm nhà, quà du lịch, quà tặng người thân xa quê hoặc quà tặng đối tác doanh nghiệp.'],
              [`Một túi ${p.unit || '500g'} dùng được bao lâu?`, `Một túi ${p.unit || '500g'} phù hợp dùng dần trong gia đình từ 1-2 tuần như món ăn vặt, ăn kèm trà, hoặc chia làm quà biếu cho người thân, bạn bè.`]
            ].map(([q, a]) => (
              <details class="faq-item">
                <summary class="faq-summary">
                  <span class="font-bold text-gray-800">❓ {q}</span>
                  <i class="fas fa-chevron-down faq-chevron" style="color:#d97706;"></i>
                </summary>
                <div class="faq-answer">
                  <p>{a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA chốt đơn */}
      <section class="section-padding gradient-khoai text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4">Đặt Hàng Ngay Hôm Nay</h2>
          <p class="text-xl font-light mb-4 opacity-95">Để nhận được khoai deo Quảng Bình nguyên chất.</p>
          <p class="text-gray-100 mb-10 opacity-95">Giao tận nhà – Thanh toán khi nhận hàng (COD)</p>
          <div class="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
            <a href="#order-form" class="bg-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition shadow-lg" style="color:#d97706;">
              <i class="fas fa-shopping-cart mr-2"></i>Đặt Hàng Ngay
            </a>
            <a href="/contact" class="border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-[#d97706] transition">
              <i class="fas fa-envelope mr-2"></i>Liên Hệ
            </a>
          </div>
          <div class="border-t border-white/30 pt-6">
            <p class="mb-1">
              <i class="fas fa-phone-alt mr-2"></i>
              Hotline tư vấn & đặt số lượng lớn: <strong class="text-xl">{SITE_PHONE}</strong>
            </p>
            <p class="text-sm opacity-90">Thời gian hỗ trợ: 7:00 - 20:00 (Thứ 2 - Chủ nhật)</p>
          </div>
        </div>
      </section>

      <ProductToastAndSpinner />
      <QuickOrderFormModal paymentMethods={paymentMethods} />
    </Layout>
  )
}
