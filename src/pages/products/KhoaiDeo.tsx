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

export const KhoaiDeoPage: FC<PageProps> = ({ product: p, navProducts = [], paymentMethods = [] }) => {
  return (
    <Layout
      title="Khoai Deo Quảng Bình - Đặc Sản Quê Hương | HLA FreshFarm"
      description="Khoai Deo 100% khoai lang tự nhiên, làm thủ công, không đường, không chất bảo quản. Đặc sản của đất cát biển Quảng Bình."
      activePath="/products/khoai-deo-quang-binh"
      ogImage={p.image}
      navProducts={navProducts}
    >
      <section class={`relative gradient-bg text-white py-16 ${p.theme}`}>
        <div class="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div class="badge-green mb-4">Đặc Sản Quảng Bình</div>
            <h1 class="text-4xl font-black heading-font mb-6">Khoai Deo Quảng Bình</h1>
            <p class="text-gray-200 mb-6">
              Đặc sản quê – Nắng gió – Ký ức của đất cát. 100% khoai lang tự nhiên – Làm thủ công – Không đường – Không hóa chất
            </p>
            <div class="grid grid-cols-3 gap-4 mb-8 text-center text-sm">
              <div>500g / túi</div>
              <div>Phơi khô 5-7 ngày</div>
              <div>Làm thủ công</div>
            </div>
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
          </div>
          <img src={p.image} alt={p.name} class="rounded-2xl shadow-2xl w-full object-cover" />
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-3xl text-center text-gray-700 space-y-4">
          <h2 class="text-2xl font-bold heading-font" style="color:#5a4a3a;">Món Ăn Dân Dã Của Người Miền Biển</h2>
          <p>Khoai deo là món ăn truyền thống của người Quảng Bình, được làm từ khoai lang đỏ mọc trên đất cát ven biển, hấp chín, giã nhuyễn, ủ men, rồi phơi khô dưới nắng gió 5-7 ngày.</p>
          <p>Không phải để "làm đẹp" mà để lưu giữ mùa màng, để khi xa quê vẫn nhớ về.</p>
          <div class="grid md:grid-cols-3 gap-6 mt-8 text-left">
            <div class="bg-gray-50 p-4 rounded-xl"><h3 class="font-bold mb-1">100% Tự Nhiên</h3><p class="text-sm text-gray-600">Không đường, không hóa chất, không màu nhân tạo</p></div>
            <div class="bg-gray-50 p-4 rounded-xl"><h3 class="font-bold mb-1">Phơi Khô Thủ Công</h3><p class="text-sm text-gray-600">Nắng gió Quảng Bình tạo nên vị ngọt đặc trưng</p></div>
            <div class="bg-gray-50 p-4 rounded-xl"><h3 class="font-bold mb-1">Mùi Vị Quê Hương</h3><p class="text-sm text-gray-600">Ký ức của đất cát, biển, và con người miền Trung</p></div>
          </div>
        </div>
      </section>

      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-2" style="color:#5a4a3a;">6 Bước Làm Khoai Deo Truyền Thống</h2>
          <p class="text-center text-gray-600 mb-10">Thủ công – Tỉ mỉ – Chậm rãi – Đúng nghề</p>
          <div class="space-y-4">
            {[
              ['1', 'Chọn Khoai Lang', 'Chỉ chọn khoai lang đỏ trồng trên đất cát ven biển, to đều, ngọt tự nhiên, không sâu bệnh.'],
              ['2', 'Rửa & Hấp Chín', 'Rửa sạch đất cát, hấp khoai chín mềm trong 40-50 phút, để nguội tự nhiên.'],
              ['3', 'Bóc Vỏ & Giã Nhuyễn', 'Bóc vỏ, giã nhuyễn bằng tay hoặc máy, cho đến khi khoai mịn, dính như bột.'],
              ['4', 'Ủ Men Tự Nhiên', 'Ủ kín 24-48 giờ để khoai lên men tự nhiên, tạo vị chua nhẹ đặc trưng.'],
              ['5', 'Cán Mỏng & Phơi Nắng', 'Cán mỏng đều, phơi nắng gió 5-7 ngày, cho đến khi khô mềm, dẻo, không còn nước.'],
              ['6', 'Đóng Gói & Bảo Quản', 'Đóng gói túi kraft, bảo quản nơi khô ráo, giữ được 6 tháng không cần tủ lạnh.']
            ].map(([num, title, desc]) => (
              <div class="flex gap-4 bg-white p-4 rounded-xl items-start">
                <div class="w-8 h-8 rounded-full gradient-khoai text-white flex items-center justify-center font-bold flex-shrink-0">{num}</div>
                <div><h3 class="font-bold">{title}</h3><p class="text-gray-600 text-sm">{desc}</p></div>
              </div>
            ))}
          </div>
          <p class="quote-large max-w-lg mx-auto text-center mt-10">Mỗi túi khoai deo, là cả một tuần trời nắng gió.</p>
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-8" style="color:#5a4a3a;">Vị Ngọt Dịu Của Đất Cát & Nắng Gió</h2>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-3">Mùi Vị</h3>
              <ul class="space-y-1 text-gray-700 text-sm">
                <li>• Ngọt dịu tự nhiên, không cần đường</li>
                <li>• Chua nhẹ từ quá trình lên men</li>
                <li>• Thơm mùi nắng, mùi gió, mùi quê</li>
              </ul>
            </div>
            <div class="bg-gray-50 p-6 rounded-xl">
              <h3 class="font-bold mb-3">Cảm Nhận</h3>
              <ul class="space-y-1 text-gray-700 text-sm">
                <li>• Dẻo mềm, không khô, không cứng</li>
                <li>• Dai nhẹ, nhai kỹ mới thấy ngọt</li>
                <li>• Càng nhai càng nhớ, càng ăn càng thương</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-8" style="color:#5a4a3a;">Bảng Giá</h2>
          <div class="grid md:grid-cols-3 gap-6">
            <div class="bg-white p-6 rounded-xl text-center"><h3 class="font-bold mb-2">1 Túi (500g)</h3><p class="text-2xl font-black text-amber-600">80.000đ</p></div>
            <div class="bg-white p-6 rounded-xl text-center border-2 border-amber-400"><h3 class="font-bold mb-2">3 Túi (1.5kg)</h3><p class="text-2xl font-black text-amber-600">200.000đ</p><p class="text-xs text-green-600">Tiết kiệm 40.000đ</p></div>
            <div class="bg-white p-6 rounded-xl text-center"><h3 class="font-bold mb-2">5 Túi (2.5kg)</h3><p class="text-2xl font-black text-amber-600">300.000đ</p><p class="text-xs text-green-600">Tiết kiệm 100.000đ</p></div>
          </div>
          <p class="text-center text-gray-600 mt-6">Đơn hàng từ 10 túi: <strong>GIÁ SỈ</strong> - Liên hệ 0972 726 829</p>
        </div>
      </section>

      <section id="order-form" class="section-padding gradient-bg text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <h2 class="text-3xl font-bold heading-font mb-6">Đặt Hàng Ngay Hôm Nay</h2>
          <p class="text-gray-300 mb-6">Để nhận được khoai deo Quảng Bình nguyên chất - Giao tận nhà, thanh toán khi nhận hàng</p>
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
