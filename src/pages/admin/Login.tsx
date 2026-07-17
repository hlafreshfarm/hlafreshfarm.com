import type { FC } from 'hono/jsx'

interface LoginPageProps {
  error?: string
}

export const LoginPage: FC<LoginPageProps> = ({ error }) => {
  return (
    <html lang="vi">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Đăng nhập quản trị | HLA FreshFarm</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" />
        <link rel="stylesheet" href="/static/admin.css" />
      </head>
      <body>
        <div class="admin-login-wrap">
          <div class="admin-login-card">
            <div class="admin-login-title">
              <span style="color:#5a4a3a;">HLA</span> <span style="color:#66a530;">FreshFarm</span>
            </div>
            <div class="admin-login-sub">Đăng nhập trang quản trị</div>

            {error ? <div class="admin-form-error"><i class="fas fa-exclamation-circle mr-1"></i>{error}</div> : null}

            <form method="post" action="/dang-nhap">
              <div class="admin-form-group">
                <label for="username">Tên đăng nhập</label>
                <input type="text" id="username" name="username" required autofocus />
              </div>
              <div class="admin-form-group">
                <label for="password">Mật khẩu</label>
                <input type="password" id="password" name="password" required />
              </div>
              <button type="submit" class="admin-login-submit">
                <i class="fas fa-sign-in-alt mr-2"></i>Đăng nhập
              </button>
            </form>
          </div>
        </div>
      </body>
    </html>
  )
}
