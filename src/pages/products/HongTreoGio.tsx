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

export const HongTreoGioPage: FC<PageProps> = ({ product: p, navProducts = [], paymentMethods = [] }) => {
  return (
    <Layout
      title="Hồng Treo Gió Đà Lạt - Quà Tết Cao Cấp | HLA FreshFarm"
      description="Hồng treo gió 100% từ hồng Đà Lạt chín cây. Treo khô tự nhiên 3 tuần, ngọt dịu, dẻo mềm, không đường, không chất bảo quản."
      activePath="/products/hong-treo-gio"
      ogImage={p.image}
      navProducts={navProducts}
    >
      <section class={`relative gradient-bg text-white py-16 ${p.theme}`}>
        <div class="container mx-auto px-4 max-w-5xl grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h1 class="text-4xl font-black heading-font mb-6">Hồng Treo Gió Đà Lạt</h1>
            <p class="text-gray-200 mb-6">
              Thức quà của vùng cao nguyên Đà Lạt. Từ những vườn hồng chín cây nơi cao nguyên lộng gió, chúng tôi chọn làm ra
              một thức quà không vội – không ép – không can thiệp. Chỉ để thiên nhiên hoàn thành nốt phần việc của mình.
            </p>
            <QuickOrderButton sku={p.sku} name={p.name} price={p.price_sale} image={p.image} />
          </div>
          <img src={p.image} alt={p.name} class="rounded-2xl shadow-2xl w-full object-cover" />
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-3xl text-center text-gray-700 space-y-4">
          <h2 class="text-2xl font-bold heading-font" style="color:#5a4a3a;">Nghệ Thuật Giữ Trọn Vị Ngọt Tự Nhiên</h2>
          <p>Hồng treo gió là cách người Nhật gọi là <em>Hoshigaki</em>, và tại Đà Lạt – đó là một phương pháp giữ trọn vị ngọt tự nhiên của trái hồng bằng nắng, gió và thời gian.</p>
          <p>Không sấy nhiệt. Không đường. Không chất bảo quản.</p>
          <p class="quote-large text-left mx-auto max-w-lg">Chỉ có trái hồng chín và sự kiên nhẫn.</p>
        </div>
      </section>

      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-5xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-10" style="color:#5a4a3a;">100% Hồng Đà Lạt Chín Cây</h2>
          <div class="grid md:grid-cols-3 gap-6 text-center">
            <div class="bg-white p-6 rounded-xl"><div class="text-3xl mb-2">🍊</div><h3 class="font-bold mb-1">Hồng Đà Lạt Chín Cây</h3><p class="text-sm text-gray-600">Thu hoạch đúng độ, không ép chín, từ những vườn hồng cao nguyên</p></div>
            <div class="bg-white p-6 rounded-xl"><div class="text-3xl mb-2">☀️</div><h3 class="font-bold mb-1">Đủ Nắng – Đủ Gió</h3><p class="text-sm text-gray-600">Điều kiện khí hậu Đà Lạt tạo nên vị ngọt sâu và hậu thơm</p></div>
            <div class="bg-white p-6 rounded-xl"><div class="text-3xl mb-2">✨</div><h3 class="font-bold mb-1">Tuyển Chọn Kỹ Lưỡng</h3><p class="text-sm text-gray-600">Từng trái đều, dày thịt, không tỳ vết cho chất lượng hoàn hảo</p></div>
          </div>
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-2" style="color:#5a4a3a;">Chúng Tôi Không Làm Nhanh</h2>
          <p class="text-center text-gray-600 mb-10">Quy trình kéo dài ít nhất 3 tuần</p>
          <div class="grid md:grid-cols-5 gap-4 text-center">
            {[
              ['1', 'Tuyển Chọn', 'Sơ chế thủ công từng trái'],
              ['2', 'Gọt Vỏ', 'Buộc dây – treo từng trái'],
              ['3', 'Phơi Gió', 'Tự nhiên trong không gian thoáng'],
              ['4', 'Massage', 'Theo dõi – massage định kỳ'],
              ['5', 'Hoàn Thành', 'Đạt độ dẻo – ngọt cân bằng']
            ].map(([num, title, desc]) => (
              <div class="bg-gray-50 p-4 rounded-xl">
                <div class="w-10 h-10 rounded-full gradient-orange text-white flex items-center justify-center font-bold mx-auto mb-3">{num}</div>
                <h3 class="font-bold text-sm mb-1">{title}</h3>
                <p class="text-xs text-gray-600">{desc}</p>
              </div>
            ))}
          </div>
          <p class="quote-large max-w-xl mx-auto text-center mt-10">
            Mỗi trái hồng là một quá trình. Không trái nào giống trái nào.
          </p>
        </div>
      </section>

      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-8" style="color:#5a4a3a;">Trải Nghiệm Vị Ngọt Tự Nhiên</h2>
          <div class="grid md:grid-cols-2 gap-8">
            <div class="bg-white p-6 rounded-xl">
              <h3 class="font-bold mb-3">Hồng treo gió HLA FreshFarm có:</h3>
              <ul class="space-y-1 text-gray-700 text-sm">
                <li>• Vị ngọt dịu, không gắt</li>
                <li>• Thịt dẻo mềm, không khô cứng</li>
                <li>• Hương thơm nhẹ của trái chín tự nhiên</li>
              </ul>
            </div>
            <div class="bg-white p-6 rounded-xl">
              <h3 class="font-bold mb-3">Phù hợp:</h3>
              <ul class="space-y-1 text-gray-700 text-sm">
                <li>• Ăn trực tiếp</li>
                <li>• Làm món tráng miệng</li>
                <li>• Kết hợp trà nóng, trà thảo mộc</li>
              </ul>
            </div>
          </div>
          <p class="quote-large max-w-lg mx-auto text-center mt-8">"Một lát hồng – đủ để làm chậm lại một buổi chiều."</p>
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-5xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-10" style="color:#5a4a3a;">Giá Trị Dinh Dưỡng Tự Nhiên</h2>
          <div class="grid md:grid-cols-3 gap-6 text-center">
            <div class="bg-gray-50 p-6 rounded-xl"><div class="text-3xl mb-2">🌾</div><h3 class="font-bold mb-1">Chất Xơ Tự Nhiên</h3><p class="text-sm text-gray-600">Hỗ trợ tiêu hóa và sức khỏe đường ruột</p></div>
            <div class="bg-gray-50 p-6 rounded-xl"><div class="text-3xl mb-2">🍊</div><h3 class="font-bold mb-1">Vitamin A, C</h3><p class="text-sm text-gray-600">Tăng cường miễn dịch và sức khỏe làn da</p></div>
            <div class="bg-gray-50 p-6 rounded-xl"><div class="text-3xl mb-2">⚡</div><h3 class="font-bold mb-1">Khoáng Chất</h3><p class="text-sm text-gray-600">Từ trái cây chín tự nhiên, không mất chất</p></div>
          </div>
        </div>
      </section>

      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4 max-w-4xl">
          <h2 class="text-2xl font-bold heading-font text-center mb-8" style="color:#5a4a3a;">Chi Tiết Sản Phẩm</h2>
          <div class="grid md:grid-cols-2 gap-8 bg-white p-8 rounded-xl">
            <ul class="space-y-2 text-gray-700">
              <li><strong>Khối lượng:</strong> 500g / túi</li>
              <li><strong>Hạn sử dụng:</strong> 06 tháng kể từ ngày sản xuất</li>
            </ul>
            <ul class="space-y-2 text-gray-700">
              <li><strong>Sản xuất & đóng gói:</strong> Lô E, KQH Xuân Trường II, Xuân Trường, Đà Lạt</li>
              <li><strong>Giấy phép:</strong> ĐKCL VSATTP: 96/2023/ATTP-ĐK</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="order-form" class="section-padding gradient-bg text-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <h2 class="text-3xl font-bold heading-font mb-6">Thức Quà Của Nắng, Gió Và Thời Gian</h2>
          <p class="text-gray-300 mb-6">Đặt hàng ngay hôm nay để trải nghiệm hương vị hồng treo gió thủ công, tự nhiên 100%</p>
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
