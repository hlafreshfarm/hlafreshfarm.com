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
      title="Nụ Vetiver Nguyên Chất - Hương Đất Sâu Lắng | HLA FreshFarm"
      description="Nụ Vetiver 95% bột rễ Vetiver Quảng Bình nguyên chất. Hương đất sâu lắng, bình an, ổn định. Phù hợp thiền định, yoga, thư giãn."
      activePath="/products/nu-vetiver"
      ogImage={p.image}
      navProducts={navProducts}
    >
      <section class={`relative gradient-bg text-white py-16 ${p.theme}`}>
        <div class="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 class="text-4xl font-black heading-font mb-6">Nụ Vetiver Nguyên Chất</h1>
            <p class="text-gray-200 mb-6">
              Từ rễ Vetiver Quảng Bình, chúng tôi nén lại một mùi hương đất – sâu – lắng. Không gì phức tạp. Chỉ là sự trở về.
            </p>
            <div class="grid grid-cols-3 gap-4 mb-8 text-center">
              <div><div class="text-2xl mb-1">🌱</div><p class="text-sm">95% rễ Vetiver nguyên chất</p></div>
              <div><div class="text-2xl mb-1">⏳</div><p class="text-sm">20-30 phút/nụ</p></div>
              <div><div class="text-2xl mb-1">🧘</div><p class="text-sm">Thiền – Yoga – Thư giãn</p></div>
            </div>
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
          </div>
          <img src={p.image} alt={p.name} class="rounded-2xl shadow-2xl w-full object-cover" />
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <p class="text-gray-700 mb-4">
            Từ những rễ cây bám sâu vào đất, chúng tôi tìm thấy một loại hương không phải để làm thơm, mà để làm yên.
          </p>
          <h2 class="text-2xl font-bold heading-font mb-4" style="color:#5a4a3a;">Nụ Vetiver Là Gì?</h2>
          <p class="text-gray-700 mb-4">
            Nụ Vetiver là dạng xông hương tự nhiên, được nén từ bột rễ cỏ Vetiver – một loại cây có hệ rễ sâu và bền vững.
          </p>
          <p class="text-gray-700 mb-4">
            Khi đốt lên, mùi hương lan tỏa chậm rãi – không mạnh – không gắt – không ngọt lịm. Đây là mùi của đất, của gốc rễ,
            của sự bám vào trung tâm.
          </p>
          <p class="quote-large text-left mx-auto max-w-lg">Không phải để "làm thơm nhanh" mà để ổn định và lắng sâu.</p>
        </div>
      </section>

      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-8" style="color:#5a4a3a;">🌿 Từ Rễ Vetiver Quảng Bình</h2>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-white p-6 rounded-xl">
              <h3 class="font-bold mb-3">Thành phần</h3>
              <p class="mb-2"><i class="fas fa-check text-green-600 mr-2"></i>95% bột rễ Vetiver Quảng Bình <span class="text-gray-500 text-sm">(thu hoạch từ vùng đất cát ven biển)</span></p>
              <p><i class="fas fa-check text-green-600 mr-2"></i>5% keo bời lời <span class="text-gray-500 text-sm">(kết dính tự nhiên)</span></p>
            </div>
            <div class="bg-white p-6 rounded-xl">
              <h3 class="font-bold mb-3">Không có:</h3>
              <ul class="space-y-1 text-gray-600">
                <li><i class="fas fa-times text-red-400 mr-2"></i>Không hương liệu tổng hợp</li>
                <li><i class="fas fa-times text-red-400 mr-2"></i>Không phụ gia hóa học</li>
                <li><i class="fas fa-times text-red-400 mr-2"></i>Không chất tạo màu</li>
              </ul>
            </div>
          </div>
          <p class="quote-large mt-8 max-w-xl mx-auto">
            Rễ Vetiver không chỉ giữ đất, mà còn giữ lại cái gốc cho những ai đang tìm về.
          </p>
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-10" style="color:#5a4a3a;">Hương Vetiver – Sâu, Đất, Lắng</h2>
          <div class="grid md:grid-cols-4 gap-6 text-center mb-10">
            <div class="contact-card bg-gray-50 p-6 rounded-xl"><h3 class="font-bold mb-2">Hương Đất</h3><p class="text-sm text-gray-600">Mùi của rễ cây, của đất ẩm sau mưa, của sự chân thực</p></div>
            <div class="contact-card bg-gray-50 p-6 rounded-xl"><h3 class="font-bold mb-2">Sâu Lắng</h3><p class="text-sm text-gray-600">Không bay bổng, không ngọt ngào – mà chìm, trầm, ổn định</p></div>
            <div class="contact-card bg-gray-50 p-6 rounded-xl"><h3 class="font-bold mb-2">Bình An</h3><p class="text-sm text-gray-600">Cảm giác như được neo giữ, không trôi nổi</p></div>
            <div class="contact-card bg-gray-50 p-6 rounded-xl"><h3 class="font-bold mb-2">Phù hợp</h3><p class="text-sm text-gray-600">Thiền, yoga, phòng ngủ, phòng làm việc</p></div>
          </div>
          <p class="quote-large max-w-xl mx-auto text-center">
            Một nụ Vetiver cháy lên, không gian như được neo lại – không còn trôi nổi.
          </p>
        </div>
      </section>

      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-8" style="color:#5a4a3a;">⏳ Thời Gian Cháy & Cách Dùng</h2>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-white p-6 rounded-xl">
              <h3 class="font-bold mb-3">20-30 phút / nụ</h3>
              <p class="text-gray-600 mb-4">Cháy chậm, đều, không vội vã</p>
              <ul class="space-y-2 text-gray-700 text-sm">
                <li>• Đặt nụ lên đế chịu nhiệt (đế gốm, đế đá)</li>
                <li>• Châm lửa đầu nụ, để cháy 5-10 giây</li>
                <li>• Thổi nhẹ để tắt ngọn lửa, để hương lan tỏa</li>
                <li>• Không cần quạt, không thổi mạnh</li>
              </ul>
            </div>
            <div class="bg-white p-6 rounded-xl">
              <h3 class="font-bold mb-3">Gợi ý theo không gian</h3>
              <ul class="space-y-2 text-gray-700 text-sm">
                <li><strong>1 nụ:</strong> Phòng ngủ, phòng làm việc (15-20m²)</li>
                <li><strong>2 nụ:</strong> Phòng khách, phòng thiền (30-40m²)</li>
                <li><strong>3 nụ:</strong> Không gian lớn, spa, studio yoga</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-10" style="color:#5a4a3a;">Nụ Vetiver Dùng Để Làm Gì?</h2>
          <div class="grid md:grid-cols-3 gap-6">
            <div class="contact-card bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-2">Giúp Tập Trung Sâu</h3>
              <ul class="text-sm text-gray-600 space-y-1"><li>Hỗ trợ thiền định, mindfulness</li><li>Tăng khả năng tập trung làm việc</li></ul>
            </div>
            <div class="contact-card bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-2">Xoa Dịu Căng Thẳng</h3>
              <ul class="text-sm text-gray-600 space-y-1"><li>Giảm lo âu, stress</li><li>Cân bằng cảm xúc</li></ul>
            </div>
            <div class="contact-card bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-2">Cải Thiện Giấc Ngủ</h3>
              <ul class="text-sm text-gray-600 space-y-1"><li>Giúp dễ ngủ hơn, ngủ sâu</li><li>Thức dậy tỉnh táo</li></ul>
            </div>
          </div>
        </div>
      </section>

      <section id="order-form" class="section-padding gradient-bg text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <h2 class="text-3xl font-bold heading-font mb-6">Đặt Hàng Nụ Vetiver Ngay</h2>
          <p class="text-gray-300 mb-6">Hãy để không gian của bạn được lắng sâu với hương đất từ rễ Vetiver Quảng Bình</p>
          <PriceBlock priceOriginal={p.price_original} priceSale={p.price_sale} />
          <div class="flex justify-center gap-4 mt-8">
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
            <a href="tel:0983946707" class="border-2 border-white text-white px-6 py-4 rounded-xl font-bold hover:bg-white hover:text-green-700 transition">
              <i class="fas fa-phone-alt mr-2"></i>0983 946 707
            </a>
          </div>
        </div>
      </section>

      <ProductToastAndSpinner />
      <QuickOrderFormModal paymentMethods={paymentMethods} />
    </Layout>
  )
}
