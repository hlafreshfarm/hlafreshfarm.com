# HLA FreshFarm — Full-Stack Website

## Project Overview
- **Name**: HLA FreshFarm
- **Goal**: Chuyển đổi website tĩnh gốc [hlafreshfarm.com](https://hlafreshfarm.com) (HTML/JS thuần, API đặt hàng giả/không tồn tại) thành một ứng dụng **full-stack thực sự** trên Cloudflare Pages + Workers, giữ nguyên toàn bộ nội dung, hình ảnh, thiết kế và trải nghiệm người dùng gốc, đồng thời bổ sung backend thật với lưu trữ dữ liệu bền vững (Cloudflare D1).
- **Ngành hàng**: Nông sản sạch Quảng Bình / Quảng Trị — Nhang & nụ hương thảo mộc từ cỏ Vetiver, trầm hương, thảo mộc; Hồng treo gió; Khoai deo Quảng Bình.

## Tính năng đã hoàn thành
- ✅ Trang chủ, Về chúng tôi, Sản phẩm, Liên hệ, Video giới thiệu, Chính sách bảo mật, Cảm ơn (Thanks) — 7 trang chính
- ✅ 6 trang chi tiết sản phẩm (Nhang Vetiver, Nụ Vetiver, Nụ Thảo Mộc, Nụ Trầm, Hồng Treo Gió, Khoai Deo Quảng Bình) với nội dung đầy đủ: thành phần, công dụng, bảng so sánh, đánh giá khách hàng, hướng dẫn sử dụng
- ✅ Giỏ hàng phía client (localStorage), badge số lượng, modal giỏ hàng, modal đặt hàng nhanh (quick order) trên từng trang sản phẩm
- ✅ Form đặt hàng (`/api/order`) và form liên hệ (`/api/contact`) — **có backend thật**, lưu vào Cloudflare D1 (KHÔNG còn là API giả như bản gốc)
- ✅ Rate-limit chống spam đặt hàng (tối đa 5 đơn/giờ, theo dõi qua localStorage), honeypot field chống bot trên cả 2 form
- ✅ Validate số điện thoại, email ở cả client và server
- ✅ SEO: meta tags, Open Graph, Twitter Card, canonical link cho từng trang
- ✅ Responsive design, menu mobile, giữ đúng theme màu/gradient riêng cho từng sản phẩm
- ✅ Toàn bộ 22 hình ảnh gốc đã được tải về và tối ưu (ảnh 6.3MB được nén xuống 264KB)

## Danh sách route (Entry URIs)

### Trang (HTML)
| Path | Mô tả |
|---|---|
| `GET /` | Trang chủ |
| `GET /about` | Về chúng tôi / câu chuyện thương hiệu |
| `GET /products` | Danh sách sản phẩm (có filter theo nhóm: tất cả / hương / thực phẩm) |
| `GET /products/nhang-vetiver` | Chi tiết: Nhang Vetiver |
| `GET /products/nu-vetiver` | Chi tiết: Nụ Vetiver |
| `GET /products/nu-thao-moc` | Chi tiết: Nụ Thảo Mộc |
| `GET /products/nu-tram` | Chi tiết: Nụ Trầm |
| `GET /products/hong-treo-gio` | Chi tiết: Hồng Treo Gió |
| `GET /products/khoai-deo-quang-binh` | Chi tiết: Khoai Deo Quảng Bình |
| `GET /contact` | Liên hệ |
| `GET /video` | Video giới thiệu + thư viện ảnh |
| `GET /chinh-sach-bao-mat` | Chính sách bảo mật |
| `GET /thanks?order_id=...` | Trang cảm ơn sau khi đặt hàng thành công |

### API (JSON)
| Method & Path | Mô tả | Body |
|---|---|---|
| `POST /api/order` | Tạo đơn hàng mới (lưu vào bảng `orders` + `order_items`) | `{ order: { order_code?, customer_name, phone, email?, address, note?, total_quantity, total_amount, source? }, items: [{ sku, product_name, price, quantity, subtotal }] }` |
| `GET /api/order` | Danh sách 50 đơn hàng mới nhất (endpoint quản trị cơ bản, **chưa có xác thực**) | — |
| `POST /api/contact` | Gửi liên hệ (lưu vào bảng `contact_messages`) | `{ name, phone?, email?, subject?, message }` |

## Kiến trúc dữ liệu
- **Storage**: Cloudflare D1 (SQLite phân tán toàn cầu), binding `DB`
- **Bảng dữ liệu**:
  - `orders` — id, order_code (UNIQUE), customer_name, phone, email, address, note, total_quantity, total_amount, source, status, created_at
  - `order_items` — id, order_id (FK → orders.id), sku, product_name, price, quantity, subtotal
  - `contact_messages` — id, name, phone, email, subject, message, created_at
- **Migration**: `migrations/0001_initial_schema.sql` (kèm index trên `orders.created_at`, `orders.phone`, `order_items.order_id`)
- **Data flow**: Người dùng thêm sản phẩm vào giỏ (localStorage) → điền form đặt hàng → JS gửi POST `/api/order` → Hono route validate → ghi vào D1 (insert `orders` rồi batch-insert `order_items`) → trả về `order_id` → redirect sang `/thanks`

## Hướng dẫn sử dụng
1. Truy cập trang chủ, chọn "Sản phẩm" để xem danh mục hoặc bấm vào từng sản phẩm để xem chi tiết
2. Trên trang danh sách: chọn số lượng và bấm "Thêm vào giỏ" — sản phẩm sẽ được lưu vào giỏ hàng (biểu tượng giỏ hàng nổi ở góc màn hình)
3. Trên trang chi tiết sản phẩm: có thể "Đặt hàng nhanh" ngay tại đó (chỉ đặt riêng sản phẩm này)
4. Bấm vào giỏ hàng để xem lại, điều chỉnh số lượng, sau đó "Tiến hành đặt hàng"
5. Điền thông tin: họ tên, số điện thoại, địa chỉ (email và ghi chú không bắt buộc) → Xác nhận đặt hàng
6. Hệ thống sẽ tạo mã đơn hàng và chuyển đến trang cảm ơn
7. Trang "Liên hệ" dùng để gửi câu hỏi/góp ý trực tiếp cho HLA FreshFarm

## Công nghệ sử dụng
- **Backend**: Hono (TypeScript) trên Cloudflare Workers
- **Frontend**: Server-rendered JSX (hono/jsx) + TailwindCSS (CDN) + Font Awesome 6.4.0 (CDN) + vanilla JS (`public/static/app.js`)
- **Database**: Cloudflare D1 (SQLite)
- **Build**: Vite + `@hono/vite-build/cloudflare-pages`
- **Local dev**: Wrangler `pages dev` + PM2

## Trạng thái triển khai (Deployment)
- **Local dev**: ✅ Đã build, migrate D1 local, chạy qua PM2, kiểm tra toàn bộ 13 route (HTTP 200), API order/contact đã test và xác nhận ghi đúng vào D1 local, kiểm tra console trình duyệt không lỗi JS
- **Production**: ❌ Chưa deploy — đang chờ người dùng chọn phương án triển khai Cloudflare (dùng tài khoản Cloudflare riêng hoặc dùng hạ tầng do Genspark quản lý) trước khi tạo D1 production và deploy
- **Cập nhật lần cuối**: 2026-07-16
