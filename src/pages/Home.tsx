import type { FC } from 'hono/jsx'
import { Layout, SITE_PHONE_LINK, SITE_PHONE } from '../components/Layout'
import type { NavProduct } from '../components/Layout'

const NAV_CARDS = [
  {
    href: '/products',
    icon: 'fa-box-open',
    color: 'gradient-green',
    title: 'Sản Phẩm',
    desc: 'Khám phá 6 sản phẩm nông sản sạch: Nhang Vetiver, Nụ Vetiver, Nụ Thảo Mộc, Nụ Trầm, Hồng Treo Gió, Khoai Deo'
  },
  {
    href: '/about',
    icon: 'fa-users',
    style: 'background: linear-gradient(135deg, #8b6f47 0%, #5a4a3a 100%);',
    title: 'Về Chúng Tôi',
    desc: 'Hành trình từ đất cát quê hương đến những giá trị bền vững. Câu chuyện về Vetiver và trách nhiệm với Quảng Bình'
  },
  {
    href: '/contact',
    icon: 'fa-phone',
    style: 'background: linear-gradient(135deg, #ff7a50 0%, #ff5722 100%);',
    title: 'Liên Hệ',
    desc: 'Kết nối với chúng tôi. Hợp tác nông nghiệp bền vững, sản phẩm Vetiver nguyên chất'
  },
  {
    href: '/video',
    icon: 'fa-video',
    style: 'background: linear-gradient(135deg, #c9a76b 0%, #9d7f4d 100%);',
    title: 'Video Giới Thiệu',
    desc: 'Quy trình sản xuất, hướng dẫn sử dụng và đánh giá từ khách hàng'
  },
  {
    href: '/products/nhang-vetiver',
    icon: 'fa-fire',
    color: 'gradient-green',
    title: 'Nhang Vetiver',
    desc: 'Nhang Vetiver 100% tự nhiên. Ít khói, thơm dịu, không cay mắt'
  },
  {
    href: '/chinh-sach-bao-mat',
    icon: 'fa-shield-alt',
    style: 'background: #4b5563;',
    title: 'Chính Sách',
    desc: 'Chính sách bảo mật thông tin khách hàng và điều khoản sử dụng dịch vụ'
  }
]

export const Home: FC<{ navProducts?: NavProduct[] }> = ({ navProducts = [] }) => {
  return (
    <Layout
      title="HLA FreshFarm | Nông Sản Sạch Quảng Bình – Vetiver Tự Nhiên 100%"
      description="HLA FreshFarm chuyên Vetiver và nông sản sạch từ Quảng Bình. Sản phẩm 100% tự nhiên, thủ công truyền thống, không hóa chất, an toàn cho sức khỏe và không gian sống."
      activePath="/"
      navProducts={navProducts}
    >
      {/* HERO */}
      <section
        id="hero-section"
        class="relative bg-cover bg-center min-h-screen flex items-center"
        style="background-image: url('/static/images/qb.webp');"
      >
        <div class="hero-overlay absolute inset-0"></div>
        <div class="container mx-auto px-4 relative z-10 text-center text-white py-10">
          <div class="max-w-4xl mx-auto">
            <div class="inline-block bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full mb-6 float-animation">
              <i class="fas fa-leaf mr-2"></i>Nông Sản Sạch Từ Thiên Nhiên
            </div>
            <h1 class="text-5xl md:text-7xl font-black heading-font mb-6 leading-tight" style="text-shadow: 2px 2px 8px rgba(0,0,0,0.5);">
              Từ Đất Quảng Bình<br />Đến Tay Bạn
            </h1>
            <p class="text-xl md:text-2xl mb-4 text-gray-100">100% tự nhiên – Thủ công truyền thống – Không hóa chất</p>
            <p class="text-lg md:text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
              Mỗi sản phẩm đều mang theo tình yêu thiên nhiên và sự chăm sóc tận tâm
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a href="/products" class="gradient-green text-white px-10 py-5 rounded-full text-xl font-bold hover:opacity-90 transition shadow-2xl">
                <i class="fas fa-shopping-bag mr-2"></i>Khám Phá Sản Phẩm
              </a>
              <a href={SITE_PHONE_LINK} class="bg-white text-green-700 px-10 py-5 rounded-full text-xl font-bold hover:bg-gray-100 transition shadow-2xl">
                <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
              </a>
            </div>
            <div class="text-white/80 text-sm"><i class="fas fa-scroll mr-2"></i>Kéo xuống để khám phá website</div>
          </div>
        </div>
      </section>

      {/* NAVIGATION SECTION */}
      <section class="py-20 bg-white">
        <div class="container mx-auto px-4">
          <div class="max-w-6xl mx-auto">
            <div class="text-center mb-16">
              <div class="inline-block bg-green-100 px-6 py-3 rounded-full mb-6">
                <i class="fas fa-map mr-2 text-green-600"></i>
                <span class="font-semibold text-green-700">Welcome HLA FreshFarm</span>
              </div>
              <h2 class="text-4xl md:text-5xl font-bold heading-font mb-4" style="color: #5a4a3a;">Khám Phá HLA FreshFarm</h2>
              <p class="text-xl text-gray-600">Chọn trang bạn muốn xem</p>
            </div>

            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {NAV_CARDS.map((card) => (
                <a href={card.href} class="nav-card group">
                  <div class="text-center">
                    <div class={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center ${card.color || ''}`} style={card.style || ''}>
                      <i class={`fas ${card.icon} text-4xl text-white`}></i>
                    </div>
                    <h3 class="text-2xl font-bold mb-3 heading-font" style="color: #5a4a3a;">{card.title}</h3>
                    <p class="text-gray-600 mb-4">{card.desc}</p>
                    <div class="text-green-600 font-semibold group-hover:translate-x-2 transition-transform inline-block">
                      Xem ngay <i class="fas fa-arrow-right ml-2"></i>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section class="gradient-green py-16 text-white">
        <div class="container mx-auto px-4 text-center">
          <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4">Cùng HLA FreshFarm Lan Tỏa Giá Trị Bền Vững</h2>
          <p class="text-lg mb-8 opacity-90">Mỗi sản phẩm bạn chọn là một phần góp sức cho quê hương và môi trường</p>
          <div class="flex flex-wrap justify-center gap-8 text-sm font-semibold">
            <div><i class="fas fa-truck mr-2"></i>Giao hàng toàn quốc</div>
            <div><i class="fas fa-undo mr-2"></i>Đổi trả dễ dàng</div>
            <div><i class="fas fa-award mr-2"></i>Cam kết chất lượng</div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
