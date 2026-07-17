import type { FC } from 'hono/jsx'
import { Layout, SITE_PHONE_LINK, SITE_PHONE } from '../components/Layout'
import type { NavProduct } from '../components/Layout'

export const Video: FC<{ navProducts?: NavProduct[] }> = ({ navProducts = [] }) => {
  return (
    <Layout
      title="Video Giới Thiệu | HLA FreshFarm - Nhang Vetiver Nguyên Chất"
      description="Khám phá quy trình sản xuất nhang Vetiver nguyên chất tại HLA FreshFarm Quảng Bình. Video giới thiệu sản phẩm, hướng dẫn sử dụng và đánh giá khách hàng."
      activePath="/video"
      navProducts={navProducts}
    >
      {/* Hero */}
      <section class="gradient-bg text-white py-20">
        <div class="container mx-auto px-4 text-center max-w-3xl">
          <div class="badge-green mb-6"><i class="fas fa-video mr-2"></i>Video Giới Thiệu</div>
          <h1 class="text-4xl md:text-5xl font-black heading-font mb-6">Hành Trình Từ Đất Đến Sản Phẩm</h1>
          <p class="text-xl text-gray-200">Quy trình sản xuất, hướng dẫn sử dụng và câu chuyện thương hiệu HLA FreshFarm</p>
        </div>
      </section>

      {/* Main video */}
      <section class="section-padding bg-gray-900">
        <div class="container mx-auto px-4 max-w-4xl">
          <div class="video-container">
            <iframe
              src="https://www.youtube.com/embed/fePUCnyli5Q"
              title="Hành trình HLA FreshFarm"
              frameborder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          </div>
          <div class="text-center mt-8">
            <h2 class="text-2xl font-bold heading-font text-white mb-2">Khám Phá Vetiver Quảng Bình</h2>
            <p class="text-gray-400">Câu chuyện từ đất cát cằn cỗi đến những giá trị bền vững cho quê hương</p>
          </div>
        </div>
      </section>

      {/* Image gallery */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-6xl">
          <div class="text-center mb-12">
            <h2 class="text-3xl font-bold heading-font mb-4" style="color:#5a4a3a;">Hình Ảnh Sản Xuất</h2>
            <p class="text-gray-600">Quy trình làm sản phẩm thủ công tại HLA FreshFarm</p>
          </div>
          <div class="grid md:grid-cols-3 gap-6">
            <img src="/static/images/hla2.webp" alt="Sản xuất tại HLA FreshFarm" class="gallery-image w-full h-64 object-cover" />
            <img src="/static/images/Re-vetiver.webp" alt="Rễ Vetiver nguyên liệu" class="gallery-image w-full h-64 object-cover" />
            <img src="/static/images/cach-dung-Vetiver.jpg" alt="Cách dùng Vetiver" class="gallery-image w-full h-64 object-cover" />
            <img src="/static/images/hong-treo-gio-da-lat.webp" alt="Hồng treo gió Đà Lạt" class="gallery-image w-full h-64 object-cover" />
            <img src="/static/images/thien-dinh-voi-tram-huong.webp" alt="Thiền định với trầm hương" class="gallery-image w-full h-64 object-cover" />
            <img src="/static/images/khoai-deo-quang-binh.webp" alt="Khoai deo Quảng Bình" class="gallery-image w-full h-64 object-cover" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section class="gradient-green py-16 text-white">
        <div class="container mx-auto px-4 text-center">
          <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4">Trải Nghiệm Sản Phẩm Ngay Hôm Nay</h2>
          <p class="text-lg mb-8 opacity-90">Đặt hàng để cảm nhận sự khác biệt từ sản phẩm 100% tự nhiên</p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/products" class="bg-white text-green-700 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition">
              <i class="fas fa-shopping-bag mr-2"></i>Xem Sản Phẩm
            </a>
            <a href={SITE_PHONE_LINK} class="border-2 border-white text-white px-8 py-4 rounded-full font-bold hover:bg-white hover:text-green-700 transition">
              <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
            </a>
          </div>
        </div>
      </section>
    </Layout>
  )
}
