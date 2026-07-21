import type { FC } from 'hono/jsx'

export const SITE_NAME = 'HLA FreshFarm'
export const SITE_PHONE = '0972 726 829'
export const SITE_PHONE_LINK = 'tel:0972726829'
export const SITE_PHONE_ALT = '0983 946 707'
export const SITE_EMAIL = 'info@hlafreshfarm.com'
export const SITE_ADDRESS = 'Xóm 02, Hà Thiệp, Quảng Ninh, Quảng Trị'

// Lưu ý: Thông tin ngân hàng (BANK_NAME/BANK_ACCOUNT_NUMBER/BANK_ACCOUNT_HOLDER) đã được chuyển
// sang bảng D1 `payment_methods` từ v2.5.0 (module Phương thức thanh toán, quản lý qua
// /admin/phuong-thuc-thanh-toan) — không còn hardcode ở đây nữa. Xem src/lib/db-payment-methods.ts.

// Sản phẩm dùng cho menu điều hướng (nav dropdown) — truyền từ D1 qua middleware ở index.tsx
export interface NavProduct {
  slug: string
  name: string
  icon: string | null
}

interface LayoutProps {
  title: string
  description: string
  activePath?: string
  ogImage?: string
  children: any
  extraStyle?: string
  navProducts?: NavProduct[]
}

const NAV_LINKS = [
  { href: '/', label: 'Trang chủ', icon: 'fa-home' },
  { href: '/video', label: 'Video giới thiệu', icon: 'fa-video' },
  { href: '/about', label: 'Về chúng tôi', icon: 'fa-users' }
]

export const Layout: FC<LayoutProps> = ({
  title,
  description,
  activePath = '',
  ogImage,
  children,
  extraStyle,
  navProducts = []
}) => {
  return (
    <html lang="vi">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={`https://hlafreshfarm.com${activePath === '/' ? '' : activePath}`} />

        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImage || '/static/images/Nhang-Vetiver-quang-binh.webp'} />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />

        <link rel="icon" href="/static/images/favicon.ico" type="image/x-icon" />
        <link rel="shortcut icon" href="/static/images/favicon.ico" type="image/x-icon" />

        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/static/styles.css" />
        {extraStyle ? <style dangerouslySetInnerHTML={{ __html: extraStyle }}></style> : null}
      </head>
      <body class="bg-white">
        <Header activePath={activePath} navProducts={navProducts} />
        {children}
        <Footer navProducts={navProducts} />
        <script src="/static/app.js"></script>
      </body>
    </html>
  )
}

const Header: FC<{ activePath: string; navProducts: NavProduct[] }> = ({ activePath, navProducts }) => {
  return (
    <header class="gradient-bg text-white py-3 sticky top-0 z-40 shadow-lg">
      <div class="container mx-auto px-4 flex justify-between items-center">
        <a href="/" class="flex items-center space-x-2" aria-label="HLA FreshFarm - Trang chủ">
          <div class="flex items-center">
            <span class="text-3xl font-black heading-font tracking-wide" style="color:#d1beaa;">H</span>
            <span class="text-3xl font-black heading-font tracking-wide" style="color:#66a530;">L</span>
            <span class="text-3xl font-black heading-font tracking-wide" style="color:#d1beaa;">A</span>
          </div>
          <div class="flex items-center">
            <span class="text-3xl font-black heading-font tracking-wide" style="color:#66a530;">F</span>
            <span class="text-3xl font-black heading-font tracking-wide" style="color:#d1beaa;">resh</span>
            <span class="text-3xl font-black heading-font tracking-wide" style="color:#66a530;">F</span>
            <span class="text-3xl font-black heading-font tracking-wide" style="color:#d1beaa;">arm</span>
          </div>
        </a>

        <nav class="hidden md:flex space-x-6 text-sm font-semibold" aria-label="Menu chính">
          {NAV_LINKS.map((link) => (
            <a
              href={link.href}
              class={`hover:text-green-300 transition ${activePath === link.href ? 'border-l-4 border-green-300 pl-2' : ''}`}
            >
              <i class={`fas ${link.icon} mr-1`}></i>
              {link.label}
            </a>
          ))}

          <div class="relative group">
            <a href="/products" class="hover:text-green-300 transition flex items-center">
              <i class="fas fa-box-open mr-1"></i>Sản phẩm
              <i class="fas fa-chevron-down ml-1 text-xs"></i>
            </a>
            <div class="absolute left-0 mt-2 w-60 bg-white text-gray-700 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
              {navProducts.map((p) => (
                <a href={`/products/${p.slug}`} class="flex items-center px-4 py-2 hover:bg-green-100">
                  <i class={`fas ${p.icon || 'fa-box'} mr-3 text-green-600`}></i>
                  {p.name}
                </a>
              ))}
            </div>
          </div>

          <a href="/contact" class={`hover:text-green-300 transition ${activePath === '/contact' ? 'border-l-4 border-green-300 pl-2' : ''}`}>
            <i class="fas fa-envelope mr-1"></i>Liên hệ
          </a>
        </nav>

        <div class="flex items-center">
          <button
            id="cartBtn"
            onclick="openCartModal()"
            class="relative bg-white text-green-700 px-4 py-2 rounded-full font-semibold hover:opacity-90 transition mr-4"
            aria-label="Giỏ hàng"
          >
            <i class="fas fa-shopping-cart mr-1"></i>
            <span id="cartBadge" class="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold" style="display:none;">0</span>
          </button>

          <a href={SITE_PHONE_LINK} class="hidden md:block bg-white text-green-700 px-4 py-2 rounded-full font-bold text-sm hover:bg-gray-100 transition">
            <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
          </a>

          <button id="mobile-menu-btn" class="md:hidden text-white text-2xl focus:outline-none ml-4" aria-label="Mở menu">
            <i class="fas fa-bars"></i>
          </button>
        </div>
      </div>

      <div id="mobile-menu" class="hidden md:hidden bg-gray-800 mt-3 pb-4">
        <nav class="flex flex-col space-y-3 px-4 text-sm font-semibold">
          {NAV_LINKS.map((link) => (
            <a href={link.href} class="hover:text-green-300">
              <i class={`fas ${link.icon} mr-2`}></i>
              {link.label}
            </a>
          ))}
          <div>
            <button id="mobile-submenu-btn" class="w-full text-left flex justify-between items-center hover:text-green-300">
              <span><i class="fas fa-box-open mr-2"></i>Sản phẩm</span>
              <i class="fas fa-chevron-down text-xs"></i>
            </button>
            <div id="mobile-submenu" class="hidden mt-2 ml-4 space-y-2 text-xs">
              {navProducts.map((p) => (
                <a href={`/products/${p.slug}`} class="block hover:text-green-300 py-1">
                  <i class={`fas ${p.icon || 'fa-box'} mr-2`}></i>
                  {p.name}
                </a>
              ))}
            </div>
          </div>
          <a href="/contact" class="hover:text-green-300">
            <i class="fas fa-envelope mr-2"></i>Liên hệ
          </a>
        </nav>
      </div>
    </header>
  )
}

