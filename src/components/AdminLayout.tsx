import type { FC } from 'hono/jsx'
import type { AdminUser } from '../lib/auth'

interface AdminLayoutProps {
  title: string
  activePath: string
  user: AdminUser
  /** Số đơn hàng mới chưa xử lý — hiển thị dạng badge đỏ trên chuông thông báo ở header (0 = ẩn badge) */
  notifCount?: number
  children: any
}

const NAV_ITEMS = [
  { href: '/admin', icon: 'fa-gauge-high', label: 'Tổng quan', roles: ['admin', 'staff'] },
  { href: '/admin/don-hang', icon: 'fa-receipt', label: 'Đơn hàng', roles: ['admin', 'staff'] },
  { href: '/admin/san-pham', icon: 'fa-box-open', label: 'Sản phẩm', roles: ['admin'] },
  { href: '/admin/danh-muc', icon: 'fa-sitemap', label: 'Danh mục', roles: ['admin'] },
  { href: '/admin/kho-hang', icon: 'fa-warehouse', label: 'Kho hàng', roles: ['admin'] },
  { href: '/admin/khach-hang', icon: 'fa-users', label: 'Khách hàng', roles: ['admin', 'staff'] },
  { href: '/admin/bao-cao', icon: 'fa-chart-line', label: 'Báo cáo', roles: ['admin'] },
  { href: '/admin/khuyen-mai', icon: 'fa-tags', label: 'Khuyến mãi', roles: ['admin'] },
  { href: '/admin/phuong-thuc-thanh-toan', icon: 'fa-credit-card', label: 'Thanh toán', roles: ['admin'] },
  { href: '/admin/nhan-vien', icon: 'fa-user-tie', label: 'Nhân viên', roles: ['admin'] },
  { href: '/admin/cai-dat', icon: 'fa-bell', label: 'Cài đặt', roles: ['admin'] }
]

export const AdminLayout: FC<AdminLayoutProps> = ({ title, activePath, user, notifCount = 0, children }) => {
  const initial = (user.full_name || user.username || '?').trim().charAt(0).toUpperCase()
  const roleLabel = user.role === 'admin' ? 'Quản trị viên' : 'Nhân viên'

  return (
    <html lang="vi">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title} | Quản trị HLA FreshFarm</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/static/admin.css" />
      </head>
      <body class="font-sans">
        <div class="admin-shell">
          <input type="checkbox" id="admin-sidebar-toggle" class="admin-sidebar-toggle-input" />

          <aside class="admin-sidebar" id="admin-sidebar">
            <div class="admin-sidebar-brand">
              <span class="admin-brand-logo"><i class="fas fa-leaf"></i></span>
              <span class="admin-brand-text">
                <span class="brand-hla">HLA</span>
                <span class="brand-fresh">FreshFarm</span>
              </span>
            </div>

            <nav class="admin-nav">
              {NAV_ITEMS.filter((item) => item.roles.includes(user.role)).map((item) => (
                <a href={item.href} class={`admin-nav-link ${activePath === item.href ? 'active' : ''}`}>
                  <i class={`fas ${item.icon}`}></i>
                  <span>{item.label}</span>
                </a>
              ))}
              <a href="/" class="admin-nav-link admin-nav-link-muted">
                <i class="fas fa-arrow-left"></i>
                <span>Về trang bán hàng</span>
              </a>
              <form method="post" action="/dang-xuat" class="admin-nav-logout-form">
                <button type="submit" class="admin-nav-link admin-nav-link-danger admin-nav-link-btn">
                  <i class="fas fa-sign-out-alt"></i>
                  <span>Đăng xuất</span>
                </button>
              </form>
            </nav>

            <div class="admin-sidebar-promo">
              <img src="/static/images/hop-qua.webp" alt="Nông sản HLA FreshFarm" />
              <div class="admin-sidebar-promo-text">
                <strong>HLA FreshFarm</strong>
                <span>Nông sản sạch cho cuộc sống xanh 🌱</span>
              </div>
            </div>
            <div class="admin-sidebar-copyright">© {new Date().getFullYear()} HLA FreshFarm</div>
          </aside>

          <label for="admin-sidebar-toggle" class="admin-sidebar-overlay"></label>

          <div class="admin-main">
            <header class="admin-topbar">
              <label for="admin-sidebar-toggle" class="admin-topbar-burger" aria-label="Menu">
                <i class="fas fa-bars"></i>
              </label>
              <h1 class="admin-topbar-title">{title}</h1>

              <div class="admin-topbar-search">
                <i class="fas fa-search"></i>
                <input type="text" placeholder="Tìm kiếm..." disabled title="Tính năng tìm kiếm đang được phát triển" />
              </div>

              <div class="admin-topbar-right">
                <a href="/admin/don-hang" class="admin-notif-bell" title="Đơn hàng mới">
                  <i class="fas fa-bell"></i>
                  {notifCount > 0 ? <span class="admin-notif-badge">{notifCount > 99 ? '99+' : notifCount}</span> : null}
                </a>
                <div class="admin-user-chip">
                  <span class="admin-user-avatar">{initial}</span>
                  <span class="admin-user-info">
                    <strong>{user.full_name || user.username}</strong>
                    <span class={`admin-role-tag ${user.role === 'admin' ? 'role-admin' : 'role-staff'}`}>{roleLabel}</span>
                  </span>
                </div>
              </div>
            </header>
            <main class="admin-content">{children}</main>
          </div>
        </div>
      </body>
    </html>
  )
}
