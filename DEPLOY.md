# Hướng dẫn Deploy — HLA FreshFarm

Tài liệu này hướng dẫn **chi tiết từng bước** để:
1. Tạo Cloudflare D1 database cho production
2. Áp dụng migration (tạo bảng) lên D1 production
3. Deploy website lên Cloudflare Pages
4. Cấu hình domain, kiểm tra, và các thao tác vận hành sau deploy

> ⚠️ **Lưu ý quan trọng**: Không chạy `wrangler login` trong môi trường sandbox — lệnh này dùng OAuth và **không hoạt động** trong sandbox. Thay vào đó, dùng **API Token** của Cloudflare (xem Bước 0).

---

## Bước 0. Chuẩn bị Cloudflare API Token

Bạn cần một API Token của Cloudflare có quyền quản lý **Cloudflare Pages** và **D1**.

1. Đăng nhập [dash.cloudflare.com](https://dash.cloudflare.com) → **My Profile** → **API Tokens** → **Create Token**
2. Chọn template **"Edit Cloudflare Workers"** (hoặc tạo Custom Token) với các quyền tối thiểu:
   - `Account.Cloudflare Pages` — Edit
   - `Account.D1` — Edit
   - `Account.Workers Scripts` — Edit (nếu deploy dạng Workers)
3. Copy token vừa tạo (chỉ hiển thị 1 lần)

Trong sandbox này, có 2 cách cung cấp token:
- **Cách A (khuyến nghị)**: Nhập token vào panel **Deploy** của project → agent sẽ gọi `setup_cloudflare_api_key` để tự động inject vào biến môi trường `CLOUDFLARE_API_TOKEN`
- **Cách B (thủ công)**: Export trực tiếp trong shell:
  ```bash
  export CLOUDFLARE_API_TOKEN="your-token-here"
  export CLOUDFLARE_ACCOUNT_ID="your-account-id"   # xem trong Cloudflare Dashboard, phần URL hoặc Overview
  ```

Kiểm tra token hoạt động:
```bash
cd /home/user/webapp
npx wrangler whoami
```
Nếu hiển thị đúng email/account → token OK.

---

## Bước 1. Tạo Cloudflare D1 Database (production)

```bash
cd /home/user/webapp
npx wrangler d1 create hlafreshfarm-production
```

Lệnh này trả về kết quả dạng:
```
✅ Successfully created DB 'hlafreshfarm-production'

[[d1_databases]]
binding = "DB"
database_name = "hlafreshfarm-production"
database_id = "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
```

**Copy giá trị `database_id`** và cập nhật vào file `wrangler.jsonc`:

```jsonc
{
  "$schema": "node_modules/wrangler/config-schema.json",
  "name": "hlafreshfarm",              // đổi tên project nếu cần
  "compatibility_date": "2026-07-10",
  "pages_build_output_dir": "./dist",
  "compatibility_flags": ["nodejs_compat"],
  "d1_databases": [
    {
      "binding": "DB",
      "database_name": "hlafreshfarm-production",
      "database_id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"   // ← dán ID thật vào đây
    }
  ]
}
```

> Hiện tại file `wrangler.jsonc` đang dùng `database_id: "local-placeholder-will-be-set-on-deploy"` — **PHẢI thay bằng ID thật** trước khi deploy, nếu không production sẽ lỗi.

---

## Bước 2. Áp dụng Migration lên D1 Production

Có 7 file migration cần áp dụng theo thứ tự:
- `migrations/0001_initial_schema.sql` — tạo `orders`, `order_items`, `contact_messages`
- `migrations/0002_ecommerce_upgrade.sql` — tạo `categories`, `products`, `admin_users`, `sessions` + thêm cột `payment_method` vào `orders`
- `migrations/0003_seed_categories_products_admin.sql` — seed dữ liệu mẫu: 3 danh mục, 6 sản phẩm, **1 tài khoản admin** (username `admin`, mật khẩu xem trong README mục 7 — **đổi ngay sau khi deploy**)
- `migrations/0004_settings.sql` — tạo bảng `settings` (key-value), seed `notification_email = 'hlafreshfarm@gmail.com'` (Resend API Key để trống — **phải nhập qua UI `/admin/cai-dat` sau khi deploy**, xem lưu ý cuối bước này)
- `migrations/0005_telegram_settings.sql` — thêm 2 key `telegram_bot_token`, `telegram_chat_id` vào bảng `settings` (cả 2 để trống — **phải nhập qua UI `/admin/cai-dat` sau khi deploy** nếu muốn dùng thông báo Telegram)
- `migrations/0006_product_stock.sql` — thêm 2 cột `stock_quantity`, `stock_min` vào `products` + seed số liệu tồn kho minh hoạ cho 6 sản phẩm hiện có (phục vụ widget "Sản phẩm sắp hết hàng" trên Dashboard mới — admin nên chỉnh lại số liệu thật qua trang Sửa sản phẩm sau khi deploy)
- `migrations/0007_payment_methods.sql` — tạo bảng `payment_methods` + seed 2 phương thức hiện có: `cod` (Thanh toán khi nhận hàng) và `bank_transfer` (Chuyển khoản — Ngân hàng SHB, STK `99999999`, chủ TK Phạm Thanh Thiệu) — sau khi deploy, admin có thể vào `/admin/phuong-thuc-thanh-toan` để đổi thông tin ngân hàng hoặc thêm/ẩn/xoá phương thức khác **mà không cần deploy lại**

```bash
cd /home/user/webapp
npx wrangler d1 migrations apply hlafreshfarm-production
```

Lệnh này tự động áp dụng **tất cả migration chưa chạy** theo đúng thứ tự. Wrangler sẽ hỏi xác nhận (nếu chạy tương tác) — chọn **yes**. Nếu chạy non-interactive, dùng thêm cờ tự động xác nhận hoặc kiểm tra phiên bản wrangler hỗ trợ (`--yes` nếu có).

Kiểm tra bảng đã tạo thành công:
```bash
npx wrangler d1 execute hlafreshfarm-production --command="SELECT name FROM sqlite_master WHERE type='table'"
```
Kết quả nên có: `orders`, `order_items`, `contact_messages`, `categories`, `products`, `admin_users`, `sessions` (và bảng nội bộ `d1_migrations`, `_cf_KV`).

Kiểm tra seed dữ liệu:
```bash
npx wrangler d1 execute hlafreshfarm-production --command="SELECT username, role FROM admin_users"
npx wrangler d1 execute hlafreshfarm-production --command="SELECT name, slug FROM categories"
```

> ⚠️ **Quan trọng — đổi mật khẩu admin sau khi deploy production**: Tài khoản `admin` seed sẵn dùng mật khẩu mặc định (xem README mục 7). Sau khi deploy, đăng nhập ngay và đổi mật khẩu qua mục **"Nhân viên"** trên sidebar quản trị (`/admin/nhan-vien` → sửa tài khoản `admin` → nhập mật khẩu mới). Xem chi tiết ở README mục 9 (cũng có hướng dẫn cách khác qua `wrangler d1 execute` nếu cần).

> ⚠️ **Quan trọng — cấu hình Resend API Key sau khi deploy production**: Migration `0004` chỉ seed sẵn `notification_email = 'hlafreshfarm@gmail.com'`, **không seed Resend API Key** (tránh lưu secret trong file migration commit lên git). Sau khi deploy, đăng nhập admin → vào mục **"Cài đặt"** (`/admin/cai-dat`) → nhập Resend API Key thật → bấm **"Gửi email test"** để xác nhận hoạt động. Nếu không cấu hình, website vẫn nhận đơn hàng bình thường — chỉ không gửi được email thông báo (lỗi này không chặn luồng đặt hàng của khách, chỉ log lại ở server).
>
> ℹ️ **Domain gửi email**: Email (cả thông báo cho chủ shop và email xác nhận cho khách) được gửi từ địa chỉ `donhang@hlafreshfarm.com` (hằng số `FROM_ADDRESS` trong `src/lib/notify.ts`). Domain `hlafreshfarm.com` đã được xác minh trên Resend (DNS records: SPF/DKIM đã thêm qua Resend dashboard) — không cần thêm cấu hình gì trong Cloudflare/wrangler cho việc này. Nếu sau này đổi sang domain khác, cần: (1) xác minh domain mới trên [resend.com/domains](https://resend.com/domains), (2) sửa lại hằng số `FROM_ADDRESS` trong `src/lib/notify.ts` và deploy lại.

> ⚠️ **Quan trọng — cấu hình Telegram sau khi deploy production**: Migration `0005` seed sẵn 2 key `telegram_bot_token` và `telegram_chat_id` với giá trị rỗng (không lưu secret trong migration commit lên git). Sau khi deploy, đăng nhập admin → vào mục **"Cài đặt"** (`/admin/cai-dat`) → phần **"Group Telegram"** (có sẵn hướng dẫn từng bước trên trang) → tạo bot qua [@BotFather](https://t.me/BotFather), tạo Group Telegram gồm Admin + tất cả Nhân viên, thêm bot vào group, lấy Chat ID → nhập Bot Token + Chat ID vào form → bấm **"Gửi Telegram test"** để xác nhận hoạt động. Nếu không cấu hình, website vẫn nhận đơn hàng bình thường — chỉ không gửi được thông báo Telegram (lỗi này không chặn luồng đặt hàng của khách, chỉ log lại ở server).

---

## Bước 3. Build project

```bash
cd /home/user/webapp
npm install       # nếu chưa cài
npm run build     # build ra dist/_worker.js
```

Kiểm tra build thành công — không có lỗi TypeScript/Vite, thư mục `dist/` được tạo.

---

## Bước 4. Tạo Cloudflare Pages Project (chỉ cần 1 lần)

```bash
cd /home/user/webapp
npx wrangler pages project create hlafreshfarm --production-branch main
```

Nếu project đã tồn tại (đã tạo trước đó), có thể bỏ qua bước này — wrangler sẽ tự nhận diện ở bước deploy.

---

## Bước 5. Deploy lên Cloudflare Pages

```bash
cd /home/user/webapp
npx wrangler pages deploy dist --project-name hlafreshfarm
```

Sau khi deploy thành công, wrangler trả về URL dạng:
```
✨ Deployment complete! Take a peek over at https://hlafreshfarm.pages.dev
```

> **Lưu ý**: Tên project (`--project-name`) phải khớp với tên bạn đã dùng ở Bước 4, và Pages project phải đã được liên kết với D1 database (`hlafreshfarm-production`) thông qua khai báo `d1_databases` trong `wrangler.jsonc` — Wrangler tự đọc file này khi deploy.

Nếu Pages project chưa tự nhận binding D1, có thể cấu hình thủ công qua Dashboard:
1. Cloudflare Dashboard → **Workers & Pages** → chọn project `hlafreshfarm`
2. **Settings** → **Functions** → **D1 database bindings** → **Add binding**
   - Variable name: `DB`
   - D1 database: `hlafreshfarm-production`
3. Save và **redeploy** (deploy lại 1 lần nữa để binding có hiệu lực)

---

## Bước 6. Kiểm tra sau khi Deploy

```bash
# Kiểm tra trang chủ
curl -I https://hlafreshfarm.pages.dev/

# Kiểm tra 1 vài trang
curl -I https://hlafreshfarm.pages.dev/products
curl -I https://hlafreshfarm.pages.dev/products/nhang-vetiver

# Test API đặt hàng (dữ liệu mẫu — nhớ xoá sau khi test)
curl -X POST https://hlafreshfarm.pages.dev/api/order \
  -H "Content-Type: application/json" \
  -d '{
    "order": {
      "customer_name": "Test User",
      "phone": "0900000000",
      "address": "123 Test Street"
    },
    "items": [
      { "sku": "HLA-INC-VETIVER-STD", "product_name": "Nhang Vetiver", "price": 80000, "quantity": 1, "subtotal": 80000 }
    ]
  }'

# Kiểm tra dữ liệu đã ghi vào D1 production
npx wrangler d1 execute hlafreshfarm-production --command="SELECT * FROM orders ORDER BY created_at DESC LIMIT 5"
```

**Xoá dữ liệu test** (nếu có) sau khi kiểm tra xong:
```bash
npx wrangler d1 execute hlafreshfarm-production --command="DELETE FROM orders WHERE customer_name = 'Test User'"
```

---

## Bước 7. Gắn Custom Domain (tuỳ chọn)

Nếu bạn muốn dùng domain `hlafreshfarm.com` thay cho `hlafreshfarm.pages.dev`:

1. Cloudflare Dashboard → project **hlafreshfarm** → tab **Custom domains** → **Set up a custom domain**
2. Nhập `hlafreshfarm.com` (và/hoặc `www.hlafreshfarm.com`)
3. Nếu domain đã dùng Cloudflare DNS (nameserver đã chuyển về Cloudflare) → hệ thống tự tạo CNAME, chờ vài phút để propagate
4. Nếu domain đang ở nơi khác → cần thêm CNAME record thủ công theo hướng dẫn hiển thị trên Dashboard

Kiểm tra:
```bash
curl -I https://hlafreshfarm.com/
```

---

## Quy trình cập nhật sau này (redeploy)

Mỗi khi có thay đổi code:

```bash
cd /home/user/webapp
# Nếu có migration mới:
npx wrangler d1 migrations apply hlafreshfarm-production

# Build & deploy
npm run build
npx wrangler pages deploy dist --project-name hlafreshfarm
```

Nếu chỉ thay đổi giao diện (không đổi schema D1), có thể bỏ qua bước migration.

---

## Xử lý lỗi thường gặp

| Lỗi | Nguyên nhân | Cách xử lý |
|---|---|---|
| `Authentication error` khi chạy wrangler | Thiếu/sai `CLOUDFLARE_API_TOKEN` | Kiểm tra lại Bước 0, chạy `npx wrangler whoami` |
| `D1_ERROR: no such table: orders` trên production | Chưa chạy migration lên production (chỉ chạy `--local`) | Chạy lại Bước 2 **không có** cờ `--local` |
| API `/api/order` trả về `warning: "not_persisted"` | Pages project chưa bind D1 (`DB`) đúng cách | Kiểm tra `d1_databases` trong `wrangler.jsonc` có `database_id` đúng, và kiểm tra Dashboard → Settings → Functions → D1 bindings |
| Đổi `database_id` trong `wrangler.jsonc` nhưng deploy không cập nhật | Cần build lại trước khi deploy | Chạy lại `npm run build` rồi `wrangler pages deploy` |
| `wrangler login` không hoạt động / treo | Sandbox không hỗ trợ OAuth flow | **Không dùng `wrangler login`** — luôn dùng `CLOUDFLARE_API_TOKEN` (Bước 0) |
| Ảnh/CSS/JS bị 404 sau khi deploy | Thư mục `public/static` không được include trong build output | Kiểm tra `dist/static/` có tồn tại sau `npm run build`; kiểm tra `vite.config.ts` |

---

## Tổng hợp lệnh (copy nhanh)

```bash
cd /home/user/webapp

# 1. Xác thực
export CLOUDFLARE_API_TOKEN="your-token"
npx wrangler whoami

# 2. Tạo D1 production (chỉ 1 lần) — nhớ copy database_id vào wrangler.jsonc sau khi chạy
npx wrangler d1 create hlafreshfarm-production

# 3. Migrate schema lên production
npx wrangler d1 migrations apply hlafreshfarm-production

# 4. Build
npm install
npm run build

# 5. Tạo Pages project (chỉ 1 lần)
npx wrangler pages project create hlafreshfarm --production-branch main

# 6. Deploy
npx wrangler pages deploy dist --project-name hlafreshfarm

# 7. Kiểm tra
curl -I https://hlafreshfarm.pages.dev/
npx wrangler d1 execute hlafreshfarm-production --command="SELECT COUNT(*) FROM orders"
```
