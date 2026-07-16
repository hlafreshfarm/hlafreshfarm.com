# HLA FreshFarm — Website Full-Stack

Website chính thức của **HLA FreshFarm** — thương hiệu nông sản sạch từ Quảng Bình / Quảng Trị, chuyên về nhang & nụ hương thảo mộc từ cỏ Vetiver, trầm hương, cùng các sản phẩm nông sản: hồng treo gió, khoai deo Quảng Bình.

Dự án này là bản **viết lại full-stack** từ website tĩnh gốc [hlafreshfarm.com](https://hlafreshfarm.com) (HTML/JS thuần, form đặt hàng chỉ giả lập, gọi tới một API không tồn tại `api.hlafreshfarm.com`). Bản mới giữ **nguyên vẹn nội dung, hình ảnh, thiết kế và trải nghiệm người dùng gốc**, đồng thời có **backend thật** với cơ sở dữ liệu bền vững trên Cloudflare D1.

---

## 1. Mục tiêu dự án

- Tái tạo 100% nội dung & giao diện của website gốc (9 trang) trên kiến trúc hiện đại: Hono + Cloudflare Workers/Pages
- Thay thế API đặt hàng giả bằng backend thật, lưu đơn hàng và liên hệ vào cơ sở dữ liệu quan hệ (Cloudflare D1)
- Giữ trải nghiệm giỏ hàng phía client (localStorage) mượt mà như bản gốc, nhưng dữ liệu đặt hàng cuối cùng được **ghi nhận thật** trên server
- Sẵn sàng triển khai production trên Cloudflare Pages với chi phí vận hành tối thiểu (edge, serverless)

## 2. Tính năng đã hoàn thành

### Giao diện / Nội dung
- ✅ Trang chủ (`/`) — hero, danh mục điều hướng nhanh, CTA
- ✅ Về chúng tôi (`/about`) — câu chuyện thương hiệu, hành trình 6 giai đoạn, timeline 4 cột mốc, video giới thiệu
- ✅ Danh sách sản phẩm (`/products`) — lọc theo nhóm (tất cả / hương / thực phẩm), thêm vào giỏ với số lượng tùy chọn
- ✅ 6 trang chi tiết sản phẩm, mỗi trang có: hero riêng theo theme màu, thành phần/nguồn gốc, công dụng, bảng so sánh (với sản phẩm có hoá chất), đánh giá khách hàng, hướng dẫn sử dụng, khối đặt hàng nhanh
- ✅ Liên hệ (`/contact`) — thông tin liên hệ + form gửi tin nhắn
- ✅ Video giới thiệu (`/video`) — nhúng YouTube + thư viện ảnh
- ✅ Chính sách bảo mật (`/chinh-sach-bao-mat`)
- ✅ Trang cảm ơn sau đặt hàng (`/thanks`)
- ✅ SEO: meta tags, Open Graph, Twitter Card, canonical link riêng cho từng trang
- ✅ Responsive đầy đủ (mobile menu, submenu sản phẩm)

### Giỏ hàng & Đặt hàng
- ✅ Giỏ hàng lưu tại `localStorage` (`hla_cart`), badge số lượng nổi trên toàn site
- ✅ Modal giỏ hàng: xem, sửa số lượng, xoá sản phẩm, xem tổng tiền
- ✅ Modal đặt hàng nhanh (quick order) ngay trên từng trang chi tiết sản phẩm — đặt riêng 1 sản phẩm không cần qua giỏ hàng
- ✅ Rate-limit chống spam: tối đa 5 đơn/giờ, theo dõi qua `localStorage` (`hla_order_history`)
- ✅ Honeypot field ẩn chống bot trên cả form đặt hàng và form liên hệ
- ✅ Validate số điện thoại (10-11 số) và email ở **cả client và server**

### Backend (mới, khác biệt so với bản gốc)
- ✅ `POST /api/order` — nhận đơn hàng, validate, **ghi thật vào Cloudflare D1** (bảng `orders` + `order_items`), sinh mã đơn hàng dạng `HLA-YYYYMMDD-HHMMSS-RRR`
- ✅ `GET /api/order` — liệt kê 50 đơn hàng gần nhất (endpoint quản trị cơ bản)
- ✅ `POST /api/contact` — nhận tin nhắn liên hệ, ghi vào bảng `contact_messages`
- ✅ Toàn bộ dữ liệu được lưu bền vững, có thể truy vấn lại bất cứ lúc nào qua `wrangler d1 execute`

## 3. Danh sách route (Entry URIs)

### Trang (render HTML qua Hono JSX)

| Path | Method | Mô tả |
|---|---|---|
| `/` | GET | Trang chủ |
| `/about` | GET | Về chúng tôi |
| `/products` | GET | Danh sách sản phẩm |
| `/products/nhang-vetiver` | GET | Chi tiết: Nhang Vetiver |
| `/products/nu-vetiver` | GET | Chi tiết: Nụ Vetiver |
| `/products/nu-thao-moc` | GET | Chi tiết: Nụ Thảo Mộc |
| `/products/nu-tram` | GET | Chi tiết: Nụ Trầm |
| `/products/hong-treo-gio` | GET | Chi tiết: Hồng Treo Gió |
| `/products/khoai-deo-quang-binh` | GET | Chi tiết: Khoai Deo Quảng Bình |
| `/contact` | GET | Liên hệ |
| `/video` | GET | Video giới thiệu |
| `/chinh-sach-bao-mat` | GET | Chính sách bảo mật |
| `/thanks?order_id=<code>` | GET | Trang cảm ơn (tham số `order_id` không bắt buộc) |
| `/static/*` | GET | Static assets (CSS, JS, hình ảnh) |
| `*` | — | 404 fallback |

### API (JSON)

| Path | Method | Body request | Response |
|---|---|---|---|
| `/api/order` | POST | `{ order: { order_id?, customer_name, phone, email?, address, note?, total_quantity?, total_amount?, source? }, items: [{ sku, product_name, price, quantity, subtotal }] }` | `{ success: true, order_id: "HLA-..." }` hoặc `{ error: "..." }` (400/500) |
| `/api/order` | GET | — | `{ orders: [...] }` (50 đơn gần nhất, **chưa có xác thực — cần bảo vệ trước khi public**) |
| `/api/contact` | POST | `{ name, phone?, email?, subject?, message }` | `{ success: true }` hoặc `{ error: "..." }` (400/500) |

## 4. Kiến trúc dữ liệu

**Storage**: Cloudflare D1 (SQLite phân tán edge), binding tên `DB`.

```
orders
├── id               INTEGER PK AUTOINCREMENT
├── order_code       TEXT UNIQUE NOT NULL      -- mã đơn: HLA-YYYYMMDD-HHMMSS-RRR
├── customer_name    TEXT NOT NULL
├── phone            TEXT NOT NULL
├── email            TEXT
├── address          TEXT NOT NULL
├── note             TEXT
├── total_quantity   INTEGER NOT NULL DEFAULT 0
├── total_amount     INTEGER NOT NULL DEFAULT 0
├── source           TEXT DEFAULT 'website'
├── status           TEXT NOT NULL DEFAULT 'new'
└── created_at       DATETIME DEFAULT CURRENT_TIMESTAMP

order_items
├── id               INTEGER PK AUTOINCREMENT
├── order_id         INTEGER NOT NULL  → FK orders.id
├── sku              TEXT NOT NULL
├── product_name     TEXT NOT NULL
├── price            INTEGER NOT NULL
├── quantity         INTEGER NOT NULL
└── subtotal         INTEGER NOT NULL

contact_messages
├── id               INTEGER PK AUTOINCREMENT
├── name             TEXT NOT NULL
├── phone            TEXT
├── email            TEXT
├── subject          TEXT
├── message          TEXT NOT NULL
└── created_at       DATETIME DEFAULT CURRENT_TIMESTAMP
```

Index: `orders(created_at)`, `orders(phone)`, `order_items(order_id)`.

Migration file: [`migrations/0001_initial_schema.sql`](./migrations/0001_initial_schema.sql)

**Luồng dữ liệu (data flow) khi đặt hàng:**

```
[Browser] Thêm sản phẩm vào giỏ (localStorage: hla_cart)
    │
    ▼
[Browser] Mở modal đặt hàng → điền thông tin → submit form (#checkoutForm)
    │  (app.js: check honeypot → check rate limit → validate phone/email)
    ▼
POST /api/order   { order, items }
    │
    ▼
[Hono route order.ts] validate server-side
    │
    ▼
INSERT INTO orders ...          (1 dòng)
INSERT INTO order_items ...     (nhiều dòng, qua db.batch())
    │
    ▼
Response { success: true, order_id }
    │
    ▼
[Browser] redirect → /thanks?order_id=...
```

## 5. Công nghệ sử dụng

| Thành phần | Công nghệ |
|---|---|
| Backend framework | [Hono](https://hono.dev) (TypeScript), chạy trên Cloudflare Workers |
| Server-side rendering | `hono/jsx` — JSX render thẳng ra HTML, không cần React runtime |
| Database | Cloudflare D1 (SQLite phân tán edge) |
| CSS | TailwindCSS (CDN) + CSS tùy chỉnh (`public/static/styles.css`) |
| Icon | Font Awesome 6.4.0 (CDN) |
| Font | Google Fonts — Inter, Playfair Display |
| Client JS | Vanilla JavaScript, không dùng framework (`public/static/app.js`) |
| Build tool | Vite + `@hono/vite-build/cloudflare-pages` |
| Dev server (sandbox) | `wrangler pages dev` quản lý qua PM2 |
| Deploy | Wrangler CLI → Cloudflare Pages |

## 6. Cấu trúc thư mục

```
webapp/
├── migrations/
│   └── 0001_initial_schema.sql       # Schema D1: orders, order_items, contact_messages
├── public/
│   └── static/
│       ├── app.js                    # Cart, modal, form submit, rate-limit, mobile menu
│       ├── styles.css                # CSS toàn site (gradient theme, modal, timeline...)
│       └── images/                   # 21 hình ảnh gốc (đã tối ưu dung lượng)
├── src/
│   ├── index.tsx                     # Entry point Hono — khai báo toàn bộ route
│   ├── components/
│   │   ├── Layout.tsx                # Layout/Header/Footer chung + hằng số site (SĐT, email...)
│   │   ├── OrderModals.tsx           # Modal giỏ hàng + form đặt hàng (dùng ở /products)
│   │   └── ProductDetailParts.tsx    # QuickOrderButton, PriceBlock... (dùng ở trang chi tiết SP)
│   ├── data/
│   │   └── products.ts               # Nguồn dữ liệu sản phẩm duy nhất (6 sản phẩm, SKU, giá...)
│   ├── pages/
│   │   ├── Home.tsx / About.tsx / Products.tsx / Contact.tsx
│   │   ├── Video.tsx / Privacy.tsx / Thanks.tsx
│   │   └── products/                 # 6 trang chi tiết sản phẩm
│   └── routes/
│       ├── order.ts                  # POST/GET /api/order
│       └── contact.ts                # POST /api/contact
├── ecosystem.config.cjs              # PM2 config cho local dev (wrangler pages dev + D1 local)
├── wrangler.jsonc                    # Cấu hình Cloudflare Pages + D1 binding
├── vite.config.ts
├── package.json
├── DEPLOY.md                         # Hướng dẫn tạo D1 & deploy production
└── CHANGELOG.md                      # Lịch sử thay đổi theo phiên bản
```

## 7. Hướng dẫn sử dụng (người dùng cuối)

1. Vào trang chủ → chọn **"Sản phẩm"** để xem danh mục, hoặc bấm thẳng vào 1 sản phẩm để xem chi tiết
2. **Từ trang danh sách**: chọn số lượng → bấm **"Thêm vào giỏ"** (icon giỏ hàng nổi ở góc màn hình sẽ hiện số lượng)
3. **Từ trang chi tiết sản phẩm**: có thể bấm **"Đặt hàng nhanh"** để đặt riêng sản phẩm đó, không cần qua giỏ hàng
4. Bấm vào icon giỏ hàng để xem lại, sửa số lượng hoặc xoá sản phẩm, sau đó bấm **"Tiến hành đặt hàng"**
5. Điền **Họ tên, Số điện thoại, Địa chỉ** (Email và Ghi chú không bắt buộc) → **Xác nhận đặt hàng**
6. Hệ thống tạo mã đơn hàng và chuyển sang trang cảm ơn — đơn đã được lưu vào hệ thống, đội ngũ HLA FreshFarm sẽ liên hệ xác nhận
7. Mục **"Liên hệ"** dùng để gửi câu hỏi/góp ý trực tiếp

## 8. Chạy dự án ở local (dành cho dev)

```bash
# Cài đặt (chỉ cần chạy 1 lần)
npm install

# Build
npm run build

# Áp dụng migration D1 local (chỉ cần chạy 1 lần, hoặc khi có migration mới)
npx wrangler d1 migrations apply hlafreshfarm-production --local

# Chạy qua PM2 (dùng wrangler pages dev + D1 local)
pm2 start ecosystem.config.cjs

# Kiểm tra
curl http://localhost:3000
pm2 logs --nostream
```

> Chi tiết đầy đủ về tạo D1 production và deploy lên Cloudflare Pages: xem [`DEPLOY.md`](./DEPLOY.md)

## 9. Những phần chưa hoàn thiện / gợi ý phát triển tiếp

- ❌ **Chưa deploy production** — đang chờ chọn phương án triển khai Cloudflare (BYOK hoặc Genspark-hosted), xem [`DEPLOY.md`](./DEPLOY.md)
- ⚠️ `GET /api/order` hiện **chưa có xác thực** — cần thêm cơ chế đăng nhập/API key trước khi public, tránh lộ thông tin khách hàng
- ⚠️ Chưa có trang quản trị (admin dashboard) để xem/xử lý đơn hàng — hiện chỉ có endpoint JSON thô
- ⚠️ Chưa có gửi email/SMS xác nhận đơn hàng tự động cho khách và chủ shop (có thể tích hợp Resend/SendGrid hoặc Zalo OA qua REST API)
- ⚠️ Chưa có thanh toán online (hiện chỉ là đặt hàng, thanh toán khi nhận hàng — COD)
- ⚠️ Chưa có phân trang/tìm kiếm cho `GET /api/order` khi số lượng đơn hàng lớn
- 💡 Có thể thêm rate-limit ở tầng server (hiện chỉ có ở client) để chống spam triệt để hơn
- 💡 Có thể thêm ảnh sản phẩm dạng WebP responsive (`srcset`) để tối ưu tốc độ tải trên di động

## 10. Trạng thái triển khai

| Môi trường | Trạng thái | Ghi chú |
|---|---|---|
| Local (sandbox) | ✅ Hoạt động | Đã build, migrate D1 local, chạy qua PM2, test toàn bộ route + API, kiểm tra console trình duyệt không lỗi |
| Production (Cloudflare Pages) | ❌ Chưa deploy | Chờ chọn phương án deploy — xem [`DEPLOY.md`](./DEPLOY.md) |

**Cập nhật lần cuối**: 2026-07-16
