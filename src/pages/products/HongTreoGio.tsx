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

export const HongTreoGioPage: FC<PageProps> = ({ product: p, navProducts = [], paymentMethods = [] }) => {
  return (
    <Layout
      title="Hồng Treo Gió Đà Lạt - Thức Quà Của Vùng Cao Nguyên | HLA FreshFarm"
      description="Hồng treo gió 100% từ hồng Đà Lạt chín cây. Treo khô tự nhiên ít nhất 3 tuần, ngọt dịu, dẻo mềm, không đường, không chất bảo quản. Quà biếu Tết sang trọng, tinh tế."
      activePath="/products/hong-treo-gio"
      ogImage={p.image}
      navProducts={navProducts}
    >
      {/* Hero */}
      <section class={`relative gradient-bg text-white py-16 ${p.theme}`}>
        <div class="absolute inset-0 hero-overlay" style="background-image:url('/static/images/hong-treo-gio-bg.webp'); background-size:cover; background-position:center; opacity:0.28;"></div>
        <div class="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10 items-center relative">
          <div>
            <div class="badge-orange mb-4">{p.badge || 'Quà Tết Cao Cấp'}</div>
            <h1 class="text-4xl font-black heading-font mb-2">Hồng Treo Gió</h1>
            <p class="text-lg text-orange-200 mb-6 italic">Thức quà của vùng cao nguyên Đà Lạt</p>
            <p class="text-gray-200 mb-6">
              100% hồng Đà Lạt chín cây, treo khô tự nhiên theo phương pháp Hoshigaki ít nhất 3 tuần.
              Ngọt dịu, dẻo mềm, không đường, không chất bảo quản.
            </p>
            <div class="grid grid-cols-3 gap-4 mb-8 text-center">
              <div><div class="text-2xl mb-1">🍊</div><p class="text-sm">100% hồng<br/>Đà Lạt chín cây</p></div>
              <div><div class="text-2xl mb-1">🌬️</div><p class="text-sm">Treo gió tự nhiên<br/>ít nhất 3 tuần</p></div>
              <div><div class="text-2xl mb-1">🚫</div><p class="text-sm">Không đường<br/>không bảo quản</p></div>
            </div>
            <div class="flex gap-4 flex-wrap">
              <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
              <a href={SITE_PHONE_LINK} class="border-2 border-white text-white px-6 py-4 rounded-xl font-bold hover:bg-white hover:text-[#ff5722] transition">
                <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
              </a>
            </div>
          </div>
          <img src="/static/images/hong-treo-gio1.webp" alt={p.name} class="floating rounded-2xl shadow-2xl w-full object-cover" />
        </div>
      </section>

      {/* Opening quote */}
      <section class="section-padding beige-bg">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <p class="quote-large text-left mx-auto max-w-xl" style="border-left-color:#ff7a50;">
            Không phải cứ để khô là thành hồng treo gió. Đó là cả một hành trình{' '}
            <strong style="color:#ff5722;">kiên nhẫn với gió, với nắng, với thời gian</strong>.
          </p>
        </div>
      </section>

      {/* Hồng Treo Gió là gì? */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-orange text-sm uppercase tracking-widest mb-4 inline-block">Hồng Treo Gió Là Gì?</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Nghệ Thuật Giữ Trọn Vị Ngọt Tự Nhiên</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <img src="/static/images/hong-treo-gio1.webp" alt="Hồng treo gió" class="rounded-2xl shadow-xl w-full object-cover" />
            </div>
            <div class="space-y-4">
              <p class="text-gray-700">
                Hồng treo gió là phương pháp chế biến hồng truyền thống theo kỹ thuật{' '}
                <strong style="color:#ff5722;">Hoshigaki</strong> – hồng tươi được gọt vỏ, treo trong không gian thoáng gió,
                để tự nhiên khô dần và <strong style="color:#5a4a3a;">massage đều tay</strong> mỗi ngày cho đến khi đạt độ dẻo mềm hoàn hảo.
              </p>
              <div class="bg-orange-50 p-5 rounded-xl border-l-4" style="border-color:#ff7a50;">
                <p class="text-gray-700 mb-1"><i class="fas fa-check-circle mr-2" style="color:#ff5722;"></i>Không sấy nhiệt</p>
                <p class="text-gray-700 mb-1"><i class="fas fa-check-circle mr-2" style="color:#ff5722;"></i>Không đường</p>
                <p class="text-gray-700"><i class="fas fa-check-circle mr-2" style="color:#ff5722;"></i>Không chất bảo quản</p>
              </div>
              <p class="quote-large text-left" style="border-left-color:#ff7a50; font-size:1.1rem; line-height:1.75rem;">
                Vị ngọt trong hồng treo gió là vị ngọt được thời gian chắt lọc, không phải vị ngọt được thêm vào.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Nguồn gốc */}
      <section class="section-padding" style="background-color:#fff3ee;">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-green text-sm uppercase tracking-widest mb-4 inline-block">Nguồn Gốc</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">100% Hồng Đà Lạt Chín Cây</h2>
          </div>
          <div class="grid md:grid-cols-3 gap-6 mb-10">
            {[
              ['🍊', 'Hồng Đà Lạt Chín Cây', 'Chọn từ những vườn hồng lâu năm trên cao nguyên Đà Lạt, thu hái đúng độ chín'],
              ['☀️', 'Đủ Nắng Đủ Gió', 'Khí hậu se lạnh, nắng dịu và gió cao nguyên tạo điều kiện lý tưởng để treo khô tự nhiên'],
              ['✨', 'Tuyển Chọn Kỹ Lưỡng', 'Từng trái hồng được tuyển chọn cẩn thận, đồng đều về kích cỡ và độ chín']
            ].map(([icon, title, desc]) => (
              <div class="contact-card bg-white p-6 rounded-xl text-center">
                <div class="text-4xl mb-3">{icon}</div>
                <h3 class="font-bold mb-2" style="color:#5a4a3a;">{title}</h3>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <p class="quote-large mx-auto max-w-lg text-center italic" style="border-left:none; padding-left:0;">
            Một trái hồng ngon bắt đầu từ một vùng đất biết chờ đợi mùa của nó.
          </p>
        </div>
      </section>

      {/* Quy trình 5 bước */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-orange text-sm uppercase tracking-widest mb-4 inline-block">Quy Trình</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Chúng Tôi Không Làm Nhanh</h2>
            <p class="text-gray-600">Quy trình treo gió kéo dài ít nhất 3 tuần, đòi hỏi sự kiên nhẫn và tỉ mỉ ở từng công đoạn</p>
          </div>
          <div class="gradient-orange text-white p-8 md:p-10 rounded-2xl">
            <div class="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
              {[
                ['fa-hand-holding-heart', 'Bước 1', 'Tuyển Chọn'],
                ['fa-cut', 'Bước 2', 'Gọt Vỏ'],
                ['fa-wind', 'Bước 3', 'Phơi Gió'],
                ['fa-hands', 'Bước 4', 'Massage'],
                ['fa-check-double', 'Bước 5', 'Hoàn Thành']
              ].map(([icon, step, desc]) => (
                <div class="process-step-box">
                  <div class="process-step-icon"><i class={`fas ${icon}`}></i></div>
                  <h4 class="font-bold mb-1">{step}</h4>
                  <p class="text-sm text-gray-100">{desc}</p>
                </div>
              ))}
            </div>
          </div>
          <p class="quote-large mt-10 max-w-xl mx-auto text-center" style="border-left:none; padding-left:0; font-size:1.15rem;">
            Mỗi trái hồng được massage đều tay hằng ngày để đường tự nhiên kết tinh trên bề mặt, tạo nên vị ngọt đặc trưng.
          </p>
        </div>
      </section>

      {/* Hương vị & trải nghiệm */}
      <section class="section-padding gradient-bg text-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-orange text-sm uppercase tracking-widest mb-4 inline-block">Hương Vị</span>
            <h2 class="text-3xl font-bold heading-font mb-2">Trải Nghiệm Vị Ngọt Tự Nhiên</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h3 class="font-bold mb-3">Hồng treo gió có:</h3>
              <ul class="space-y-2 text-gray-200 mb-6">
                <li class="flex items-start"><i class="fas fa-check-circle mr-3 mt-1" style="color:#ff7a50;"></i><span>Vị ngọt dịu, thanh tự nhiên</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle mr-3 mt-1" style="color:#ff7a50;"></i><span>Thịt dẻo mềm, tan nhẹ trong miệng</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle mr-3 mt-1" style="color:#ff7a50;"></i><span>Hương thơm nhẹ đặc trưng của hồng chín</span></li>
              </ul>
              <h3 class="font-bold mb-3">Phù hợp:</h3>
              <ul class="space-y-2 text-gray-200 mb-8">
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#ff7a50;"></i><span>Ăn trực tiếp như một món tráng miệng</span></li>
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#ff7a50;"></i><span>Kết hợp cùng trà nóng</span></li>
              </ul>
              <a href="#order-form" class="gradient-orange text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition inline-block">
                <i class="fas fa-shopping-cart mr-2"></i>Đặt Hàng Ngay
              </a>
            </div>
            <div>
              <img src="/static/images/hong-treo-gio-da-lat.webp" alt="Hồng treo gió Đà Lạt" class="rounded-2xl shadow-xl w-full object-cover mb-6" />
              <p class="quote-large text-left italic" style="border-left-color:#ff7a50; font-size:1.05rem;">
                Vị ngọt của hồng treo gió là vị ngọt cần thời gian để cảm nhận trọn vẹn.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dinh dưỡng */}
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-green text-sm uppercase tracking-widest mb-4 inline-block">Dinh Dưỡng</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Giá Trị Dinh Dưỡng Tự Nhiên</h2>
          </div>
          <div class="grid md:grid-cols-3 gap-6 mb-10">
            {[
              ['🌾', 'Chất Xơ', 'Hỗ trợ tiêu hóa, tốt cho hệ đường ruột'],
              ['🍊', 'Vitamin A, C', 'Tăng cường sức đề kháng, tốt cho thị lực và làn da'],
              ['⚡', 'Khoáng Chất', 'Kali, mangan tự nhiên hỗ trợ hoạt động cơ thể']
            ].map(([icon, title, desc]) => (
              <div class="contact-card bg-white p-6 rounded-xl text-center">
                <div class="text-4xl mb-3">{icon}</div>
                <h3 class="font-bold mb-2" style="color:#5a4a3a;">{title}</h3>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <div class="bg-orange-50 p-8 rounded-2xl">
            <h3 class="text-xl font-bold mb-6 text-center" style="color:#5a4a3a;">Phù Hợp Cho</h3>
            <div class="grid md:grid-cols-3 gap-6 text-center">
              {[
                ['fa-user-clock', 'Người lớn tuổi'],
                ['fa-leaf', 'Ăn uống lành mạnh'],
                ['fa-gift', 'Quà tặng sức khỏe']
              ].map(([icon, title]) => (
                <div>
                  <i class={`fas ${icon} text-3xl mb-2`} style="color:#ff5722;"></i>
                  <p class="font-semibold text-gray-700">{title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Order / CTA */}
      <section id="order-form" class="section-padding gradient-orange text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <div class="mb-4 inline-block px-4 py-2 rounded-full font-semibold" style="background:rgba(255,255,255,0.25);">📦 Đặt Hàng Ngay</div>
          <h2 class="text-3xl font-bold heading-font mb-4">Đặt Hàng Hồng Treo Gió {p.unit || '500g/túi'}</h2>
          <p class="text-gray-100 mb-6 opacity-95">Đặt hàng ngay hôm nay để thưởng thức thức quà cao nguyên Đà Lạt</p>
          <PriceBlock priceOriginal={p.price_original} priceSale={p.price_sale} />
          <p class="text-gray-100 mt-4 mb-8 opacity-95">
            🎁 Đóng gói cẩn thận &nbsp;|&nbsp; Giao nhanh toàn quốc &nbsp;|&nbsp; Hoàn tiền 100% nếu không hài lòng
          </p>
          <div class="flex justify-center gap-4 flex-wrap">
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            <a href={SITE_PHONE_LINK} class="border-2 border-white text-white px-6 py-4 rounded-xl font-bold hover:bg-white transition" style="color:white;" onmouseover="this.style.color='#ff5722'" onmouseout="this.style.color='white'">
              <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Thành phần & cam kết */}
      <section class="section-padding" style="background-color:#fff3ee;">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-orange text-sm uppercase tracking-widest mb-4 inline-block">Thành Phần & Cam Kết</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">100% Tự Nhiên</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-white p-6 rounded-2xl shadow-lg">
              <h3 class="text-xl font-bold mb-4" style="color:#ff5722;"><i class="fas fa-list-check mr-2"></i>Thành phần</h3>
              <div class="space-y-3">
                <div class="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                  <span class="font-semibold text-sm">Quả hồng Đà Lạt chín cây</span>
                  <span class="badge-orange">100%</span>
                </div>
                <p class="text-gray-600 text-sm mt-3">Được treo khô tự nhiên ít nhất 3 tuần, không qua sấy nhiệt hay tẩm ướp phụ gia.</p>
              </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-lg">
              <h3 class="text-xl font-bold mb-4" style="color:#66a530;"><i class="fas fa-award mr-2"></i>Cam kết HLA</h3>
              <ul class="space-y-2 text-sm text-gray-700">
                <li class="flex items-start"><i class="fas fa-times-circle text-red-500 mr-2 mt-1"></i><span>Không đường</span></li>
                <li class="flex items-start"><i class="fas fa-times-circle text-red-500 mr-2 mt-1"></i><span>Không chất bảo quản</span></li>
                <li class="flex items-start"><i class="fas fa-times-circle text-red-500 mr-2 mt-1"></i><span>Không phụ gia hóa học</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Hướng dẫn sử dụng & bảo quản */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-green text-sm uppercase tracking-widest mb-4 inline-block">Hướng Dẫn</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Sử Dụng & Bảo Quản</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-6">
            <div class="gradient-orange text-white p-8 rounded-2xl">
              <h3 class="text-xl font-bold mb-4"><i class="fas fa-utensils mr-2"></i>Cách Sử Dụng</h3>
              <ul class="space-y-2 text-sm text-gray-100">
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3"></i><span>Ăn ngay như món tráng miệng</span></li>
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3"></i><span>Làm nguyên liệu chế biến các món khác</span></li>
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3"></i><span>Kết hợp cùng trà nóng</span></li>
              </ul>
            </div>
            <div class="gradient-green text-white p-8 rounded-2xl">
              <h3 class="text-xl font-bold mb-4"><i class="fas fa-box-open mr-2"></i>Bảo Quản</h3>
              <ul class="space-y-2 text-sm text-gray-100">
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3"></i><span>Nơi khô ráo, thoáng mát hoặc ngăn đông</span></li>
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3"></i><span>Bảo quản trong ngăn mát tủ lạnh khi mở túi</span></li>
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3"></i><span>Không sử dụng khi có dấu hiệu hư hỏng</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Thông tin sản phẩm */}
      <section class="section-padding gradient-bg text-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-orange text-sm uppercase tracking-widest mb-4 inline-block">Thông Tin Sản Phẩm</span>
            <h2 class="text-3xl font-bold heading-font mb-2">Chi Tiết Sản Phẩm</h2>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              ['fa-weight-hanging', 'Khối Lượng', p.unit || '500g/túi'],
              ['fa-calendar-check', 'Hạn Sử Dụng', '06 tháng'],
              ['fa-industry', 'Sản Xuất & Đóng Gói', 'Lô E, KQH Xuân Trường II, Xuân Trường, Đà Lạt'],
              ['fa-certificate', 'Giấy Phép', 'ĐKCL VSATTP: 96/2023/ATTP-ĐK']
            ].map(([icon, title, desc]) => (
              <div class="process-step-box">
                <div class="process-step-icon"><i class={`fas ${icon}`}></i></div>
                <h4 class="font-bold mb-1 text-sm">{title}</h4>
                <p class="text-xs text-gray-200">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA đặt số lượng lớn */}
      <section class="section-padding beige-bg">
        <div class="container mx-auto px-4 max-w-2xl text-center">
          <div class="text-5xl mb-4 floating">🎁</div>
          <h2 class="text-3xl font-bold heading-font mb-4" style="color:#5a4a3a;">Liên Hệ Đặt Số Lượng Lớn</h2>
          <p class="text-gray-600 mb-8">Dành cho doanh nghiệp, đối tác phân phối và quà biếu Tết số lượng lớn</p>
          <div class="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a href={SITE_PHONE_LINK} class="gradient-orange text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition">
              <i class="fas fa-phone-volume mr-2"></i>{SITE_PHONE}
            </a>
            <a href="/contact" class="border-2 border-gray-400 text-gray-700 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition">
              <i class="fas fa-envelope mr-2"></i>Liên Hệ
            </a>
          </div>
        </div>
      </section>

      {/* Phù hợp làm quà biếu */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-orange text-sm uppercase tracking-widest mb-4 inline-block">Quà Biếu Ý Nghĩa</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Phù Hợp Làm Quà Biếu</h2>
          </div>
          <div class="grid md:grid-cols-3 gap-6 mb-10">
            {[
              ['/static/images/hop-qua.webp', 'Quà Biếu Tết'],
              ['/static/images/qua-tang-nguoi-lon-tuoi.webp', 'Quà Người Lớn Tuổi'],
              ['/static/images/qua-tang-suc-khoe-tinh-te.webp', 'Quà Sức Khỏe Tinh Tế']
            ].map(([img, title]) => (
              <div class="gallery-image">
                <img src={img} alt={title} class="w-full h-48 object-cover" />
                <p class="text-center font-semibold py-3" style="color:#5a4a3a;">{title}</p>
              </div>
            ))}
          </div>
          <div class="grid md:grid-cols-3 gap-6">
            {[
              ['fa-gift', 'Quà Biếu Tết', 'Hộp quà sang trọng, ý nghĩa cho dịp Tết cổ truyền'],
              ['fa-user-clock', 'Quà Người Lớn Tuổi', 'Món quà tốt cho sức khỏe, hợp khẩu vị người lớn tuổi'],
              ['fa-heart', 'Quà Sức Khỏe Tinh Tế', 'Thể hiện sự quan tâm tinh tế đến sức khỏe người nhận']
            ].map(([icon, title, desc]) => (
              <div class="contact-card bg-gray-50 p-6 rounded-xl text-center">
                <i class={`fas ${icon} text-4xl mb-3`} style="color:#ff5722;"></i>
                <h3 class="font-bold mb-2" style="color:#5a4a3a;">{title}</h3>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <p class="quote-large mt-10 max-w-lg mx-auto text-center italic" style="border-left:none; padding-left:0;">
            Một món quà giản dị nhưng gói trọn cả sự chăm chút và thời gian.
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
              ['fa-leaf', '100% Tự Nhiên', 'Nguyên liệu từ hồng Đà Lạt chín cây', '#ffab91'],
              ['fa-ban', 'Không Đường', 'Vị ngọt hoàn toàn tự nhiên', '#ffab91'],
              ['fa-flask', 'Không Bảo Quản', 'Không chất phụ gia công nghiệp', '#ffab91'],
              ['fa-industry', 'Sản Xuất Chuẩn', 'Quy trình sạch, đạt chuẩn ATTP', '#ffab91'],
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
              ['Hồng treo gió khác gì với hồng sấy khô thông thường?', 'Hồng treo gió được làm theo phương pháp Hoshigaki – treo trong không gian thoáng gió và massage đều tay mỗi ngày ít nhất 3 tuần, hoàn toàn không qua sấy nhiệt. Nhờ vậy giữ được vị ngọt tự nhiên, thịt dẻo mềm và không cần thêm đường hay chất bảo quản.'],
              ['Vì sao hồng treo gió lại có vị ngọt đậm mà không cần thêm đường?', 'Trong quá trình treo khô tự nhiên, đường có sẵn trong quả hồng dần kết tinh và cô đặc lại trên bề mặt, tạo nên vị ngọt đậm đà tự nhiên mà không cần bổ sung thêm bất kỳ loại đường nào.'],
              ['Sản phẩm có dùng chất bảo quản không?', 'Không. Hồng treo gió HLA FreshFarm 100% từ hồng Đà Lạt chín cây, không đường, không chất bảo quản, không phụ gia hóa học.'],
              ['Nên bảo quản hồng treo gió như thế nào?', 'Bảo quản nơi khô ráo, thoáng mát hoặc để trong ngăn đông. Sau khi mở túi nên bảo quản trong ngăn mát tủ lạnh và sử dụng trong thời gian ngắn để giữ trọn hương vị.'],
              ['Hồng treo gió có phù hợp làm quà biếu Tết không?', 'Rất phù hợp. Với hình thức đẹp mắt, ý nghĩa và tốt cho sức khỏe, hồng treo gió là món quà biếu Tết sang trọng, tinh tế, đặc biệt hợp cho người lớn tuổi.'],
              [`Một túi ${p.unit || '500g'} dùng được bao lâu?`, `Một túi ${p.unit || '500g'} phù hợp dùng dần trong gia đình từ 1-2 tuần, hoặc chia làm quà biếu cho người thân, bạn bè trong dịp lễ Tết.`]
            ].map(([q, a]) => (
              <details class="faq-item">
                <summary class="faq-summary">
                  <span class="font-bold text-gray-800">❓ {q}</span>
                  <i class="fas fa-chevron-down faq-chevron" style="color:#ff5722;"></i>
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
      <section class="section-padding gradient-orange text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4">Mang Thức Quà Cao Nguyên Đà Lạt Về Nhà</h2>
          <p class="text-xl font-light mb-4 opacity-95">Ngọt dịu, dẻo mềm, trọn vẹn tự nhiên.</p>
          <p class="text-gray-100 mb-10 opacity-95">Đặt hàng ngay hôm nay để thưởng thức hoặc làm quà biếu ý nghĩa</p>
          <div class="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
            <a href="#order-form" class="bg-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition shadow-lg" style="color:#ff5722;">
              <i class="fas fa-shopping-cart mr-2"></i>Đặt Hàng Ngay
            </a>
            <a href="/contact" class="border-2 border-white text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-[#ff5722] transition">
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
