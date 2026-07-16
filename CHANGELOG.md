# Changelog

Tất cả các thay đổi đáng chú ý của dự án **HLA FreshFarm** được ghi lại tại đây.

Định dạng dựa theo [Keep a Changelog](https://keepachangelog.com/vi/1.0.0/), phiên bản theo [Semantic Versioning](https://semver.org/lang/vi/).

---

## [Chưa phát hành]

### Dự kiến
- Thêm xác thực cho endpoint `GET /api/order` (hiện đang mở công khai)
- Trang quản trị (admin dashboard) xem/xử lý đơn hàng
- Gửi email/thông báo tự động khi có đơn hàng mới
- Deploy chính thức lên Cloudflare Pages production

---

## [1.0.0] — 2026-07-16

### Thêm mới (Added)
- **Khởi tạo dự án full-stack** viết lại từ website tĩnh gốc [hlafreshfarm.com](https://hlafreshfarm.com) trên nền tảng Hono + Cloudflare Pages/Workers
- **9 trang nội dung** được tái tạo đầy đủ:
  - Trang chủ (`/`)
  - Về chúng tôi (`/about`) — câu chuyện thương hiệu, hành trình 6 giai đoạn, timeline 4 cột mốc
  - Danh sách sản phẩm (`/products`) — lọc theo nhóm, thêm vào giỏ
  - Liên hệ (`/contact`)
  - Video giới thiệu (`/video`)
  - Chính sách bảo mật (`/chinh-sach-bao-mat`)
  - Trang cảm ơn (`/thanks`)
- **6 trang chi tiết sản phẩm**, mỗi trang có theme màu riêng:
  - Nhang Vetiver (`/products/nhang-vetiver`)
  - Nụ Vetiver (`/products/nu-vetiver`)
  - Nụ Thảo Mộc (`/products/nu-thao-moc`)
  - Nụ Trầm (`/products/nu-tram`)
  - Hồng Treo Gió (`/products/hong-treo-gio`)
  - Khoai Deo Quảng Bình (`/products/khoai-deo-quang-binh`)
- **Backend thật với Cloudflare D1**:
  - Schema D1: bảng `orders`, `order_items`, `contact_messages` (migration `0001_initial_schema.sql`)
  - `POST /api/order` — nhận & lưu đơn hàng thật, validate server-side (SĐT, email), sinh mã đơn `HLA-YYYYMMDD-HHMMSS-RRR`
  - `GET /api/order` — liệt kê 50 đơn hàng gần nhất
  - `POST /api/contact` — nhận & lưu tin nhắn liên hệ
  - Thay thế hoàn toàn API giả của bản gốc (từng gọi tới domain không tồn tại `api.hlafreshfarm.com`)
- **Giỏ hàng & UX đặt hàng** (port từ bản gốc, giữ nguyên hành vi):
  - Giỏ hàng lưu tại `localStorage` (`hla_cart`), badge số lượng nổi
  - Modal giỏ hàng (xem/sửa số lượng/xoá) và modal đặt hàng nhanh (quick order) trên trang chi tiết sản phẩm
  - Rate-limit chống spam (tối đa 5 đơn/giờ, `localStorage` key `hla_order_history`)
  - Honeypot field ẩn chống bot trên form đặt hàng và form liên hệ
- **Dữ liệu sản phẩm tập trung**: `src/data/products.ts` — nguồn dữ liệu duy nhất cho 6 sản phẩm (SKU, giá gốc/giá sale, hình ảnh, đặc điểm)
- **Component chia sẻ**: `Layout`, `Header`, `Footer`, `OrderModals`, `ProductDetailParts` (QuickOrderButton, PriceBlock, ProductToastAndSpinner, QuickOrderFormModal)
- **CSS & JS toàn site**: `public/static/styles.css` (~14KB, port toàn bộ style gốc kèm gradient theme riêng từng sản phẩm), `public/static/app.js` (~13.7KB, cart/modal/form/rate-limit/mobile-menu)
- **22 hình ảnh gốc** được tải về và tối ưu, đặt tại `public/static/images/`
- **Tài liệu dự án**: `README.md` (tổng quan, route, kiến trúc dữ liệu, hướng dẫn sử dụng), `DEPLOY.md` (hướng dẫn tạo D1 & deploy Cloudflare Pages), `CHANGELOG.md` (file này)
- **Cấu hình hạ tầng**: `wrangler.jsonc` (D1 binding), `ecosystem.config.cjs` (PM2 config cho local dev với `wrangler pages dev --d1 --local`)
- SEO: meta tags, Open Graph, Twitter Card, canonical link riêng cho từng trang (giữ đúng theo bản gốc)

### Thay đổi (Changed)
- Chuyển toàn bộ render trang từ HTML tĩnh sang server-side JSX (`hono/jsx`) qua `c.html()`
- Xoá bỏ API đặt hàng giả (client-side only, trỏ tới domain không tồn tại) — thay bằng API thật có persistence

### Xoá bỏ (Removed)
- `src/renderer.tsx` (renderer mặc định của template Hono, không còn cần thiết vì các trang tự render qua `c.html()`)
- `public/static/style.css` (file CSS mẫu mặc định còn sót lại từ template khởi tạo dự án, không được sử dụng)

### Đã kiểm tra (Verified)
- `npm run build` — thành công, `dist/_worker.js` ~140KB (gzip ~36KB)
- Migration D1 local — áp dụng thành công, tạo đủ 3 bảng
- PM2 + `wrangler pages dev --local` — chạy ổn định trên port 3000
- Toàn bộ 13 route trang trả về HTTP 200
- `POST /api/order` và `POST /api/contact` — lưu đúng dữ liệu vào D1 local (xác nhận qua `wrangler d1 execute`)
- Kiểm tra console trình duyệt (Playwright) trên `/products` và `/products/nhang-vetiver` — không có lỗi JavaScript runtime

---

## Quy ước versioning

- **MAJOR** (x.0.0): Thay đổi kiến trúc lớn, breaking change về API/schema dữ liệu
- **MINOR** (0.x.0): Thêm tính năng mới, thêm trang mới, không ảnh hưởng ngược
- **PATCH** (0.0.x): Sửa lỗi, tối ưu nhỏ, cập nhật nội dung/hình ảnh
