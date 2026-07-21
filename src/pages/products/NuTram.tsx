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

export const NuTramPage: FC<PageProps> = ({ product: p, navProducts = [], paymentMethods = [] }) => {
  return (
    <Layout
      title="Nụ Trầm Nguyên Chất - Thư Thái & Thiền Định | HLA FreshFarm"
      description="Nụ trầm 93% bột trầm nguyên chất. Hương ấm dịu, thanh lọc không gian, nuôi dưỡng sự tĩnh tại. Phù hợp thiền, yoga, trà đạo."
      activePath="/products/nu-tram"
      ogImage={p.image}
      navProducts={navProducts}
    >
      <section class={`relative gradient-bg text-white py-16 ${p.theme}`}>
        <div class="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 class="text-4xl font-black heading-font mb-6">Thư Thái – Thiền Định – Vượng Khí</h1>
            <p class="text-gray-200 mb-6">
              Tinh hoa trầm hương được chắt lọc thành từng nụ nhỏ. Chậm rãi cháy. Âm thầm lan tỏa. Đủ để một không gian lắng lại
              – và một tâm trí an yên.
            </p>
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
          </div>
          <img src={p.image} alt={p.name} class="rounded-2xl shadow-2xl w-full object-cover" />
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-3xl text-center text-gray-700 space-y-4">
          <h2 class="text-2xl font-bold heading-font" style="color:#5a4a3a;">Dạng Trầm Hương Nén Thủ Công</h2>
          <p>Nụ trầm là dạng trầm hương được nén thủ công từ bột trầm nguyên chất, để khi đốt lên, hương lan đều – cháy chậm – không gắt.</p>
          <p>Không phô trương. Không nồng nàn.</p>
          <p class="quote-large text-left mx-auto max-w-lg">Chỉ đủ để bạn cảm thấy mình đang ở trong khoảnh khắc này.</p>
        </div>
      </section>

      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-8" style="color:#5a4a3a;">Tinh Hoa Từ Trầm Nguyên Chất</h2>
          <div class="bg-white rounded-xl p-8">
            <ul class="space-y-2 text-gray-700 mb-4">
              <li><i class="fas fa-check text-green-600 mr-2"></i>93% bột trầm nguyên chất</li>
              <li><i class="fas fa-check text-green-600 mr-2"></i>7% keo bời lời tự nhiên (chất kết dính truyền thống)</li>
              <li><i class="fas fa-times text-red-400 mr-2"></i>Không hóa chất tạo mùi</li>
              <li><i class="fas fa-times text-red-400 mr-2"></i>Không hương liệu tổng hợp</li>
            </ul>
            <p class="quote-large">Mỗi nụ trầm giữ được mùi trầm thật – ấm – sâu – và sạch.</p>
          </div>
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-10" style="color:#5a4a3a;">Hương Ấm – Lắng Sâu</h2>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-3">Hương trầm khi đốt:</h3>
              <ul class="space-y-1 text-gray-700 text-sm">
                <li>• Ấm dịu, không cay mũi</li>
                <li>• Lan chậm, không ngột</li>
                <li>• Lắng sâu về cuối</li>
              </ul>
            </div>
            <div class="bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-3">Phù hợp cho:</h3>
              <ul class="space-y-1 text-gray-700 text-sm">
                <li>• Người mới dùng trầm</li>
                <li>• Không gian kín</li>
                <li>• Thực hành thiền – tĩnh tâm – thư giãn</li>
              </ul>
            </div>
          </div>
          <p class="quote-large max-w-lg mx-auto text-center mt-8">
            Một nụ trầm cháy hết cũng là lúc hơi thở trở nên đều hơn.
          </p>
        </div>
      </section>

      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-5xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-10" style="color:#5a4a3a;">Nuôi Dưỡng Tâm Trí An Yên</h2>
          <div class="grid md:grid-cols-3 gap-6 text-center">
            <div class="bg-white p-6 rounded-xl"><i class="fas fa-couch text-3xl text-green-600 mb-3"></i><h3 class="font-bold mb-1">Thư Giãn</h3><p class="text-sm text-gray-600">Giảm stress, hỗ trợ giấc ngủ sâu</p></div>
            <div class="bg-white p-6 rounded-xl"><i class="fas fa-brain text-3xl text-green-600 mb-3"></i><h3 class="font-bold mb-1">Tĩnh Tâm</h3><p class="text-sm text-gray-600">Giúp tâm trí tĩnh lặng, tập trung</p></div>
            <div class="bg-white p-6 rounded-xl"><i class="fas fa-wind text-3xl text-green-600 mb-3"></i><h3 class="font-bold mb-1">Thanh Lọc</h3><p class="text-sm text-gray-600">Tạo không gian sống trong lành</p></div>
          </div>
        </div>
      </section>

      <section id="order-form" class="section-padding gradient-bg text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <h2 class="text-3xl font-bold heading-font mb-6">Khi Bạn Cần Một Không Gian An Yên</h2>
          <p class="text-gray-300 mb-6">Đặt hàng ngay hôm nay để trải nghiệm sự tĩnh tại từ nụ trầm nguyên chất</p>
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
