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

export const NuTramPage: FC<PageProps> = ({ product: p, navProducts = [], paymentMethods = [] }) => {
  return (
    <Layout
      title="Nụ Trầm - Thư Thái, Thiền Định, Vượng Khí | HLA FreshFarm"
      description="Nụ trầm HLA FreshFarm - 93% bột trầm nguyên chất. Hương ấm dịu, thanh lọc không gian, nuôi dưỡng sự tĩnh tại. Phù hợp thiền, yoga, trà đạo và không gian sống cao cấp."
      activePath="/products/nu-tram"
      ogImage={p.image}
      navProducts={navProducts}
    >
      {/* Hero */}
      <section class={`relative gradient-bg text-white py-16 ${p.theme}`}>
        <div class="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div class="badge-incense mb-4">{p.badge || 'Thiền & Phong Thủy'}</div>
            <h1 class="text-4xl font-black heading-font mb-6">Nụ Trầm – Thư Thái, Thiền Định, Vượng Khí</h1>
            <p class="text-gray-200 mb-6">
              Tinh hoa trầm hương được chắt lọc thành từng nụ nhỏ. Chậm rãi cháy. Âm thầm lan tỏa.
              Đủ để một không gian lắng lại – và một tâm trí an yên.
            </p>
            <div class="grid grid-cols-3 gap-4 mb-8 text-center">
              <div><div class="text-2xl mb-1">🌿</div><p class="text-sm">93% bột trầm<br/>nguyên chất</p></div>
              <div><div class="text-2xl mb-1">⏳</div><p class="text-sm">20-30 phút/nụ<br/>Cháy chậm, lắng</p></div>
              <div><div class="text-2xl mb-1">🧘</div><p class="text-sm">Thiền – Trà đạo<br/>Vượng khí</p></div>
            </div>
            <div class="flex gap-4">
              <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            </div>
          </div>
          <img src="/static/images/Nu-tram-bg.webp" alt={p.name} class="floating rounded-2xl shadow-2xl w-full object-cover" />
        </div>
      </section>

      {/* Opening zen quote */}
      <section class="section-padding beige-bg">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <p class="quote-large text-left mx-auto max-w-xl" style="border-left-color:#9d7f4d;">
            Tinh hoa trầm hương được chắt lọc thành từng nụ nhỏ – không phô trương, không nồng nàn.
            Chỉ đủ để một không gian <strong style="color:#9d7f4d;">lắng lại</strong>.
          </p>
        </div>
      </section>

      {/* Nụ Trầm là gì? */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-earth text-sm uppercase tracking-widest mb-4 inline-block">Nụ Trầm Là Gì?</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Dạng Trầm Hương Nén Thủ Công</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div class="space-y-4">
              <p class="text-gray-700">
                Nụ trầm là dạng trầm hương được <strong style="color:#8b6f47;">nén thủ công</strong> từ{' '}
                <strong style="color:#5a4a3a;">bột trầm nguyên chất</strong>, để khi đốt lên, hương lan đều – cháy chậm – không gắt.
              </p>
              <div class="bg-amber-50 p-5 rounded-xl border-l-4 border-amber-600">
                <p class="text-gray-700 mb-1">Không phô trương.</p>
                <p class="text-gray-700">Không nồng nàn.</p>
              </div>
              <p class="quote-large text-left" style="border-left-color:#9d7f4d; font-size:1.1rem; line-height:1.75rem;">
                Chỉ đủ để bạn cảm thấy mình đang ở trong khoảnh khắc này.
              </p>
            </div>
            <div>
              <img src="/static/images/nu-tram-huong-thien.webp" alt="Nụ trầm hương thiền" class="rounded-2xl shadow-xl w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Nguồn gốc & Chất liệu */}
      <section class="section-padding" style="background-color:#ede7dd;">
        <div class="container mx-auto px-4 max-w-4xl">
          <div class="text-center mb-10">
            <span class="badge-incense text-sm uppercase tracking-widest mb-4 inline-block">Nguồn Gốc & Chất Liệu</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Tinh Hoa Từ Trầm Nguyên Chất</h2>
          </div>
          <div class="bg-white rounded-2xl shadow-md p-8">
            <h3 class="text-xl font-bold mb-5 text-center" style="color:#5a4a3a;">Nụ trầm HLA FreshFarm được làm từ:</h3>
            <ul class="space-y-0 text-gray-700 mb-4">
              <li class="flex items-start py-3 border-b" style="border-color:#ede7dd;"><i class="fas fa-check-circle text-xl mr-3 mt-0.5" style="color:#9d7f4d;"></i><span><strong>93% bột trầm nguyên chất</strong></span></li>
              <li class="flex items-start py-3 border-b" style="border-color:#ede7dd;"><i class="fas fa-check-circle text-xl mr-3 mt-0.5" style="color:#9d7f4d;"></i><span><strong>7% keo bời lời tự nhiên</strong> (chất kết dính truyền thống)</span></li>
              <li class="flex items-start py-3 border-b" style="border-color:#ede7dd;"><i class="fas fa-times-circle text-red-500 text-xl mr-3 mt-0.5"></i><span>Không hóa chất tạo mùi</span></li>
              <li class="flex items-start py-3"><i class="fas fa-times-circle text-red-500 text-xl mr-3 mt-0.5"></i><span>Không hương liệu tổng hợp</span></li>
            </ul>
            <p class="quote-large text-center mx-auto" style="border-left:none; padding-left:0; font-size:1.1rem;">
              Mỗi nụ trầm giữ được mùi trầm thật – ấm – sâu – và sạch.
            </p>
          </div>
        </div>
      </section>

      {/* CTA 1 */}
      <section class="section-padding gradient-incense text-white">
        <div class="container mx-auto px-4 max-w-2xl text-center">
          <i class="fas fa-spa text-5xl mb-5 opacity-90"></i>
          <h2 class="text-3xl font-bold heading-font mb-4">Trải Nghiệm Hương Trầm Ấm Dịu</h2>
          <p class="mb-6 opacity-95">Đặt hàng ngay để cảm nhận sự tĩnh tại trong không gian sống của bạn</p>
          <a href="#order-form" class="bg-white px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-2xl inline-block" style="color:#5a4a3a;">
            <i class="fas fa-shopping-cart mr-2"></i>Đặt Hàng Ngay
          </a>
        </div>
      </section>

      {/* Hương trầm & cảm nhận */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-earth text-sm uppercase tracking-widest mb-4 inline-block">Hương Trầm & Cảm Nhận</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Hương Ấm – Lắng Sâu</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10 items-center mb-10">
            <div class="order-2 md:order-1">
              <img src="/static/images/thien-dinh-voi-tram-huong.webp" alt="Thiền định với trầm hương" class="rounded-2xl shadow-xl w-full object-cover" />
            </div>
            <div class="order-1 md:order-2">
              <h3 class="font-bold mb-3" style="color:#5a4a3a;">Hương trầm khi đốt:</h3>
              <ul class="space-y-2 text-gray-700 mb-6">
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#9d7f4d;"></i><span>Ấm dịu, không cay mũi</span></li>
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#9d7f4d;"></i><span>Lan chậm, không ngột</span></li>
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#9d7f4d;"></i><span>Lắng sâu về cuối</span></li>
              </ul>
              <h3 class="font-bold mb-3" style="color:#5a4a3a;">Phù hợp cho:</h3>
              <ul class="space-y-2 text-gray-700">
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-3 mt-1"></i><span>Người mới dùng trầm</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-3 mt-1"></i><span>Không gian kín</span></li>
                <li class="flex items-start"><i class="fas fa-check-circle text-green-600 mr-3 mt-1"></i><span>Thực hành thiền – tĩnh tâm – thư giãn</span></li>
              </ul>
            </div>
          </div>
          <p class="quote-large mt-8 max-w-xl mx-auto text-center" style="border-left:none; padding-left:0; font-size:1.15rem;">
            Một nụ trầm cháy hết cũng là lúc hơi thở trở nên đều hơn.
          </p>
        </div>
      </section>

      {/* Thời gian & cách dùng */}
      <section class="section-padding" style="background-color:#ede7dd;">
        <div class="container mx-auto px-4 max-w-4xl">
          <div class="text-center mb-10">
            <span class="badge-incense text-sm uppercase tracking-widest mb-4 inline-block">Thời Gian & Cách Dùng</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">20–30 Phút / Nụ</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-6">
            <div class="contact-card bg-white p-8 rounded-xl text-center">
              <i class="fas fa-fire text-4xl mb-3" style="color:#c9a76b;"></i>
              <h3 class="text-xl font-bold mb-4" style="color:#5a4a3a;">Cách Đốt</h3>
              <ul class="space-y-2 text-gray-700 text-left text-sm">
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#9d7f4d;"></i><span>Đốt trên đế chịu nhiệt</span></li>
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#9d7f4d;"></i><span>Không cần quạt, không thổi mạnh</span></li>
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#9d7f4d;"></i><span>Để tự nhiên cháy chậm</span></li>
              </ul>
            </div>
            <div class="contact-card bg-white p-8 rounded-xl text-center">
              <i class="fas fa-home text-4xl mb-3" style="color:#c9a76b;"></i>
              <h3 class="text-xl font-bold mb-4" style="color:#5a4a3a;">Khuyên Dùng</h3>
              <ul class="space-y-2 text-gray-700 text-left text-sm">
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#9d7f4d;"></i><span>1 nụ / không gian nhỏ</span></li>
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#9d7f4d;"></i><span>1-2 nụ / phòng khách, phòng trà</span></li>
                <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#9d7f4d;"></i><span>Đốt trước 10-15 phút khi cần thư giãn</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Order / CTA */}
      <section id="order-form" class="section-padding gradient-incense text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <div class="badge-incense mb-4" style="background:rgba(255,255,255,0.25); color:white;">📦 Đặt Hàng Ngay</div>
          <h2 class="text-3xl font-bold heading-font mb-4">Đặt Hàng Nụ Trầm {p.unit || '20 nụ/hộp'}</h2>
          <p class="text-gray-100 mb-6 opacity-95">Đặt hàng ngay hôm nay để trải nghiệm sự tĩnh tại từ nụ trầm nguyên chất</p>
          <PriceBlock priceOriginal={p.price_original} priceSale={p.price_sale} />
          <p class="text-gray-100 mt-4 mb-8 opacity-95">
            🎁 Đóng gói cẩn thận &nbsp;|&nbsp; Giao nhanh toàn quốc &nbsp;|&nbsp; Hoàn tiền 100% nếu không hài lòng
          </p>
          <div class="flex justify-center gap-4 flex-wrap">
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            <a href={SITE_PHONE_LINK} class="border-2 border-white text-white px-6 py-4 rounded-xl font-bold hover:bg-white transition" style="color:white;" onmouseover="this.style.color='#9d7f4d'" onmouseout="this.style.color='white'">
              <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Công dụng & ứng dụng */}
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-earth text-sm uppercase tracking-widest mb-4 inline-block">Công Dụng & Ứng Dụng</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Nuôi Dưỡng Tâm Trí An Yên</h2>
          </div>
          <div class="grid md:grid-cols-3 gap-6 mb-10">
            {[
              ['fa-spa', 'Thư Giãn', 'Giảm stress, hỗ trợ giấc ngủ sâu'],
              ['fa-brain', 'Tĩnh Tâm', 'Giúp tâm trí tĩnh lặng, tập trung'],
              ['fa-house-chimney', 'Thanh Lọc', 'Tạo không gian sống trong lành']
            ].map(([icon, title, desc]) => (
              <div class="contact-card bg-white p-6 rounded-xl text-center">
                <i class={`fas ${icon} text-4xl mb-3`} style="color:#c9a76b;"></i>
                <h3 class="font-bold mb-2" style="color:#5a4a3a;">{title}</h3>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <div class="bg-amber-50 p-8 rounded-2xl">
            <h3 class="text-xl font-bold mb-6 text-center" style="color:#5a4a3a;">Ứng Dụng Phổ Biến</h3>
            <div class="grid md:grid-cols-2 gap-6">
              {[
                ['fa-om', 'Thiền – Yoga – Trà Đạo', 'Tạo không gian thiền định chuyên sâu'],
                ['fa-couch', 'Phòng Khách – Cửa Tiệm', 'Đón khách với hương thơm dịu nhẹ'],
                ['fa-yin-yang', 'Phong Thủy – Tâm Linh', 'Thanh lọc năng lượng không gian'],
                ['fa-building', 'Studio – Văn Phòng', 'Tạo không gian làm việc tĩnh tại']
              ].map(([icon, title, desc]) => (
                <div class="flex items-start">
                  <i class={`fas ${icon} text-2xl mr-4 mt-1`} style="color:#8b6f47;"></i>
                  <div>
                    <h4 class="font-bold text-gray-800 mb-1">{title}</h4>
                    <p class="text-gray-600 text-sm">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p class="quote-large mt-10 max-w-lg mx-auto text-center" style="border-left:none; padding-left:0;">
            Không gian sạch – tâm trí an – khí lành tự sinh.
          </p>
        </div>
      </section>

      {/* CTA đặt số lượng lớn */}
      <section class="section-padding gradient-bg text-white">
        <div class="container mx-auto px-4 max-w-2xl text-center">
          <h2 class="text-3xl font-bold heading-font mb-4">Liên Hệ Đặt Số Lượng Lớn</h2>
          <p class="text-gray-200 mb-8">Dành cho doanh nghiệp, đối tác phân phối và quà tặng cao cấp</p>
          <div class="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a href={SITE_PHONE_LINK} class="bg-white px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition" style="color:#3d2f24;">
              <i class="fas fa-phone-volume mr-2"></i>{SITE_PHONE}
            </a>
            <a href="/contact" class="border-2 border-white text-white px-8 py-4 rounded-xl font-bold hover:bg-white hover:text-[#3d2f24] transition">
              <i class="fas fa-envelope mr-2"></i>Liên Hệ
            </a>
          </div>
        </div>
      </section>

      {/* Giá trị phong thủy */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-incense text-sm uppercase tracking-widest mb-4 inline-block">Giá Trị Phong Thủy</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Tăng Sinh Khí – Thanh Lọc Năng Lượng</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <img src="/static/images/phong-thuy-tram-huong.webp" alt="Phong thủy với trầm hương" class="rounded-2xl shadow-xl w-full object-cover" />
            </div>
            <div>
              <p class="text-gray-700 mb-4">Theo quan niệm Á Đông:</p>
              <ul class="space-y-3 mb-6 text-gray-700">
                <li class="flex items-start"><i class="fas fa-seedling mr-3 mt-1" style="color:#8b6f47;"></i><span>Trầm giúp <strong>tăng sinh khí</strong></span></li>
                <li class="flex items-start"><i class="fas fa-wind mr-3 mt-1" style="color:#8b6f47;"></i><span>Thanh lọc năng lượng xấu</span></li>
                <li class="flex items-start"><i class="fas fa-balance-scale mr-3 mt-1" style="color:#8b6f47;"></i><span>Tạo cảm giác an toàn & cân bằng</span></li>
              </ul>
              <div class="bg-gray-50 p-5 rounded-xl">
                <h4 class="font-bold mb-3" style="color:#5a4a3a;">Nụ trầm thường được dùng:</h4>
                <ul class="space-y-1 text-gray-700 text-sm">
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#9d7f4d;"></i><span>Trước giờ thiền</span></li>
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#9d7f4d;"></i><span>Trước khi tiếp khách</span></li>
                  <li class="flex items-start"><i class="fas fa-circle text-xs mt-1.5 mr-3" style="color:#9d7f4d;"></i><span>Khi cần "làm mới" không gian</span></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thành phần & cam kết */}
      <section class="section-padding" style="background-color:#ede7dd;">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-earth text-sm uppercase tracking-widest mb-4 inline-block">Thành Phần & Cam Kết</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">100% Nguyên Chất</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-white p-6 rounded-2xl shadow-lg">
              <h3 class="text-xl font-bold mb-4" style="color:#9d7f4d;"><i class="fas fa-list-check mr-2"></i>Thành phần</h3>
              <div class="space-y-3">
                <div class="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                  <span class="font-semibold text-sm">Bột trầm nguyên chất</span>
                  <span class="badge-incense">93%</span>
                </div>
                <div class="flex items-center justify-between p-3 bg-amber-50 rounded-lg">
                  <span class="font-semibold text-sm">Keo bời lời tự nhiên</span>
                  <span class="badge-earth">7%</span>
                </div>
              </div>
            </div>
            <div class="bg-white p-6 rounded-2xl shadow-lg">
              <h3 class="text-xl font-bold mb-4" style="color:#66a530;"><i class="fas fa-award mr-2"></i>Cam kết HLA</h3>
              <ul class="space-y-2 text-sm text-gray-700">
                <li class="flex items-start"><i class="fas fa-times-circle text-red-500 mr-2 mt-1"></i><span>Không hương liệu</span></li>
                <li class="flex items-start"><i class="fas fa-times-circle text-red-500 mr-2 mt-1"></i><span>Không phụ gia hóa học</span></li>
                <li class="flex items-start"><i class="fas fa-times-circle text-red-500 mr-2 mt-1"></i><span>Không gây cay mắt, khó chịu</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Thông tin sản phẩm */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <span class="badge-incense text-sm uppercase tracking-widest mb-4 inline-block">Thông Tin Sản Phẩm</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Chi Tiết Sản Phẩm</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="contact-card bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-4" style="color:#5a4a3a;"><i class="fas fa-box-open mr-2" style="color:#9d7f4d;"></i>Quy cách đóng gói</h3>
              <div class="space-y-3 text-sm">
                <div class="flex justify-between items-center py-2 border-b"><span class="text-gray-700">Số lượng / hộp:</span><span class="font-bold" style="color:#5a4a3a;">{p.unit || '20 nụ'}</span></div>
                <div class="flex justify-between items-center py-2 border-b"><span class="text-gray-700">Thời gian cháy / nụ:</span><span class="font-bold" style="color:#5a4a3a;">20-30 phút</span></div>
                <div class="flex justify-between items-center py-2"><span class="text-gray-700">Hạn sử dụng:</span><span class="font-bold" style="color:#5a4a3a;">12 tháng kể từ NSX</span></div>
              </div>
            </div>
            <div class="contact-card bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-4" style="color:#5a4a3a;"><i class="fas fa-industry mr-2" style="color:#8b6f47;"></i>Sản xuất tại</h3>
              <p class="text-gray-700 text-sm mb-2"><strong style="color:#5a4a3a;">Công ty TNHH Nông sản & Du lịch HLA</strong></p>
              <p class="text-gray-600 text-sm mb-3"><i class="fas fa-map-marker-alt mr-2 text-green-600"></i>Thôn Trúc Ly, Xã Quảng Ninh, Quảng Trị</p>
              <div class="bg-green-50 p-3 rounded-lg">
                <p class="text-xs text-gray-700"><i class="fas fa-shield-alt mr-2 text-green-600"></i>Sản phẩm đã được kiểm định chất lượng và an toàn vệ sinh</p>
              </div>
            </div>
          </div>
          <div class="mt-8 bg-gradient-to-r from-amber-50 to-green-50 p-6 rounded-2xl text-center">
            <h3 class="text-xl font-bold mb-2" style="color:#5a4a3a;"><i class="fas fa-shipping-fast mr-2" style="color:#9d7f4d;"></i>Giao hàng toàn quốc</h3>
            <p class="text-gray-700 text-sm mb-4">Miễn phí vận chuyển cho đơn hàng từ 500.000đ • Thời gian giao: 1-5 ngày tùy khu vực</p>
            <div class="flex flex-wrap justify-center gap-3">
              <span class="bg-white px-4 py-2 rounded-full text-sm font-semibold"><i class="fas fa-truck mr-2" style="color:#66a530;"></i>Giao hàng nhanh</span>
              <span class="bg-white px-4 py-2 rounded-full text-sm font-semibold"><i class="fas fa-box mr-2" style="color:#8b6f47;"></i>Đóng gói cẩn thận</span>
              <span class="bg-white px-4 py-2 rounded-full text-sm font-semibold"><i class="fas fa-undo text-blue-600 mr-2"></i>Đổi trả dễ dàng</span>
            </div>
          </div>
        </div>
      </section>

      {/* Phù hợp làm quà tặng */}
      <section class="section-padding" style="background-color:#f5f2ed;">
        <div class="container mx-auto px-4 max-w-4xl">
          <div class="text-center mb-10">
            <span class="badge-incense text-sm uppercase tracking-widest mb-4 inline-block">Quà Tặng Ý Nghĩa</span>
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">Món Quà Cho Người Sành Điệu</h2>
          </div>
          <div class="bg-white p-10 rounded-2xl shadow-md text-center">
            <p class="text-gray-700 mb-6">Nụ trầm HLA FreshFarm phù hợp:</p>
            <div class="grid md:grid-cols-3 gap-6">
              <div>
                <i class="fas fa-om text-4xl mb-3" style="color:#c9a76b;"></i>
                <p class="text-gray-700 font-semibold">Quà tặng thiền – trà – yoga</p>
              </div>
              <div>
                <i class="fas fa-user-clock text-4xl mb-3" style="color:#c9a76b;"></i>
                <p class="text-gray-700 font-semibold">Quà tặng người lớn tuổi</p>
              </div>
              <div>
                <i class="fas fa-yin-yang text-4xl mb-3" style="color:#c9a76b;"></i>
                <p class="text-gray-700 font-semibold">Quà tinh thần, phong thủy</p>
              </div>
            </div>
          </div>
          <p class="quote-large mt-10 max-w-lg mx-auto text-center" style="border-left:none; padding-left:0;">
            Một món quà nhỏ nhưng mang theo sự tĩnh tại.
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
              ['fa-leaf', '100% Tự Nhiên', 'Nguyên liệu từ thiên nhiên', '#d9bd82'],
              ['fa-ban', 'Không Hương Liệu', 'Không tẩm hương nhân tạo', '#d9bd82'],
              ['fa-flask', 'Không Phụ Gia', 'Không chất công nghiệp', '#d9bd82'],
              ['fa-industry', 'Sản Xuất Chuẩn', 'Quy trình sạch, đạt chuẩn', '#d9bd82'],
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
              ['Nụ Trầm có gây khói nhiều không?', 'Không. Nụ Trầm cháy chậm và tỏa khói nhẹ, mỏng – phù hợp cả với phòng kín, phòng máy lạnh hoặc không gian nhỏ như phòng thiền, phòng trà.'],
              ['Đốt một nụ trầm mất bao lâu?', 'Khoảng 20-30 phút mỗi nụ, cháy chậm và đều. Nên đặt trên đế chịu nhiệt (đế gốm, lư xông) để đảm bảo an toàn và giữ mùi hương lan tỏa tự nhiên.'],
              ['Nụ Trầm khác gì với Nụ Vetiver, Nụ Thảo Mộc?', 'Cùng là dạng nụ hương nén thủ công của HLA FreshFarm, nhưng Nụ Trầm dùng 93% bột trầm nguyên chất, cho hương ấm – lắng sâu, đặc trưng cho không gian thiền định, phong thủy và tâm linh.'],
              ['Có phù hợp dùng khi thiền, trà đạo không?', 'Rất phù hợp. Hương trầm ấm dịu, lan chậm giúp tâm trí tĩnh lặng, hỗ trợ tập trung trong thiền định, trà đạo và các bài tập thư giãn.'],
              ['Trẻ nhỏ có thể ở gần khi đốt không?', 'Sản phẩm 100% nguyên chất, không hóa chất tạo mùi nên tương đối an toàn, nhưng khi đốt vẫn có lửa và khói nên cần đặt xa tầm tay trẻ em và luôn có người lớn giám sát.'],
              [`Một hộp ${p.unit || '20 nụ'} dùng được bao lâu?`, `Một hộp ${p.unit || '20 nụ'} đủ dùng cho khoảng 2-4 tuần sử dụng đều đặn mỗi ngày, tùy vào tần suất và số nụ dùng mỗi lần.`]
            ].map(([q, a]) => (
              <details class="faq-item">
                <summary class="faq-summary">
                  <span class="font-bold text-gray-800">❓ {q}</span>
                  <i class="fas fa-chevron-down faq-chevron" style="color:#9d7f4d;"></i>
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
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4" style="color:#5a4a3a;">Khi Bạn Cần Một Không Gian An Yên</h2>
          <p class="text-xl font-light mb-4" style="color:#8b6f47;">hãy để trầm làm phần việc của nó.</p>
          <p class="text-gray-600 mb-10">Đặt hàng ngay hôm nay để trải nghiệm sự tĩnh tại từ nụ trầm nguyên chất</p>
          <div class="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
            <a href="#order-form" class="gradient-incense text-white px-10 py-4 rounded-xl font-bold text-lg hover:opacity-90 transition shadow-lg">
              <i class="fas fa-shopping-cart mr-2"></i>Đặt Hàng Ngay
            </a>
            <a href="/contact" class="border-2 border-gray-300 text-gray-700 px-10 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition">
              <i class="fas fa-envelope mr-2"></i>Liên Hệ
            </a>
          </div>
          <div class="border-t border-gray-200 pt-6">
            <p class="text-gray-700 mb-1">
              <i class="fas fa-phone-alt mr-2" style="color:#8b6f47;"></i>
              Hotline tư vấn & đặt số lượng lớn: <strong class="text-xl" style="color:#8b6f47;">{SITE_PHONE}</strong>
            </p>
            <p class="text-gray-500 text-sm">Thời gian hỗ trợ: 7:00 - 20:00 (Thứ 2 - Chủ nhật)</p>
          </div>
        </div>
      </section>

      <ProductToastAndSpinner />
      <QuickOrderFormModal paymentMethods={paymentMethods} />
    </Layout>
  )
}
