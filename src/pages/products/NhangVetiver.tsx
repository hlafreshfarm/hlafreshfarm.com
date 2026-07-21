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

export const NhangVetiverPage: FC<PageProps> = ({ product: p, navProducts = [], paymentMethods = [] }) => {
  return (
    <Layout
      title="Nhang Vetiver Nguyên Chất - Hương Sạch Quảng Bình | HLA FreshFarm"
      description="Nhang Vetiver 100% tự nhiên từ rễ Vetiver Quảng Bình. Ít khói, thơm dịu, không cay mắt. Phù hợp thờ cúng, thiền, yoga, xông nhà."
      activePath="/products/nhang-vetiver"
      ogImage={p.image}
      navProducts={navProducts}
    >
      <section class={`relative gradient-bg text-white py-16 ${p.theme}`}>
        <div class="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div class="badge-green mb-4">100% TỰ NHIÊN - KHÔNG HÓA CHẤT</div>
            <h1 class="text-4xl font-black heading-font mb-6">Hương Sạch Tự Nhiên Từ Rễ Vetiver Quảng Bình</h1>
            <p class="text-gray-200 mb-6">Mang đến không gian thanh tịnh – an lành – thư giãn sâu cho gia đình bạn</p>
            <ul class="space-y-2 mb-8 text-gray-100">
              <li><i class="fas fa-check text-green-400 mr-2"></i>100% tự nhiên – không hóa chất</li>
              <li><i class="fas fa-check text-green-400 mr-2"></i>Ít khói – thơm dịu – không cay mắt</li>
              <li><i class="fas fa-check text-green-400 mr-2"></i>Thích hợp thờ cúng, thiền, yoga, xông nhà</li>
            </ul>
            <div class="flex gap-4">
              <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            </div>
          </div>
          <img src={p.image} alt={p.name} class="rounded-2xl shadow-2xl w-full object-cover" />
        </div>
      </section>

      {/* Problems */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <h2 class="text-3xl font-bold heading-font text-center mb-12" style="color:#5a4a3a;">
            Bạn Có Gặp Những Vấn Đề Này Khi Thắp Nhang Ngoài Thị Trường?
          </h2>
          <div class="grid md:grid-cols-3 gap-6">
            {[
              ['Cay mắt – đau đầu', 'Nhang hóa chất gây khó chịu, ảnh hưởng sức khỏe'],
              ['Mùi nồng – sốc – khó chịu', 'Hương liệu tổng hợp gây khó chịu cho gia đình'],
              ['Khói dày gây ngột ngạt', 'Không gian thờ cúng trở nên đen xì, mất vệ sinh'],
              ['Lo lắng độc tố', 'Nhang tẩm hóa chất có thể gây hại cho sức khỏe'],
              ['Không cảm giác thanh', 'Thắp bàn thờ mà không an tâm, không linh thiêng'],
              ['Không rõ nguồn gốc', 'Nguyên liệu không minh bạch, chất lượng không đảm bảo']
            ].map(([title, desc]) => (
              <div class="contact-card bg-gray-50 p-6 rounded-xl text-center">
                <i class="fas fa-times-circle text-3xl text-red-400 mb-3"></i>
                <h3 class="font-bold mb-2">{title}</h3>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <p class="text-center mt-10 text-xl font-bold" style="color:#5a4a3a;">
            NHANG VETIVER NGUYÊN CHẤT là Giải Pháp Tối Ưu Cho Tất Cả Vấn Đề Trên!
          </p>
        </div>
      </section>

      {/* Composition */}
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-3xl font-bold heading-font text-center mb-2" style="color:#5a4a3a;">🎋 NHANG VETIVER – 100% TINH CHẤT RỄ VETIVER</h2>
          <p class="text-center text-gray-600 mb-10">Sản Phẩm Từ Thiên Nhiên Quảng Bình</p>

          <div class="grid md:grid-cols-2 gap-10">
            <div>
              <h3 class="text-xl font-bold mb-4" style="color:#5a4a3a;">Thành Phần</h3>
              <div class="flex gap-6 mb-4">
                <div class="text-center">
                  <div class="text-3xl font-black text-green-600">90%</div>
                  <p class="text-sm text-gray-600">Bột rễ Vetiver</p>
                </div>
                <div class="text-center">
                  <div class="text-3xl font-black text-green-600">10%</div>
                  <p class="text-sm text-gray-600">Keo bời lời</p>
                </div>
              </div>
              <p class="text-gray-600 mb-2">Tăm tre tự nhiên</p>
              <p class="font-semibold" style="color:#5a4a3a;">KHÔNG hóa chất – KHÔNG phẩm màu – KHÔNG hương liệu tổng hợp</p>
            </div>
            <div>
              <h3 class="text-xl font-bold mb-4" style="color:#5a4a3a;">Thông Số Kỹ Thuật</h3>
              <ul class="space-y-2 text-gray-700">
                <li><i class="fas fa-weight-hanging mr-2 text-green-600"></i>Khối lượng: 500g</li>
                <li><i class="fas fa-ruler mr-2 text-green-600"></i>Dài nhang: 25cm</li>
                <li><i class="fas fa-clock mr-2 text-green-600"></i>Thời gian cháy: 40–55 phút/nén</li>
                <li><i class="fas fa-wind mr-2 text-green-600"></i>Đặc tính: Thơm dịu – ít khói – cháy đều</li>
              </ul>
            </div>
          </div>

          <div class="mt-10 bg-white rounded-xl p-6">
            <h4 class="font-bold mb-2" style="color:#5a4a3a;">Xuất Xứ Rõ Ràng</h4>
            <p class="text-gray-700">Sản xuất tại: Thôn Trúc Ly, Xã Quảng Ninh, Quảng Trị</p>
            <p class="text-gray-700">Phân phối bởi: Công ty TNHH Nông sản & Du lịch HLA</p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <h2 class="text-3xl font-bold heading-font text-center mb-12" style="color:#5a4a3a;">🌟 Lợi Ích Khi Sử Dụng Nhang Vetiver HLA</h2>
          <div class="grid md:grid-cols-3 gap-6">
            {[
              ['fa-om', 'Thờ Cúng Trang Trọng', 'Hương thơm dịu nhẹ, sang trọng, giúp không gian thờ trở nên ấm cúng & linh thiêng.'],
              ['fa-hands-praying', 'Thanh Tẩy Năng Lượng', 'Khử mùi hôi, mùi ẩm mốc, xua uế khí – phù hợp dọn nhà, nhập trạch, mở cửa hàng.'],
              ['fa-spa', 'Hỗ Trợ Thiền - Yoga', 'Hương Vetiver giúp giảm căng thẳng, ổn định tâm trí, nâng cao chất lượng thiền.'],
              ['fa-wind', 'Khử Mùi Hiệu Quả', 'Rễ Vetiver là chất khử mùi tự nhiên mạnh mẽ, an toàn với người nhạy cảm.'],
              ['fa-shield-heart', 'An Toàn Gia Đình', 'Không cay mắt – không đau đầu – không độc tố. Phù hợp cả trẻ em và người lớn tuổi.'],
              ['fa-lungs', 'Thân Thiện Sức Khỏe', '100% tự nhiên, không gây hại cho hệ hô hấp, tạo môi trường sống trong lành.']
            ].map(([icon, title, desc]) => (
              <div class="contact-card bg-gray-50 p-6 rounded-xl">
                <i class={`fas ${icon} text-3xl text-green-600 mb-3`}></i>
                <h3 class="font-bold mb-2">{title}</h3>
                <p class="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-3xl font-bold heading-font text-center mb-2" style="color:#5a4a3a;">So Sánh: Nhang Sạch vs Nhang Hóa Chất</h2>
          <p class="text-center text-gray-600 mb-10">Sự khác biệt rõ ràng trong chất lượng</p>
          <div class="overflow-x-auto bg-white rounded-xl">
            <table class="w-full comparison-table">
              <thead>
                <tr><th>Tiêu Chí</th><th>Nhang Hóa Chất</th><th>Nhang Vetiver HLA</th></tr>
              </thead>
              <tbody>
                <tr><td>Mùi hương</td><td>❌ Mùi nồng gắt, hóa chất</td><td>✔️ Hương thơm tự nhiên, dịu nhẹ</td></tr>
                <tr><td>Khói</td><td>❌ Khói đen dày đặc</td><td>✔️ Khói ít – cháy êm</td></tr>
                <tr><td>Tác động sức khỏe</td><td>❌ Dễ gây đau đầu, cay mắt</td><td>✔️ Hoàn toàn an toàn</td></tr>
                <tr><td>Thành phần</td><td>❌ Nhiều phụ gia tổng hợp</td><td>✔️ 100% tự nhiên</td></tr>
                <tr><td>Phù hợp sử dụng</td><td>❌ Không an toàn cho trẻ em</td><td>✔️ Dùng được cho mọi lứa tuổi</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <h2 class="text-3xl font-bold heading-font text-center mb-2" style="color:#5a4a3a;">💬 Khách Hàng Nói Gì Về Nhang Vetiver?</h2>
          <p class="text-center text-gray-600 mb-10">Hơn 1000+ khách hàng hài lòng</p>
          <div class="grid md:grid-cols-3 gap-6">
            {[
              ['TH', '"Hương thơm cực dễ chịu, không hắc như nhang chợ. Gia đình tôi dùng để thờ cúng rất hài lòng. Sẽ mua tiếp!"', 'Đã mua 3 lần'],
              ['NM', '"Xông nhà rất tốt, không gian nhà mình thơm mát, ngủ ngon hơn hẳn. Vợ tôi rất thích dùng khi tập yoga."', 'Khách hàng thân thiết'],
              ['LA', '"Dùng thờ cúng rất thanh, cảm giác an tâm. Con tôi bị hen mà vẫn dùng được, không cay mắt chút nào!"', 'Mua lại nhiều lần']
            ].map(([initials, quote, tag]) => (
              <div class="contact-card bg-gray-50 p-6 rounded-xl">
                <div class="w-12 h-12 rounded-full gradient-green text-white flex items-center justify-center font-bold mb-4">{initials}</div>
                <p class="text-gray-700 mb-3 italic">{quote}</p>
                <p class="text-green-600 text-sm font-semibold">{tag}</p>
              </div>
            ))}
          </div>
          <p class="text-center mt-8 font-semibold" style="color:#5a4a3a;">98% khách hàng quay lại đặt thêm đơn thứ 2</p>
        </div>
      </section>

      {/* Offer / Order */}
      <section id="order-form" class="section-padding gradient-bg text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <div class="badge-green mb-4">🎁 Ưu Đãi Đặc Biệt Hôm Nay</div>
          <h2 class="text-3xl font-bold heading-font mb-6">COMBO NHANG VETIVER 500G</h2>
          <PriceBlock priceOriginal={p.price_original} priceSale={p.price_sale} />
          <p class="text-gray-300 mt-4 mb-8">
            🎁 Túi mẫu mini để dùng thử (Trị giá 50.000đ) &nbsp;|&nbsp; Giao nhanh toàn quốc &nbsp;|&nbsp; Hoàn tiền 100% nếu không hài lòng
          </p>
          <div class="flex justify-center gap-4">
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            <a href={SITE_PHONE_LINK} class="border-2 border-white text-white px-6 py-4 rounded-xl font-bold hover:bg-white hover:text-green-700 transition">
              <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Usage guide */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-3xl font-bold heading-font text-center mb-10" style="color:#5a4a3a;">📘 Hướng Dẫn Sử Dụng Nhang Vetiver</h2>
          <div class="grid md:grid-cols-4 gap-6 text-center mb-10">
            <div><div class="text-3xl mb-2">🙏</div><h3 class="font-bold mb-1">Thờ Cúng</h3><p class="text-sm text-gray-600">1-3 nén mỗi lần, hàng ngày</p></div>
            <div><div class="text-3xl mb-2">🧘</div><h3 class="font-bold mb-1">Thiền / Yoga</h3><p class="text-sm text-gray-600">1 nén trước 5-10 phút</p></div>
            <div><div class="text-3xl mb-2">✨</div><h3 class="font-bold mb-1">Thanh Tẩy</h3><p class="text-sm text-gray-600">1-2 nén mỗi phòng</p></div>
            <div><div class="text-3xl mb-2">🌬️</div><h3 class="font-bold mb-1">Khử Mùi</h3><p class="text-sm text-gray-600">1 nén khi có mùi hôi</p></div>
          </div>
          <p class="text-center text-gray-600 italic">
            Dùng mỗi ngày để giữ không gian an lành & thanh khiết. Đặc biệt hiệu quả vào buổi sáng sớm hoặc trước khi đi ngủ.
          </p>
        </div>
      </section>

      <ProductToastAndSpinner />
      <QuickOrderFormModal paymentMethods={paymentMethods} />
    </Layout>
  )
}
