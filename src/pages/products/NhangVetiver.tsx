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
      description="Nhang Vetiver 100% tự nhiên từ rễ Vetiver Quảng Bình. Ít khói, thơm dịu, không cay mắt. Phù hợp thờ cúng, thiền, yoga, và thanh tẩy không gian nhà cửa."
      activePath="/products/nhang-vetiver"
      ogImage={p.image}
      navProducts={navProducts}
    >
      {/* Hero */}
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
          <img src={p.image} alt={p.name} class="floating rounded-2xl shadow-2xl w-full object-cover" />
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

      {/* Product story + production process */}
      <section class="section-padding beige-bg">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-10">
            <h2 class="text-3xl font-bold heading-font mb-2" style="color:#5a4a3a;">🌾 Hương Sạch Từ Vùng Đất Quảng Bình</h2>
            <p class="text-gray-700">Nơi rễ Vetiver được xem như báu vật của thiên nhiên</p>
          </div>

          <div class="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div class="grid md:grid-cols-2">
              <div class="p-8 md:p-10">
                <h3 class="text-xl font-bold mb-4" style="color:#5a4a3a;">Truyền Thống Lâu Đời Từ Quảng Bình</h3>
                <p class="text-gray-700 mb-4">Tại Quảng Bình, rễ Vetiver được người dân dùng từ hàng chục năm nay để:</p>
                <ul class="space-y-3 mb-6 text-gray-700">
                  <li class="flex items-start"><i class="fas fa-leaf text-green-600 mt-1 mr-3"></i><span><strong>Khử mùi ẩm mốc</strong> – thanh lọc không khí tự nhiên</span></li>
                  <li class="flex items-start"><i class="fas fa-leaf text-green-600 mt-1 mr-3"></i><span><strong>Xua côn trùng</strong> – bảo vệ nhà cửa an toàn</span></li>
                  <li class="flex items-start"><i class="fas fa-leaf text-green-600 mt-1 mr-3"></i><span><strong>Thanh lọc không gian</strong> – tạo môi trường sống trong lành</span></li>
                  <li class="flex items-start"><i class="fas fa-leaf text-green-600 mt-1 mr-3"></i><span><strong>Giữ sự an lành</strong> – mang lại bình yên cho gia đình</span></li>
                </ul>
                <div class="bg-green-50 p-5 rounded-xl border-l-4" style="border-color:#66a530;">
                  <p class="text-gray-800 font-semibold italic">"Rễ Vetiver không chỉ là nguyên liệu, đó là di sản thiên nhiên được truyền từ thế hệ này sang thế hệ khác."</p>
                </div>
              </div>
              <div class="relative h-64 md:h-auto">
                <img src="/static/images/Re-vetiver.webp" alt="Rễ Vetiver nguyên liệu tự nhiên" class="absolute inset-0 w-full h-full object-cover" />
              </div>
            </div>

            <div class="gradient-green text-white p-8 md:p-10">
              <h3 class="text-xl font-bold mb-6 text-center">Quy Trình Sản Xuất 100% Tự Nhiên</h3>
              <div class="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                {[
                  ['🌾', 'Bước 1', 'Thu hoạch rễ Vetiver già'],
                  ['☀️', 'Bước 2', 'Phơi nắng tự nhiên'],
                  ['⚙️', 'Bước 3', 'Xay mịn thành bột'],
                  ['🌿', 'Bước 4', 'Se cùng keo bời lời'],
                  ['✨', 'Bước 5', 'Phơi khô hoàn thiện']
                ].map(([icon, step, desc]) => (
                  <div class="process-step-box">
                    <div class="process-step-icon">{icon}</div>
                    <h4 class="font-bold mb-1">{step}</h4>
                    <p class="text-sm text-gray-100">{desc}</p>
                  </div>
                ))}
              </div>
              <p class="text-center mt-8 font-bold text-lg">👉 Kết quả: Hương nhang thơm mộc – sạch – tốt cho sức khỏe – tốt cho tâm linh</p>
            </div>
          </div>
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
              <div class="bg-red-50 border-2 border-red-200 p-4 rounded-lg">
                <p class="font-bold text-red-700 text-center"><i class="fas fa-ban mr-2"></i>KHÔNG hóa chất – KHÔNG phẩm màu – KHÔNG hương liệu tổng hợp</p>
              </div>
            </div>
            <div>
              <h3 class="text-xl font-bold mb-4" style="color:#5a4a3a;">Thông Số Kỹ Thuật</h3>
              <ul class="space-y-2 text-gray-700 mb-6">
                <li><i class="fas fa-weight-hanging mr-2 text-green-600"></i>Khối lượng: {p.unit || '500g / hộp'}</li>
                <li><i class="fas fa-ruler mr-2 text-green-600"></i>Dài nhang: 25cm</li>
                <li><i class="fas fa-clock mr-2 text-green-600"></i>Thời gian cháy: 40–55 phút/nén</li>
                <li><i class="fas fa-wind mr-2 text-green-600"></i>Đặc tính: Thơm dịu – ít khói – cháy đều</li>
              </ul>
            </div>
          </div>

          {/* Xuất Xứ Rõ Ràng - highlighted box */}
          <div class="mt-8 bg-yellow-50 border-2 border-yellow-400 p-6 rounded-xl">
            <h4 class="font-bold text-lg mb-3 flex items-center" style="color:#5a4a3a;">
              <i class="fas fa-map-marker-alt text-yellow-600 mr-2"></i>Xuất Xứ Rõ Ràng
            </h4>
            <p class="text-gray-700 mb-1"><strong>Sản xuất tại:</strong> Thôn Trúc Ly, Xã Quảng Ninh, Quảng Trị</p>
            <p class="text-gray-700"><strong>Phân phối bởi:</strong> Công ty TNHH Nông sản & Du lịch HLA</p>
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

      {/* Nghi lễ thanh tẩy - 6 bước */}
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-4">
            <span class="badge-green text-sm">NGHI LỄ TRUYỀN THỐNG</span>
          </div>
          <h2 class="text-3xl font-bold heading-font text-center mb-2" style="color:#5a4a3a;">
            ✨ 6 Bước Thanh Tẩy Năng Lượng Nhà Cửa Với Nhang Vetiver
          </h2>
          <p class="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Một nghi lễ đơn giản, giúp xua uế khí, đón năng lượng tốt và mang lại sự an lành cho không gian sống của bạn
          </p>

          {/* Giai đoạn 1: Chuẩn Bị */}
          <div class="mb-10">
            <div class="ritual-stage-title">
              <span class="ritual-stage-number">1</span>
              <h3>Giai Đoạn 1: Chuẩn Bị</h3>
            </div>
            <div class="grid md:grid-cols-3 gap-6">
              {[
                ['1', 'fa-broom', 'Dọn Dẹp & Mở Cửa', 'Dọn dẹp sạch sẽ không gian, mở cửa chính và cửa sổ để khí cũ thoát ra, đón luồng khí mới lưu thông trong nhà.'],
                ['2', 'fa-om', 'Chuẩn Bị Tâm Thế An Tĩnh', 'Giữ tâm trí nhẹ nhàng, thanh tịnh trước khi thực hiện. Có thể hít thở sâu vài nhịp để ổn định cảm xúc.'],
                ['3', 'fa-hands-praying', 'Thắp Hương & Xin Phép (Rất Quan Trọng)', 'Thắp 1 nén Nhang Vetiver, thành tâm khấn xin phép thần linh, gia tiên trước khi bắt đầu nghi lễ thanh tẩy.']
              ].map(([num, icon, title, desc]) => (
                <div class="ritual-step-card">
                  <div class="ritual-step-icon"><i class={`fas ${icon}`}></i></div>
                  <div class="ritual-step-num">Bước {num}</div>
                  <h4 class="font-bold mb-2" style="color:#5a4a3a;">{title}</h4>
                  <p class="text-gray-600 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Giai đoạn 2: Thực Hiện Thanh Tẩy */}
          <div class="mb-10">
            <div class="ritual-stage-title">
              <span class="ritual-stage-number">2</span>
              <h3>Giai Đoạn 2: Thực Hiện Thanh Tẩy</h3>
            </div>
            <div class="grid md:grid-cols-3 gap-6">
              {[
                ['4', 'fa-rotate-right', 'Xông Theo Chiều Kim Đồng Hồ', 'Cầm nhang di chuyển theo chiều kim đồng hồ quanh phòng, chú ý các góc khuất, gầm bàn, sau cửa – nơi năng lượng dễ tích tụ.'],
                ['5', 'fa-wind', 'Đưa Khí Xấu Ra Ngoài', 'Hướng khói nhang ra phía cửa chính hoặc cửa sổ để đẩy uế khí, mùi ẩm mốc ra khỏi không gian sống.'],
                ['6', 'fa-hand-holding-heart', 'Mời Năng Lượng Tốt Vào Nhà', 'Sau khi xông xong, mở rộng cửa trong vài phút để mời năng lượng trong lành, tích cực vào nhà.']
              ].map(([num, icon, title, desc]) => (
                <div class="ritual-step-card">
                  <div class="ritual-step-icon"><i class={`fas ${icon}`}></i></div>
                  <div class="ritual-step-num">Bước {num}</div>
                  <h4 class="font-bold mb-2" style="color:#5a4a3a;">{title}</h4>
                  <p class="text-gray-600 text-sm">{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Giai đoạn 3: Hoàn Tất & Lưu Ý */}
          <div>
            <div class="ritual-stage-title">
              <span class="ritual-stage-number">3</span>
              <h3>Giai Đoạn 3: Hoàn Tất & Lưu Ý</h3>
            </div>
            <div class="grid md:grid-cols-3 gap-6 mb-8">
              <div class="ritual-step-card">
                <div class="ritual-step-icon"><i class="fas fa-check-double"></i></div>
                <h4 class="font-bold mb-2" style="color:#5a4a3a;">Hoàn Tất Nghi Lễ</h4>
                <p class="text-gray-600 text-sm">Đặt nhang vào lư/đế an toàn cho cháy hết tự nhiên. Cảm nhận không gian nhẹ nhàng, thư thái hơn sau khi thanh tẩy.</p>
              </div>
              <div class="ritual-step-card">
                <div class="ritual-step-icon"><i class="fas fa-leaf"></i></div>
                <h4 class="font-bold mb-2" style="color:#5a4a3a;">Vì Sao Nên Dùng Nhang Vetiver?</h4>
                <p class="text-gray-600 text-sm">Vetiver là rễ cây bám sâu, giữ đất không trôi – theo quan niệm phong thủy, hương Vetiver giúp giữ vững năng lượng, ổn định tâm trí.</p>
              </div>
              <div class="ritual-step-card">
                <div class="ritual-step-icon"><i class="fas fa-calendar-check"></i></div>
                <h4 class="font-bold mb-2" style="color:#5a4a3a;">Khi Nào Nên Thanh Tẩy?</h4>
                <p class="text-gray-600 text-sm">Khi dọn về nhà mới, bắt đầu dự án/công việc mới, sau xung đột trong gia đình, hoặc cảm thấy mất phương hướng, cần ổn định lại năng lượng.</p>
              </div>
            </div>
          </div>

          <div class="text-center">
            <blockquote class="quote-large inline-block text-left max-w-2xl mx-auto">
              Như rễ Vetiver giữ đất không trôi, hương Vetiver giữ tâm không lung lay.
            </blockquote>
          </div>
        </div>
      </section>

      {/* Vetiver & Phong thủy */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 class="text-3xl font-bold heading-font mb-4" style="color:#5a4a3a;">🧭 Vetiver & Năng Lượng Đất: Tìm Về Sự Ổn Định</h2>
              <p class="text-gray-700 mb-4">
                Trong phong thủy, rễ Vetiver cắm sâu và lan rộng trong đất, tượng trưng cho Hành Thổ – sự ổn định, vững chắc và cân bằng âm dương.
              </p>
              <p class="text-gray-700 mb-6">
                Khi bắt đầu một dự án mới, dọn về nhà mới, hoặc cảm thấy mất phương hướng trong cuộc sống, nhiều gia đình chọn thắp Nhang Vetiver để giúp tâm trí lắng lại và không gian sống thêm vững vàng.
              </p>
              <ul class="space-y-2 text-gray-700">
                <li><i class="fas fa-circle-check text-green-600 mr-2"></i>Bắt đầu dự án mới</li>
                <li><i class="fas fa-circle-check text-green-600 mr-2"></i>Dọn về nhà mới</li>
                <li><i class="fas fa-circle-check text-green-600 mr-2"></i>Cảm thấy mất phương hướng, cần ổn định lại năng lượng</li>
              </ul>
            </div>
            <div>
              <img src="/static/images/Vetiver-nang-luong.jpg" alt="Vetiver và năng lượng đất - Tìm về sự ổn định" class="rounded-2xl shadow-xl w-full object-cover" />
            </div>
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
          <h2 class="text-3xl font-bold heading-font mb-6">COMBO NHANG VETIVER {p.unit || '500G'}</h2>
          <PriceBlock priceOriginal={p.price_original} priceSale={p.price_sale} />
          <p class="text-gray-300 mt-4 mb-8">
            🎁 Túi mẫu mini để dùng thử (Trị giá 50.000đ) &nbsp;|&nbsp; Giao nhanh toàn quốc &nbsp;|&nbsp; Hoàn tiền 100% nếu không hài lòng
          </p>
          <div class="flex justify-center gap-4 flex-wrap">
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            <a href={SITE_PHONE_LINK} class="border-2 border-white text-white px-6 py-4 rounded-xl font-bold hover:bg-white hover:text-green-700 transition">
              <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
            </a>
          </div>
        </div>
      </section>

      {/* Cam kết */}
      <section class="section-padding text-white" style="background-color:#3d2f24;">
        <div class="container mx-auto px-4 max-w-5xl">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold heading-font mb-2">🛡️ Cam Kết Từ HLA FreshFarm</h2>
            <p class="text-gray-300">Bạn hoàn toàn không có rủi ro khi đặt mua</p>
          </div>
          <div class="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              ['fa-leaf', '100% Tự Nhiên', 'Nguyên liệu từ thiên nhiên', 'text-green-400'],
              ['fa-ban', 'Không Hương Liệu', 'Không tẩm hương nhân tạo', 'text-green-400'],
              ['fa-flask', 'Không Phụ Gia', 'Không chất công nghiệp', 'text-green-400'],
              ['fa-industry', 'Sản Xuất Chuẩn', 'Quy trình sạch, đạt chuẩn', 'text-green-400'],
              ['fa-money-bill-wave', 'Hoàn Tiền 100%', 'Nếu không đúng mô tả', 'text-yellow-400']
            ].map(([icon, title, desc, color]) => (
              <div class="commitment-card text-center p-6 rounded-xl">
                <div class={`text-4xl mb-3 ${color}`}><i class={`fas ${icon}`}></i></div>
                <h4 class="font-bold mb-1">{title}</h4>
                <p class="text-gray-300 text-sm">{desc}</p>
              </div>
            ))}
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

          <div class="grid md:grid-cols-2 gap-6 items-center mb-10">
            <img src="/static/images/cach-dung-Vetiver.jpg" alt="Cách sử dụng Nhang Vetiver cùng lư xông" class="rounded-2xl shadow-lg w-full object-cover" />
            <div class="bg-gray-50 rounded-2xl p-6">
              <h4 class="font-bold mb-3" style="color:#5a4a3a;"><i class="fas fa-info-circle text-green-600 mr-2"></i>Gợi ý dùng đúng cách</h4>
              <ul class="space-y-2 text-gray-700 text-sm">
                <li><i class="fas fa-check text-green-600 mr-2"></i>Đặt nhang trong lư/đế chịu nhiệt, tránh gió lùa mạnh</li>
                <li><i class="fas fa-check text-green-600 mr-2"></i>Không để nhang gần vật dễ cháy, luôn có người trông khi đốt</li>
                <li><i class="fas fa-check text-green-600 mr-2"></i>Mở hé cửa sổ để không khí lưu thông trong khi xông</li>
                <li><i class="fas fa-check text-green-600 mr-2"></i>Bảo quản nơi khô ráo, tránh ẩm để giữ hương thơm lâu</li>
              </ul>
            </div>
          </div>

          <p class="text-center text-gray-600 italic">
            Dùng mỗi ngày để giữ không gian an lành & thanh khiết. Đặc biệt hiệu quả vào buổi sáng sớm hoặc trước khi đi ngủ.
          </p>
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
              ['Nhang Vetiver có gây đau đầu không?', 'Không. Hương hoàn toàn tự nhiên từ rễ Vetiver, không chứa hóa chất hay hương liệu tổng hợp nên hoàn toàn không gây đau đầu. Nhiều khách hàng nhạy cảm với nhang thường vẫn dùng được sản phẩm của chúng tôi.'],
              ['Có phù hợp dùng trong phòng máy lạnh không?', 'Có. Vì nhang Vetiver tạo rất ít khói, nên hoàn toàn phù hợp để dùng trong phòng có máy lạnh, phòng kín. Hương thơm sẽ lan tỏa đều khắp không gian mà không gây ngột ngạt.'],
              ['Trẻ nhỏ có thể sử dụng được không?', 'Hoàn toàn an toàn. Sản phẩm 100% tự nhiên, không chứa chất độc hại, phù hợp với cả trẻ em và người lớn tuổi. Nhiều gia đình có trẻ nhỏ và người bị hen đã sử dụng rất tốt.'],
              ['Một nén nhang cháy trong bao lâu?', '40-55 phút. Thời gian cháy phụ thuộc vào điều kiện gió và môi trường. Nhang cháy đều, không bị gãy giữa chừng.'],
              [`Gói ${p.unit || '500g'} có bao nhiêu nén?`, `Một gói ${p.unit || '500g'} chứa khoảng 80-100 nén nhang (tùy độ dày của nén). Đủ dùng cho gia đình trong 1-2 tháng với việc thắp hàng ngày.`],
              ['Có giao hàng toàn quốc không?', 'Có. Chúng tôi giao hàng toàn quốc qua các đơn vị vận chuyển uy tín. Thời gian giao hàng thường là 1-3 ngày tùy khu vực. Sản phẩm được đóng gói cẩn thận, đảm bảo không vỡ hỏng.']
            ].map(([q, a]) => (
              <details class="faq-item">
                <summary class="faq-summary">
                  <span class="font-bold text-gray-800">❓ {q}</span>
                  <i class="fas fa-chevron-down faq-chevron"></i>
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
