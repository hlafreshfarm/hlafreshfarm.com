import type { FC } from 'hono/jsx'
import { Layout } from '../../components/Layout'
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
      title="Nụ Thảo Mộc Tự Nhiên - Thanh Lọc Không Khí | HLA FreshFarm"
      description="Nụ thảo mộc 95% bột thảo mộc tự nhiên từ ngải cứu, vỏ bưởi, tía tô, sả, Vetiver. Hương thanh sạch, khử mùi, xua côn trùng."
      activePath="/products/nu-thao-moc"
      ogImage={p.image}
      navProducts={navProducts}
    >
      <section class={`relative gradient-bg text-white py-16 ${p.theme}`}>
        <div class="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div class="badge-green mb-4">Thảo mộc tự nhiên</div>
            <h1 class="text-4xl font-black heading-font mb-6">Nụ Thảo Mộc HLA FreshFarm</h1>
            <p class="text-gray-200 mb-6">Hương thơm thanh – tự nhiên – ấm dịu. Thanh lọc không khí – thư giãn – khử mùi hiệu quả</p>
            <div class="grid grid-cols-3 gap-4 mb-8 text-center text-sm">
              <div>20 nụ / hộp</div>
              <div>20-30 phút/nụ</div>
              <div>Thiền – Yoga – Spa</div>
            </div>
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
          </div>
          <img src={p.image} alt={p.name} class="rounded-2xl shadow-2xl w-full object-cover" />
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-3xl text-center text-gray-700 space-y-4">
          <p>
            Từ những loại thảo mộc quen thuộc trong đời sống người Việt, chúng tôi phối trộn, nén lại và thổi vào đó một nhịp sống chậm.
          </p>
          <p>Không gian được làm sạch. Hơi thở trở nên nhẹ. Và tâm trí dần yên.</p>
          <p>
            Nụ thảo mộc là dạng xông hương tự nhiên, được nén từ nhiều loại lá, vỏ, rễ cây quen thuộc, để khi đốt lên, mùi hương
            lan tỏa nhẹ nhàng – không nồng – không gắt – không hóa chất.
          </p>
          <p class="quote-large text-left mx-auto max-w-lg">Không phải để "làm thơm nhanh" mà để làm sạch và cân bằng.</p>
        </div>
      </section>

      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-8" style="color:#5a4a3a;">🌿 Thành Phần Từ Thiên Nhiên</h2>
          <p class="text-center text-gray-600 mb-6">Nụ thảo mộc HLA FreshFarm gồm:</p>
          <div class="flex flex-wrap justify-center gap-3 mb-8">
            {['Lá ngải cứu', 'Vỏ bưởi', 'Lá tía tô', 'Bột Vetiver', 'Sả', 'Lá trầm'].map((tag) => (
              <span class="feature-tag">{tag}</span>
            ))}
          </div>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-white p-6 rounded-xl text-center">
              <div class="text-3xl font-black text-green-600 mb-2">95%</div>
              <h3 class="font-bold mb-1">Bột thảo mộc tự nhiên</h3>
              <p class="text-gray-600 text-sm">Từ lá, vỏ, rễ cây quen thuộc trong đời sống người Việt</p>
            </div>
            <div class="bg-white p-6 rounded-xl text-center">
              <div class="text-3xl font-black text-green-600 mb-2">5%</div>
              <h3 class="font-bold mb-1">Keo bời lời</h3>
              <p class="text-gray-600 text-sm">Chất kết dính tự nhiên, an toàn với sức khỏe</p>
            </div>
          </div>
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-10" style="color:#5a4a3a;">🌿 Hương Thơm & Cảm Nhận</h2>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-3">Hương nụ thảo mộc:</h3>
              <ul class="space-y-1 text-gray-700 text-sm">
                <li>• Thanh, sạch, thoáng</li>
                <li>• Có chiều sâu, không "mùi công nghiệp"</li>
                <li>• Ấm nhẹ, dễ chịu với mọi độ tuổi</li>
              </ul>
            </div>
            <div class="bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-3">Phù hợp:</h3>
              <ul class="space-y-1 text-gray-700 text-sm">
                <li>• Người nhạy mùi</li>
                <li>• Gia đình có trẻ nhỏ, người lớn tuổi</li>
                <li>• Không gian kín cần làm sạch khí</li>
              </ul>
            </div>
          </div>
          <p class="quote-large max-w-xl mx-auto text-center mt-8">
            Một nụ thảo mộc cháy lên, không gian như vừa được "thở".
          </p>
        </div>
      </section>

      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-5xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-10" style="color:#5a4a3a;">🌿 Công Dụng Chính</h2>
          <div class="grid md:grid-cols-4 gap-6 text-center">
            <div class="bg-white p-6 rounded-xl"><i class="fas fa-wind text-3xl text-green-600 mb-3"></i><h3 class="font-bold mb-1">Thanh lọc không khí</h3></div>
            <div class="bg-white p-6 rounded-xl"><i class="fas fa-spray-can text-3xl text-green-600 mb-3"></i><h3 class="font-bold mb-1">Khử mùi tự nhiên</h3></div>
            <div class="bg-white p-6 rounded-xl"><i class="fas fa-bed text-3xl text-green-600 mb-3"></i><h3 class="font-bold mb-1">Thư giãn, dễ ngủ</h3></div>
            <div class="bg-white p-6 rounded-xl"><i class="fas fa-heart text-3xl text-green-600 mb-3"></i><h3 class="font-bold mb-1">Bình an, dễ chịu</h3></div>
          </div>
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-8" style="color:#5a4a3a;">🌿 Xua Đuổi Côn Trùng Tự Nhiên</h2>
          <p class="text-center text-gray-600 mb-6">Nhờ các thành phần như ngải cứu, sả, vỏ bưởi, nụ thảo mộc có tác dụng:</p>
          <div class="flex flex-wrap justify-center gap-4 mb-6">
            <span class="feature-tag">Xua đuổi muỗi</span>
            <span class="feature-tag">Hạn chế côn trùng</span>
            <span class="feature-tag">An toàn hơn hóa chất xịt phòng</span>
          </div>
          <p class="quote-large max-w-lg mx-auto text-center">Một cách xông nhà vừa thơm vừa lành.</p>
        </div>
      </section>

      <section id="order-form" class="section-padding gradient-bg text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <h2 class="text-3xl font-bold heading-font mb-6">Đặt Hàng Ngay</h2>
          <p class="text-gray-300 mb-6">Mang hương thảo mộc tự nhiên về không gian sống của bạn</p>
          <PriceBlock priceOriginal={p.price_original} priceSale={p.price_sale} />
          <div class="flex justify-center mt-8">
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
          </div>
        </div>
      </section>

      <ProductToastAndSpinner />
      <QuickOrderFormModal paymentMethods={paymentMethods} />
    </Layout>
  )
}