const Footer: FC<{ navProducts: NavProduct[] }> = ({ navProducts }) => {
  return (
    <footer class="brown-bg text-white pt-16 pb-8">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <a href="/" class="flex items-center space-x-2 mb-4">
              <div class="flex items-center">
                <span class="text-2xl font-black heading-font" style="color:#d1beaa;">H</span>
                <span class="text-2xl font-black heading-font" style="color:#66a530;">L</span>
                <span class="text-2xl font-black heading-font" style="color:#d1beaa;">A</span>
              </div>
              <div class="flex items-center">
                <span class="text-2xl font-black heading-font" style="color:#66a530;">F</span>
                <span class="text-2xl font-black heading-font" style="color:#d1beaa;">resh</span>
                <span class="text-2xl font-black heading-font" style="color:#66a530;">F</span>
                <span class="text-2xl font-black heading-font" style="color:#d1beaa;">arm</span>
              </div>
            </a>
            <p class="text-gray-300 text-sm leading-relaxed">
              Công ty TNHH Nông sản & Du lịch HLA - Nông nghiệp không chỉ là sản xuất, mà là văn hóa – trách nhiệm – sự tử tế với thiên nhiên.
            </p>
          </div>

          <div>
            <h3 class="font-bold text-lg mb-4 heading-font">Liên Hệ</h3>
            <ul class="space-y-3 text-sm text-gray-300">
              <li><i class="fas fa-map-marker-alt mr-2 text-green-400"></i>{SITE_ADDRESS}</li>
              <li><i class="fas fa-phone mr-2 text-green-400"></i><a href={SITE_PHONE_LINK} class="hover:text-white">{SITE_PHONE}</a></li>
              <li><i class="fas fa-globe mr-2 text-green-400"></i><a href="/" class="hover:text-white">hlafreshfarm.com</a></li>
              <li><i class="fas fa-envelope mr-2 text-green-400"></i><a href={`mailto:${SITE_EMAIL}`} class="hover:text-white">{SITE_EMAIL}</a></li>
              <li><i class="fas fa-clock mr-2 text-green-400"></i>7:00 - 20:00 (Thứ 2 - CN)</li>
            </ul>
          </div>

          <div>
            <h3 class="font-bold text-lg mb-4 heading-font">Sản Phẩm</h3>
            <ul class="space-y-2 text-sm text-gray-300">
              {navProducts.map((p) => (
                <li><a href={`/products/${p.slug}`} class="hover:text-white">{p.name}</a></li>
              ))}
              <li><a href="/chinh-sach-bao-mat" class="hover:text-white">Chính sách bảo mật</a></li>
            </ul>
          </div>
        </div>

        <div class="border-t border-gray-600 pt-6 text-center text-gray-400 text-sm">
          © 2025 HLA FreshFarm. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
