import type { FC } from 'hono/jsx'
import type { AdminUser } from '../lib/auth'

interface AdminLayoutProps {
  title: string
  activePath: string
  user: AdminUser
  children: any
}

const NAV_ITEMS = [
  { href: '/admin', icon: 'fa-gauge-high', label: 'Tổng quan', roles: ['admin', 'staff'] },
  { href: '/admin/don-hang', icon: 'fa-receipt', label: 'Đơn hàng', roles: ['admin', 'staff'] },
  { href: '/admin/san-pham', icon: 'fa-box-open', label: 'Sản phẩm', roles: ['admin'] },
  { href: '/admin/nhan-vien', icon: 'fa-users', label: 'Nhân viên', roles: ['admin'] },
  { href: '/admin/cai-dat', icon: 'fa-bell', label: 'Cài đặt', roles: ['admin'] }
]

export const AdminLayout: FC<AdminLayoutProps> = ({ title, activePath, user, children }) => {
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
      <body class="bg-gray-50 font-sans">
        <div class="admin-shell">
          <aside class="admin-sidebar">
            <div class="admin-sidebar-brand">
              <span style="color:#d1beaa;">HLA</span><span style="color:#66a530;">Fresh</span><span style="color:#d1beaa;">Farm</span>
            </div>
            <div class="admin-sidebar-sub">Trang quản trị</div>
            <nav class="admin-nav">
              {NAV_ITEMS.filter((item) => item.roles.includes(user.role)).map((item) => (
                <a href={item.href} class={`admin-nav-link ${activePath === item.href ? 'active' : ''}`}>
                  <i class={`fas ${item.icon}`}></i>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
            <div class="admin-sidebar-footer">
              <a href="/" class="admin-nav-link">
                <i class="fas fa-arrow-left"></i>
                <span>Về trang bán hàng</span>
              </a>
            </div>
          </aside>

          <div class="admin-main">
            <header class="admin-topbar">
              <h1 class="admin-topbar-title">{title}</h1>
              <div class="admin-topbar-user">
                <div class="admin-user-badge">
                  <i class="fas fa-user-circle"></i>
                  <span>{user.full_name || user.username}</span>
                  <span class={`admin-role-tag ${user.role === 'admin' ? 'role-admin' : 'role-staff'}`}>
                    {user.role === 'admin' ? 'Quản trị viên' : 'Nhân viên'}
                  </span>
                </div>
                <form method="post" action="/dang-xuat" style="display:inline;">
                  <button type="submit" class="admin-logout-btn">
                    <i class="fas fa-sign-out-alt mr-1"></i>Đăng xuất
                  </button>
                </form>
              </div>
            </header>
            <main class="admin-content">{children}</main>
          </div>
        </div>
      </body>
    </html>
  )
}
