# HLA FreshFarm — Website Bán Hàng (Full-Stack E-commerce)

Website chính thức của **HLA FreshFarm** — thương hiệu nông sản sạch từ Quảng Bình / Quảng Trị, chuyên về nhang & nụ hương thảo mộc từ cỏ Vetiver, trầm hương, cùng các sản phẩm nông sản: hồng treo gió, khoai deo Quảng Bình.

Dự án bắt đầu là bản **viết lại full-stack** từ website tĩnh gốc [hlafreshfarm.com](https://hlafreshfarm.com), sau đó được **nâng cấp thành website bán hàng đầy đủ** theo PRD "HLA FreshFarm - Website Bán Hàng": thêm luồng đặt hàng với lựa chọn phương thức thanh toán (COD / chuyển khoản), và một **trang quản trị (admin panel)** để quản lý đơn hàng, sản phẩm, với phân quyền Admin/Nhân viên. Toàn bộ nội dung, hình ảnh, thiết kế các trang gốc (Trang chủ, Giới thiệu, Video, Chính sách bảo mật...) được **giữ nguyên vẹn**.

---

## 1. Mục tiêu dự án

- Tái tạo 100% nội dung & giao diện của website gốc trên kiến trúc hiện đại: Hono + Cloudflare Workers/Pages
- Cho phép khách hàng **mua hàng không cần tài khoản** (guest checkout), chọn phương thức thanh toán COD hoặc chuyển khoản ngân hàng
- Cung cấp **trang quản trị nội bộ** cho Admin (toàn quyền, gồm CRUD sản phẩm + xem báo cáo doanh thu) và Nhân viên (chỉ xem/cập nhật trạng thái đơn hàng)
- Toàn bộ dữ liệu sản phẩm, danh mục, đơn hàng, tài khoản quản trị được lưu bền vững trên Cloudflare D1 — không có dữ liệu tĩnh/giả trong code
- Sẵn sàng triển khai production trên Cloudflare Pages với chi phí vận hành tối thiểu (edge, serverless)

## 2. Tính năng đã hoàn thành

### Giao diện / Nội dung (giữ nguyên từ bản gốc)
- ✅ Trang chủ (`/`), Về chúng tôi (`/about`), Video giới thiệu (`/video`), Chính sách bảo mật (`/chinh-sach-bao-mat`), Liên hệ (`/contact`)
- ✅ Danh sách sản phẩm (`/products`) và 6 trang chi tiết sản phẩm — **nay lấy dữ liệu (giá, tồn tại, mô tả) trực tiếp từ Cloudflare D1** thay vì file tĩnh
- ✅ Menu điều hướng sản phẩm (header) cũng lấy động từ D1 (`navProducts`)
- ✅ SEO, responsive, mobile menu — không đổi
- ✅ **Giao diện trang `/products` đồng bộ chính xác theo file thiết kế mẫu `products.html` (v2.5.1)**: badge/icon riêng theo từng sản phẩm, hero có ảnh nền + overlay + 2 nút CTA, bộ lọc danh mục có icon, mỗi thẻ sản phẩm có 2 nút "Chi tiết"/"Mua ngay", khối CTA cuối trang có nút "ĐẶT HÀNG NGAY", nút giỏ hàng chuyển vào Header (hiển thị trên toàn site) — xem chi tiết `CHANGELOG.md`
- ✅ **Giao diện trang `/about` đồng bộ chính xác theo file thiết kế mẫu `about.html` (v2.5.2)**: hero gộp với đoạn mở đầu, 6 chặng hành trình dạng ảnh + chữ 2 cột xen kẽ, khối "3 KHÔNG" ở dòng thời gian, lưới 3 icon Tầm nhìn, section Thông điệp kết riêng, khối CTA cuối trang có 2 nút "Đặt Hàng Ngay"/"Gọi Tư Vấn" — xem chi tiết `CHANGELOG.md`
- ✅ **Giao diện trang `/contact` đồng bộ chính xác theo file thiết kế mẫu `contact.html` (v2.5.3)**: breadcrumb, dải pill hero, section trích dẫn mở đầu, lưới 3 thẻ "Bạn Muốn Liên Hệ Về Điều Gì?", form liên hệ tách section riêng (ảnh + trích dẫn bên cạnh), lưới 3 thẻ "Liên Hệ Trực Tiếp", section bản đồ Google Maps embed, section "Chúng Tôi Là Ai?", khối CTA "Lời Mời Đồng Hành" có 2 nút — xem chi tiết `CHANGELOG.md`
- ✅ **Trang chi tiết sản phẩm `/products/nhang-vetiver` thiết kế lại theo file marketing tham chiếu `nhang-vetiver.html` (v2.8.0)**: mở rộng từ 8 lên 12 khối, giữ nguyên bố cục/màu sắc/typography gốc, thêm banner quy trình sản xuất 5 bước, khối "6 Bước Thanh Tẩy Năng Lượng Nhà Cửa Với Nhang Vetiver" (3 giai đoạn × HTML/CSS thuần, không nhúng ảnh ngoài), khối phong thủy "Vetiver & Năng Lượng Đất", ô "Xuất Xứ Rõ Ràng" highlight, khối "Cam Kết Từ HLA FreshFarm", và FAQ accordion dùng `<details>/<summary>` thuần (không JS) — dùng lại 3 ảnh thật đã có sẵn (`Re-vetiver.webp`, `Vetiver-nang-luong.jpg`, `cach-dung-Vetiver.jpg`) — xem chi tiết `CHANGELOG.md`
- ✅ **Trang chi tiết sản phẩm `/products/nu-vetiver` thiết kế lại theo file marketing tham chiếu `nu-vetiver.html` (v2.9.0)**: mở rộng từ 7 lên 11 khối, dùng chủ đề màu nâu đất riêng (`#8b6f47`/`#5a4a3a`, class `theme-nuvetiver`, CSS mới `.gradient-earth`/`.badge-earth`) khác màu xanh của trang Nhang Vetiver, tái sử dụng khối phong thủy "Vetiver & Năng Lượng Đất" (chung nguyên liệu), khối "Thời Gian Cháy & Cách Dùng" riêng cho dạng nụ (20-30 phút/nụ), khối "Cam Kết Từ HLA FreshFarm" và FAQ 6 câu (có câu hỏi phân biệt Nụ/Nhang) — dùng lại 4 ảnh thật đã có sẵn (`Nu-vetiver-alt.jpg`, `Re-vetiver.webp`, `cach-dung-Vetiver.jpg`, `Vetiver-nang-luong.jpg`), không thêm nội dung/ảnh ngoài ngành hàng — xem chi tiết `CHANGELOG.md`
- ✅ **Trang chi tiết sản phẩm `/products/nu-thao-moc` thiết kế lại theo file marketing tham chiếu `nu-thao-moc.html` (v2.10.0)**: mở rộng từ 7 lên 13 khối, dùng chủ đề màu xanh thảo mộc (`#7fb069`/`#5d8c4b`, class `theme-thaomoc`, tái sử dụng `.gradient-herbal` có sẵn, CSS mới chỉ `.badge-warm` cho màu nhấn ấm `#d4a574`), thêm khối "Thời Gian Cháy & Cách Dùng", "Giá Trị Phong Thủy & Tinh Thần", "Thành Phần & Cam Kết Chất Lượng", "Thông Tin Sản Phẩm", "Phù Hợp Làm Quà Tặng" (thay ảnh stock bằng value-card icon), khối "Cam Kết Từ HLA FreshFarm" và FAQ 6 câu — dùng lại 4 ảnh thật đã có sẵn (`Nu-thao-moc.webp`, `thien-dinh-voi-tram-huong.webp`, `Nu-tram-bg.webp`, `nu-tram-huong-thien.webp`), loại bỏ hoàn toàn ảnh stock ngoài thương hiệu trong tài liệu tham chiếu — xem chi tiết `CHANGELOG.md`
- ✅ **Trang chi tiết sản phẩm `/products/nu-tram` thiết kế lại theo file marketing tham chiếu `nu-tram.html` (v2.11.0)**: mở rộng từ 6 lên 17 khối, dùng chủ đề màu vàng ấm/nâu (`#c9a76b`/`#9d7f4d`, class `theme-nutram`, tái sử dụng `.gradient-incense` có sẵn, CSS mới chỉ `.badge-incense` cho màu nhấn vàng ấm khác `.badge-warm`/`.badge-earth` đã dùng), thêm khối "Nguồn Gốc & Chất Liệu" (93% bột trầm/7% keo bời lời), "Thời Gian & Cách Dùng", CTA "Liên Hệ Đặt Số Lượng Lớn", "Giá Trị Phong Thủy", "Thành Phần & Cam Kết", "Thông Tin Sản Phẩm", "Phù Hợp Làm Quà Tặng" (thay 3 ảnh stock Unsplash bằng icon value-card), khối "Cam Kết Từ HLA FreshFarm" và FAQ 6 câu, đổi số điện thoại về hằng số chung `SITE_PHONE`/`SITE_PHONE_LINK` — dùng lại 4 ảnh thật đã có sẵn (`Nu-tram-bg.webp`, `nu-tram-huong-thien.webp`, `phong-thuy-tram-huong.webp`, `thien-dinh-voi-tram-huong.webp`), loại bỏ hoàn toàn ảnh không thuộc ngành hàng trong bộ ảnh người dùng tải lên — xem chi tiết `CHANGELOG.md`
- ✅ **Trang chi tiết sản phẩm `/products/hong-treo-gio` thiết kế lại theo file marketing tham chiếu `hong-treo-gio.html` (v2.12.0)**: mở rộng từ 8 lên 16 khối, dùng chủ đề màu cam riêng (`#ff7a50`/`#ff5722`, class `theme-hongtreogio`, tái sử dụng `.gradient-orange` có sẵn, CSS mới chỉ `.badge-orange`), tái sử dụng `.process-step-box`/`.process-step-icon` cho quy trình 5 bước (Tuyển Chọn/Gọt Vỏ/Phơi Gió/Massage/Hoàn Thành) thay vì tạo class mới, thêm khối "Nguồn Gốc", "Dinh Dưỡng", "Thành Phần & Cam Kết", "Hướng Dẫn Sử Dụng & Bảo Quản", "Thông Tin Sản Phẩm" (4 cột), CTA "Liên Hệ Đặt Số Lượng Lớn", "Phù Hợp Làm Quà Biếu", khối "Cam Kết Từ HLA FreshFarm" và FAQ 6 câu, đổi số điện thoại về hằng số chung `SITE_PHONE`/`SITE_PHONE_LINK` — khác các trang trước, **giữ lại** 3 ảnh gallery quà biếu của tài liệu tham chiếu (`hop-qua.webp`, `qua-tang-nguoi-lon-tuoi.webp`, `qua-tang-suc-khoe-tinh-te.webp`) vì đây là brand asset thật đã có sẵn, không phải ảnh stock — dùng lại 6 ảnh thật đã có sẵn (`hong-treo-gio-bg.webp`, `hong-treo-gio1.webp`, `hong-treo-gio-da-lat.webp` + 3 ảnh quà biếu trên), không tải ảnh mới — xem chi tiết `CHANGELOG.md`
- ✅ **Trang chi tiết sản phẩm `/products/khoai-deo-quang-binh` thiết kế lại theo file marketing tham chiếu `khoai-deo-quang-binh.html` (v2.13.0)**: mở rộng từ 8 lên 14 khối, dùng chủ đề màu hổ phách riêng (`#f59e0b`/`#d97706`, class `theme-khoaideoqb`, tái sử dụng `.gradient-khoai` có sẵn, CSS mới chỉ `.badge-khoai`), thêm khối "Khoai Deo Là Gì?", "Nguồn Gốc" (2 cột chữ + ảnh), "Quy Trình Làm" 6 bước (tái sử dụng `.process-step-box`/`.process-step-icon`), "Mùi Vị & Cảm Nhận" (nền tối `.gradient-bg`), "Cách Dùng & Bảo Quản", "Đối Tượng Sử Dụng" (6 thẻ icon), "Thông Tin Sản Phẩm & Giá", CTA "Liên Hệ Đặt Số Lượng Lớn", "Phù Hợp Làm Quà Tặng" (thay ảnh bao bì thương hiệu khác bằng value-card icon), khối "Cam Kết Từ HLA FreshFarm" và FAQ 6 câu, dùng hằng số chung `SITE_PHONE`/`SITE_PHONE_LINK` — **loại bỏ hoàn toàn** 2 ảnh bao bì mang thương hiệu bên thứ ba trong bộ ảnh người dùng tải lên ("Khoai Deo QB" kèm Facebook/SĐT riêng, "Khoai Gieo" Linh Hương/OCOP) vì không phải brand asset của HLA FreshFarm, thay bằng icon/value-card — dùng lại 2 ảnh thật đã có sẵn (`khoai-deo-quang-binh-gb.webp`, `khoai-deo-quang-binh.webp`), không tải ảnh mới — xem chi tiết `CHANGELOG.md`

### Giỏ hàng & Đặt hàng (khách/guest — không cần đăng nhập)
- ✅ Giỏ hàng lưu tại `localStorage` (`hla_cart`), badge số lượng nổi trên toàn site
- ✅ Modal giỏ hàng và modal đặt hàng nhanh (quick order) trên trang chi tiết sản phẩm
- ✅ **Lựa chọn phương thức thanh toán khi đặt hàng**: danh sách phương thức lấy **động từ Cloudflare D1** (bảng `payment_methods`, quản lý qua `/admin/phuong-thuc-thanh-toan` — xem v2.5.0), không còn hard-code chỉ 2 lựa chọn COD/Chuyển khoản như trước — component chia sẻ `PaymentMethodFields` render tự động theo số lượng/tên/icon phương thức Admin đã cấu hình
- ✅ Trang cảm ơn (`/thanks`) hiển thị **thông tin chuyển khoản** (ngân hàng, số tài khoản, tên chủ tài khoản — lấy động từ D1, không hard-code, nội dung CK = mã đơn) khi khách chọn phương thức có bật "hiển thị thông tin chuyển khoản"; hiển thị thông báo COD khi khách chọn phương thức khác
- ✅ Rate-limit chống spam (tối đa 5 đơn/giờ), honeypot field, validate SĐT/email ở cả client và server

### Trang quản trị (`/admin`) — yêu cầu đăng nhập
- ✅ Đăng nhập (`/dang-nhap`) / Đăng xuất (`/dang-xuat`) — xác thực bằng **mật khẩu hash PBKDF2-SHA256** (100.000 vòng lặp, Web Crypto API), session lưu trong D1 (bảng `sessions`), cookie `HttpOnly + Secure + SameSite=Lax`, hết hạn sau 7 ngày
- ✅ **2 vai trò (role)**:
  - **`admin`**: toàn quyền — dashboard đầy đủ (kèm doanh thu), quản lý đơn hàng, **CRUD sản phẩm** (thêm/sửa/xoá/ẩn-hiện)
  - **`staff`**: chỉ xem dashboard (không thấy doanh thu), xem & cập nhật trạng thái đơn hàng — **không được** truy cập trang quản lý sản phẩm (chặn ở middleware, trả 403)
- ✅ **Dashboard (`/admin`) — thiết kế mới "Fresh Organic Modern" (v2.4.1)**: giao diện chuyên nghiệp hơn theo mockup tham khảo, toàn bộ số liệu lấy trực tiếp từ D1 (không hard-code)
  - **4 thẻ KPI** kèm icon màu + % thay đổi so với hôm qua: Doanh thu hôm nay (chỉ admin), Đơn hàng hôm nay, Khách hàng mới (dựa trên số điện thoại lần đầu xuất hiện), Sản phẩm sắp hết hàng
  - **Biểu đồ doanh thu 7 ngày qua** (Chart.js, line chart) — đọc từ chuỗi doanh thu theo ngày trong D1
  - **Đơn hàng mới nhất** (5 đơn gần nhất) — hiển thị dạng danh sách với pill trạng thái màu (Mới/Đang xử lý/Đang giao/Đã giao/Đã hủy) và thời gian tương đối ("2 giờ trước"...)
  - **Sản phẩm bán chạy** — bảng kèm ảnh, danh mục, số lượng đã bán, doanh thu
  - **Sản phẩm sắp hết hàng** — bảng kèm ảnh, tồn kho hiện tại, ngưỡng tối thiểu, pill trạng thái (Sắp hết/Thấp/Đủ hàng) — dựa trên 2 cột mới `stock_quantity`, `stock_min` thêm vào bảng `products`
  - Sidebar/Header dùng chung (`AdminLayout.tsx`) cũng được thiết kế lại: sidebar nền trắng + accent xanh lá, header có avatar + vai trò, chuông thông báo có badge số đơn mới, responsive rút gọn thành menu ẩn/hiện trên mobile
- ✅ **Module Đơn hàng (`/admin/don-hang`) thiết kế lại hoàn toàn theo ảnh giao diện tham chiếu (v2.5.4)** — phong cách SaaS Admin Dashboard hiện đại, đồng nhất thương hiệu HLA FreshFarm:
  - **Thanh tab lọc trạng thái** (Tất cả/Mới/Đang xử lý/Đang giao/Đã giao/Đã hủy) kèm số lượng thật, cùng 2 nút **"Tạo đơn hàng"** và **"Xuất Excel"**
  - **6 thẻ KPI** (Tổng đơn hàng, Đơn hàng hôm nay, Đơn hàng hôm qua, Đơn hàng tháng này, Doanh thu tháng này, Đơn đang xử lý) — số liệu thật từ D1, kèm % thay đổi so với kỳ trước
  - **Bảng đơn hàng** đủ 8 cột (checkbox, Mã đơn hàng, Khách hàng, Ngày đặt, Tổng tiền, Thanh toán, Trạng thái, Thao tác) kèm **phân trang thật**
  - **Sidebar phải 3 thẻ**: Bộ lọc (tìm khách hàng, phương thức thanh toán, khoảng ngày), Tổng quan doanh thu (tổng/đã thanh toán/chưa thanh toán/giá trị đơn TB), Hỗ trợ (gọi hotline)
  - **Tạo đơn hàng thủ công** (`/admin/don-hang/tao-moi`) — cho đơn nhận qua điện thoại/tại quầy, gắn `source='admin'` để phân biệt với đơn khách tự đặt (`source='website'`)
  - **Trang chi tiết đơn hàng** (`/admin/don-hang/:id`) — xem đầy đủ thông tin + sản phẩm + **cập nhật trạng thái ngay tại trang chi tiết**, có nút gọi điện khách hàng và link tới hồ sơ khách hàng
  - **Xuất Excel/CSV** (`/admin/don-hang/xuat-file`, giữ nguyên bộ lọc, UTF-8 BOM cho Excel hiển thị đúng tiếng Việt)
  - Bộ lọc "Kênh đặt hàng" (Website/Tại quầy) dùng cột `source` có sẵn; trạng thái thanh toán được suy luận từ `payment_method` (khác `cod` = đã thanh toán) — xem chi tiết `CHANGELOG.md`
- ✅ **Module Sản phẩm (`/admin/san-pham`, chỉ admin) thiết kế lại hoàn toàn theo ảnh giao diện tham chiếu (v2.5.5)** — phong cách SaaS Admin Dashboard hiện đại, đồng nhất thương hiệu HLA FreshFarm:
  - **Toolbar**: nút **"Thêm sản phẩm"**, **"Nhập Excel"** (chọn file CSV, tự động submit), **"Xuất Excel"** (giữ nguyên bộ lọc), ô lọc theo danh mục và ô tìm kiếm (tên/SKU)
  - **5 thẻ KPI** — Tổng sản phẩm, Đang bán, Hết hàng, Sắp hết hàng, Giá trị tồn kho — số liệu thật từ D1 (6 sản phẩm/3 danh mục thật của HLA FreshFarm, không phải 256 sản phẩm/4 danh mục giả như ảnh tham khảo); do sản phẩm không có dữ liệu lịch sử để so sánh theo kỳ (khác Đơn hàng), mỗi thẻ hiện **ghi chú mô tả trung lập thay cho % thay đổi giả** (ví dụ "Còn đủ hàng, đang hiển thị", "Cần nhập hàng ngay")
  - **Bảng sản phẩm** đủ 8 cột (checkbox, Sản phẩm kèm ảnh + SKU, Danh mục, Giá bán, Tồn kho, Đã bán, Trạng thái, Thao tác) kèm **phân trang thật** — trạng thái suy ra tự động theo quy tắc rõ ràng: **Đang ẩn** (`is_active=0`) → **Hết hàng** (`stock_quantity<=0`) → **Sắp hết** (`stock_quantity<=stock_min`) → còn lại là **Đang bán**
  - **Sidebar phải 2 thẻ**: **"Bộ lọc"** (danh mục, trạng thái, khoảng giá, tìm kiếm), **"Thống kê danh mục"** — biểu đồ tròn (donut, Chart.js) + chú giải tỉ lệ % sản phẩm theo từng danh mục thật
  - **Nhập Excel/CSV** (`/admin/san-pham/nhap-file`) — cập nhật **giá gốc/giá bán/tồn kho/tồn kho tối thiểu** cho sản phẩm đã có sẵn, khớp theo **SKU**; dòng SKU không khớp bị báo lỗi rõ ràng, **không tạo sản phẩm mới** từ file nhập (tránh dữ liệu rác/thiếu trường bắt buộc như tên, danh mục, ảnh...)
  - **Xuất Excel/CSV** (`/admin/san-pham/xuat-file`, giữ nguyên bộ lọc, UTF-8 BOM cho Excel hiển thị đúng tiếng Việt)
- ✅ **Module Danh mục** (`/admin/danh-muc`, chỉ admin — **v2.5.6**) — xây mới hoàn toàn theo ảnh giao diện tham chiếu, phong cách SaaS Admin Dashboard hiện đại, đồng nhất thương hiệu HLA FreshFarm:
  - **Page header riêng** (tiêu đề + phụ đề + nút **"+ Thêm danh mục"**), **thanh lọc** (trạng thái Đang hiển thị/Ẩn, tìm kiếm tên danh mục)
  - **Bảng 5 cột**: Danh mục (icon tròn màu theo bảng 10 màu tuần hoàn + tên + slug), Mô tả, Số sản phẩm, Trạng thái (badge Đang hiển thị/Ẩn), Thao tác (sửa/ẩn-hiện/xoá)
  - **Sidebar phải 3 thẻ**: **"Tổng quan danh mục"** (tổng/đang hiển thị/ẩn, số liệu thật từ D1), **"Danh mục phổ biến"** (top danh mục theo số sản phẩm), **"Ghi chú"** (hướng dẫn dùng trường "Thứ tự hiển thị" để sắp xếp)
  - Chỉ hiển thị **3 danh mục thật** của HLA FreshFarm (Nhang Thơm, Nụ Hương Thảo Mộc, Đặc Sản Quê) — không dùng 10 danh mục giả trong ảnh tham khảo; chân trang phân trang được đơn giản hoá (1 trang tĩnh) do quy mô dữ liệu thật luôn nhỏ
  - **Bảo vệ xoá theo số lượng sản phẩm**: chặn xoá hẳn (không redirect, hiện lỗi ngay trên trang) nếu danh mục còn sản phẩm (`products.category_id` không có `ON DELETE CASCADE`); nút xoá trên UI cũng bị `disabled` sẵn khi còn sản phẩm
  - **Ẩn danh mục lan truyền ẩn cả sản phẩm bên trong trên trang công khai `/products`** (dù sản phẩm bản thân vẫn đang bật) — cả nút lọc danh mục và sản phẩm thuộc danh mục bị ẩn đều biến mất khỏi trang cho khách xem
  - Mục menu **"Danh mục"** được thêm vào sidebar Admin (`AdminLayout.tsx`, icon `fa-sitemap`, đặt giữa "Sản phẩm" và "Khách hàng")
- ✅ **Module Kho hàng** (`/admin/kho-hang`, chỉ admin — **v2.5.7**) — xây mới hoàn toàn theo ảnh giao diện tham chiếu "Kho hàng", phong cách SaaS Admin Dashboard hiện đại, đồng nhất thương hiệu HLA FreshFarm; **thích ứng theo dữ liệu thật** vì HLA FreshFarm chỉ có **1 kho lưu trữ thật duy nhất** (không phải mô hình nhiều kho Kho chính/mát/phụ như ảnh mẫu):
  - **Thanh tab** (Tồn kho/Nhập kho/Xuất kho/Kiểm kho) — bỏ tab "Chuyển kho" trong ảnh mẫu (không có ý nghĩa với 1 kho), thay bằng **"Kiểm kho"** (đối soát số liệu thực tế)
  - **5 thẻ KPI**: Tổng giá trị tồn kho, Tổng số lượng tồn, Sản phẩm sắp hết, Sản phẩm hết hàng, **Sản phẩm theo dõi** (thay cho thẻ "Kho hàng: 4" giả trong ảnh mẫu, vì chỉ có 1 kho)
  - **Bảng tồn kho** 9 cột (Sản phẩm kèm ảnh + SKU, Danh mục, Tồn kho, Đơn vị, Giá vốn TB, Giá trị tồn, Trạng thái, Thao tác) — **bỏ cột "Kho"** trong ảnh mẫu (không cần thiết với 1 kho); trạng thái dùng **mức tồn kho `du_hang`/`sap_het`/`het_hang`** (chỉ dựa trên tồn kho so với ngưỡng tối thiểu — **khác** với trạng thái hiển thị `dang_ban`/`an`... của module Sản phẩm vốn còn phụ thuềc cờ `is_active`)
  - **Sidebar phải 3 thẻ**: **"Tồn kho theo danh mục"** (biểu đồ tròn donut + chi tiết theo **3 danh mục thật**, thay cho donut theo kho ảo trong ảnh mẫu), **"Sản phẩm sắp hết"** (top 5 sản phẩm gần ngưỡng tối thiểu nhất), **"Giao dịch kho gần đây"** (5 giao dịch mới nhất, icon màu theo loại)
  - **Sổ giao dịch kho (`stock_transactions`, migration mới)** — thêm khả năng **truy vết lịch sử nhập/xuất/kiểm kho** mà dữ liệu gốc (chỉ có 2 cột `stock_quantity`/`stock_min`) chưa từng có: mỗi giao dịch lưu số lượng thay đổi (dấu +/-), tồn kho trước/sau, ghi chú, người thực hiện — cập nhật **đồng thời và nguyên tử** (`db.batch()`) với `products.stock_quantity` để không bao giờ lệch số liệu
  - **3 loại giao dịch**: **Nhập kho** (`nhap`, cộng vào tồn kho), **Xuất kho** (`xuat`, trừ khỏi tồn kho — **chặn ở server** nếu số lượng xuất vượt quá tồn kho hiện tại, hiện lỗi ngay trên form, không tạo giao dịch), **Kiểm kho** (`kiemke`, Admin nhập **số lượng thực tế đếm được**, hệ thống tự tính chênh lệch so với tồn kho hiện tại làm số lượng giao dịch)
  - Mỗi tab Nhập/Xuất/Kiểm kho có **trang danh sách lịch sử riêng** (tìm kiếm theo tên/SKU sản phẩm) và **trang thêm giao dịch** (chọn sản phẩm hiện tồn kho ngay khi chọn, nhập số lượng, ghi chú, người thực hiện)
  - **Xuất Excel/CSV** danh sách tồn kho hiện tại (`/admin/kho-hang/xuat-file`, UTF-8 BOM cho Excel hiển thị đúng tiếng Việt)
  - Mục menu **"Kho hàng"** được thêm vào sidebar Admin (`AdminLayout.tsx`, icon `fa-warehouse`, đặt giữa "Danh mục" và "Khách hàng")
  - ⚠️ **Phạm vi hiện tại**: form Sửa sản phẩm (`/admin/san-pham/:id/sua`) vẫn cho phép **sửa trực tiếp** `stock_quantity` mà **không ghi vào sổ giao dịch kho** — nên trong tương lai nếu cần lịch sử tồn kho tuyệt đối chính xác, nên chuyển hẳn việc chỉnh tồn kho sang qua module Kho hàng (Nhập/Xuất/Kiểm kho) và khoá trường tồn kho trên form Sản phẩm
- ✅ **Module Phương thức thanh toán** (`/admin/phuong-thuc-thanh-toan`, chỉ admin — **v2.5.0**): quản lý toàn bộ phương thức thanh toán trực tiếp trên UI, thay cho việc hard-code cố định `COD`/`Chuyển khoản ngân hàng SHB` như trước
  - **Thêm/Sửa/Xoá** phương thức thanh toán: tên, mô tả, icon (Font Awesome), thứ tự hiển thị
  - **Bật/tắt hiển thị (ẩn/hiện)** từng phương thức bằng nút gạt (toggle switch) — phương thức bị ẩn vẫn giữ dữ liệu, chỉ không hiện trên form đặt hàng công khai nữa
  - Với phương thức có **"Hiển thị thông tin chuyển khoản"** (`show_bank_info`), Admin có thể tuỳ chỉnh trực tiếp: **Ngân hàng**, **Số tài khoản**, **Chủ tài khoản** — thay đổi ngay lập tức áp dụng cho form đặt hàng, trang cảm ơn, email thông báo/xác nhận và tin nhắn Telegram, **không cần deploy lại**
  - **Mã (code)** của mỗi phương thức được sinh tự động từ tên lúc tạo (bỏ dấu tiếng Việt, viết liền bằng `_`) và **không đổi được sau khi tạo** — vì `orders.payment_method` tham chiếu theo mã này, đổi mã sẽ làm sai lệch dữ liệu đơn hàng cũ
  - **Bảo vệ**: không thể ẩn hoặc xoá **phương thức thanh toán cuối cùng đang hoạt động** — hệ thống luôn đảm bảo còn ít nhất 1 phương thức để khách có thể đặt hàng
  - Toàn bộ nơi hiển thị/dùng phương thức thanh toán (form đặt hàng giỏ hàng + đặt hàng nhanh, validate khi lưu đơn, email thông báo cho shop, email xác nhận cho khách, tin nhắn Telegram, trang cảm ơn, và nhãn hiển thị ở trang quản trị Đơn hàng/Khách hàng) đều đọc **động từ D1**, không còn hằng số cố định trong code
- ✅ **Module Khách hàng thiết kế lại theo ảnh tham chiếu** (`/admin/khach-hang`, admin + staff — v2.5.8): quản lý khách hàng chi tiết, suy ra từ dữ liệu đơn hàng thật (D1), dùng **số điện thoại làm định danh** (hệ thống chưa yêu cầu đăng ký tài khoản khách hàng)
  - **5 thẻ KPI kèm % thay đổi so với tháng trước** (so sánh cùng kỳ thật từ D1): Tổng khách hàng, Khách hàng mới, Khách hàng thân thiết, Tổng chi tiêu, Giá trị đơn TB
  - **4 tab lọc nhanh** (Tất cả / Khách hàng mới / Khách hàng thân thiết / Khách hàng tiềm năng) thay cho dropdown lọc phân loại cũ — tab "Thân thiết" gộp cả 2 phân loại `Thân thiết` và `VIP`
  - **Phân loại khách hàng (segment) tự động theo quy tắc rõ ràng, không hard-code từng khách**: `VIP` (chi tiêu ≥ 1.000.000đ hoặc ≥ 5 đơn hoàn tất), `Thân thiết` (≥ 2 đơn hoàn tất), **`Tiềm năng` (mới, v2.5.8: 0 đơn hoàn tất nhưng có đơn đã hủy — từng quan tâm/đặt hàng nhưng chưa mua thành công)**, `Mới` (1 đơn, còn hoạt động), `Không hoạt động` (đơn gần nhất cách > 60 ngày)
  - **Tìm kiếm** theo tên/SĐT/email, **sắp xếp** theo mua gần đây/chi tiêu/số đơn/tên, **bảng khách hàng có avatar** trong từng dòng, **phân trang thật** (tại quy mô dữ liệu thật hiện có 3 khách hàng nên chỉ có 1 trang, cơ chế phân trang vẫn hoạt động đầy đủ khi dữ liệu tăng lên)
  - Nút **"+ Thêm khách hàng"** dẫn tới trang **tạo đơn hàng thủ công** (`/admin/don-hang/tao-moi`) kèm chú thích — vì hệ thống chưa có bảng khách hàng riêng, cách duy nhất để một SĐT mới trở thành "khách hàng" là có đơn hàng đầu tiên
  - **Trang hồ sơ khách hàng** (`/admin/khach-hang/:phone`): thông tin liên hệ, KPI tổng đơn/tổng chi tiêu/giá trị TB mỗi đơn/lần mua gần nhất, **toàn bộ danh sách "Đơn hàng gần đây"** của khách (mã đơn, số tiền, thanh toán, trạng thái, liên kết thẳng tới trang chi tiết đơn), và **mục "Ghi chú" nội bộ có thể chỉnh sửa** (lưu vào bảng `customer_notes` mới, chỉ hiển thị cho admin/staff, khách hàng không thấy)
  - **Xuất file CSV** để khai thác dữ liệu (mở được dấu tiếng Việt trong Excel nhờ UTF-8 BOM): xuất toàn bộ danh sách đã lọc (`/admin/khach-hang/xuat-file`) hoặc xuất riêng 1 khách hàng từ trang hồ sơ (`/admin/khach-hang/:phone/xuat-file`) — file gồm SĐT, tên, email, địa chỉ, phân loại, số đơn, số đơn hủy, tổng chi tiêu, số lượng sản phẩm đã mua, giá trị TB/đơn, ngày mua đầu/cuối
- ✅ **Module Báo cáo** (`/admin/bao-cao`, chỉ admin — **v2.5.9**) — xây mới hoàn toàn theo ảnh giao diện tham chiếu, phong cách SaaS Admin Dashboard hiện đại, đồng nhất thương hiệu HLA FreshFarm:
  - **Thanh công cụ chọn khoảng ngày linh hoạt**: ô chọn ngày tuỳ ý (`from`/`to`) **hoặc** 4 nút lọc nhanh **7 ngày / 30 ngày / 3 tháng / 12 tháng**, cùng nút **"Xuất báo cáo"** (CSV, giữ nguyên khoảng ngày đang xem)
  - **6 thẻ KPI kèm % thay đổi so với kỳ trước** (cùng số ngày, ngay trước kỳ đang xem): Doanh thu, Số đơn hàng, Khách hàng mới, Giá trị đơn TB, Sản phẩm đã bán, **Lợi nhuận ước tính**
  - **Biểu đồ doanh thu theo ngày** (Chart.js line) và **donut Doanh thu theo danh mục** (3 danh mục thật của HLA FreshFarm, kèm nhãn tổng doanh thu ở tâm donut)
  - **Bảng Sản phẩm bán chạy** (đơn vị thật hộp/túi, không dùng "kg" giả), **donut Phương thức thanh toán** (tự viết hoa tên cho mã phương thức chưa được Admin cấu hình tên riêng), **biểu đồ cột Khách hàng mới theo ngày**
  - **Panel "Tổng kết"** toàn chiều rộng — 6 chỉ số kèm % so với kỳ trước, trong đó **Chi phí ước tính** và **Tỷ lệ hủy đơn** dùng chiều mũi tên đảo ngược (giảm = tốt = mũi tên xanh) để phản ánh đúng bản chất chỉ số
  - **Thích ứng vì `products` không có trường giá vốn thật**: "Chi phí"/"Lợi nhuận ước tính" suy ra từ doanh thu bằng **hằng số tỷ suất lợi nhuận ước tính 35%** (không thêm cột/migration giá vốn giả), luôn ghi rõ nhãn "(ước tính)" trên UI và CSV
  - **Thích ứng vì schema không có trạng thái hoàn/trả hàng**: thay chỉ số "Tỷ lệ hoàn đơn" (ảnh mẫu) bằng chỉ số thật **"Tỷ lệ khách hàng quay lại"** (khách có ≥2 đơn không hủy trong kỳ / tổng khách có đơn trong kỳ) — không bịa dữ liệu hoàn đơn không tồn tại
  - Mục menu **"Báo cáo"** được thêm vào sidebar Admin (`AdminLayout.tsx`, icon `fa-chart-line`, đặt giữa "Khách hàng" và "Khuyến mãi", chỉ hiện với vai trò admin)
- ✅ **Module Khuyến mãi** (`/admin/khuyen-mai`, chỉ admin — **v2.6.0**) — xây mới hoàn toàn theo ảnh giao diện tham chiếu, phong cách SaaS Admin Dashboard hiện đại, đồng nhất thương hiệu HLA FreshFarm:
  - **5 thẻ KPI** (Tổng khuyến mãi/Đang diễn ra/Sắp diễn ra/Đã kết thúc/Doanh thu từ KM), **tab bar 4 tab** (Tất cả/Đang diễn ra/Sắp diễn ra/Đã kết thúc), toolbar **"Tạo khuyến mãi"**/**"Xuất Excel"**
  - **Bảng 9 cột** (checkbox, Tên khuyến mãi kèm icon màu theo loại + mã, Loại, Giá trị, Thời gian, Áp dụng, Trạng thái, Doanh thu, Thao tác) kèm **phân trang thật**
  - **Sidebar phải**: **"Chi tiết khuyến mãi"** (khuyến mãi nổi bật nhất — ưu tiên đang diễn ra, rồi doanh thu cao nhất, rồi mới nhất — kèm nút "Sao chép mã" và nút "Chỉnh sửa"), **"Thống kê nhanh"**
  - **5 loại khuyến mãi thật**: Freeship, Giảm giá %, Giảm giá tiền mặt, Combo tiết kiệm, Tích điểm — **trạng thái tự tính** (Đang diễn ra/Sắp diễn ra/Đã kết thúc) từ ngày bắt đầu/kết thúc + cờ "Kích hoạt", không lưu cột trạng thái riêng để tránh lệch theo thời gian
  - **Áp dụng theo danh mục thật** (Nhang Thơm/Nụ Hương Thảo Mộc/Đặc Sản Quê) hoặc toàn bộ sản phẩm
  - **Thích ứng vì HLA FreshFarm chưa có hạ tầng phí vận chuyển/điểm tích lũy thật**: 2 loại Freeship/Tích điểm vẫn tạo/hiển thị/lọc đầy đủ như ảnh mẫu, nhưng **số tiền giảm giá thật luôn là 0đ** một cách minh bạch (không bịa ra hệ thống phí ship hoặc sổ điểm giả) cho tới khi có hạ tầng thật phía sau
  - **Mã khuyến mãi tự sinh từ tên lúc tạo** (viết hoa, không dấu, không dấu phân cách — ví dụ "Giảm 15% rau củ" → `GIAM15RAUCU`) và **không đổi được sau khi tạo** (cùng quy ước với mã Phương thức thanh toán, vì `orders.promotion_code` sẽ tham chiếu theo mã này)
  - **Bảo vệ xoá theo lượt sử dụng thật**: chặn xoá (hiện lỗi ngay trên trang) nếu đã có đơn hàng thật dùng mã (`used_count > 0`) — gợi ý dùng "Sửa" → tắt "Kích hoạt" thay cho xoá
  - **Xuất Excel/CSV** (`/admin/khuyen-mai/xuat-file`, giữ nguyên bộ lọc, UTF-8 BOM cho Excel hiển thị đúng tiếng Việt)
  - Mục menu **"Khuyến mãi"** được thêm vào sidebar Admin (`AdminLayout.tsx`, icon `fa-tags`, đặt giữa "Báo cáo" và "Thanh toán", chỉ hiện với vai trò admin)
  - ⚠️ **Chưa tích hợp vào luồng đặt hàng công khai** — data-access layer (`validatePromotionForCheckout()`, `buildIncrementUsedCountStatement()`) đã sẵn sàng, nhưng form đặt hàng/API `/api/order` **chưa** có ô nhập mã khuyến mãi; xem mục 10
- ✅ Mỗi nhân viên có **tài khoản riêng** (bảng `admin_users`, không dùng tài khoản chung)
- ✅ **Quản lý nhân viên** (`/admin/nhan-vien`, chỉ admin): thêm/sửa/khoá-mở/xoá tài khoản admin & nhân viên ngay trên UI (không cần chạy lệnh SQL thủ công nữa)
  - Đổi mật khẩu cho tài khoản khác (để trống = giữ mật khẩu cũ)
  - Khoá tài khoản (`is_active=0`) → tài khoản bị khoá không đăng nhập được, nhưng dữ liệu vẫn giữ nguyên
  - **Bảo vệ**: không thể tự khoá/xoá/đổi vai trò tài khoản của chính mình; không thể hạ quyền hoặc khoá/xoá **Quản trị viên cuối cùng** (luôn phải còn ít nhất 1 admin đang hoạt động)
- ✅ **Module Cài đặt thiết kế lại theo ảnh giao diện tham chiếu (v2.7.0)** (`/admin/cai-dat`, chỉ admin) — từ 2 panel đơn giản (Email/Telegram) mở rộng thành **7 tab**: **Thông tin chung** (Cài đặt kinh doanh: tiền tệ/ngày/ngôn ngữ/múi giờ + 4 công tắc hiển thị tồn kho/cho phép đặt hàng khi hết hàng/tự động xác nhận đơn/bật đánh giá — cùng panel Bảo mật tài khoản), **Cửa hàng** (thông tin cửa hàng: tên/slogan/mô tả/logo/liên hệ + mạng xã hội Facebook/Instagram/Zalo/YouTube), **Thanh toán** (liên kết sang module Phương thức thanh toán có sẵn), **Vận chuyển** (cấu hình phí ship — chưa nối vào checkout), **Email & Thông báo** (Resend + Telegram, giữ nguyên từ v2.1), **Phân quyền** (ma trận quyền thật theo module), **Nhật ký hoạt động** (gộp đơn hàng + giao dịch kho thật)
  - **Trang con "Đổi mật khẩu" tự phục vụ** (`/admin/cai-dat/doi-mat-khau`) — admin/nhân viên tự đổi mật khẩu của chính mình, yêu cầu nhập đúng mật khẩu hiện tại trước khi đổi
  - **Trang con "Phiên đăng nhập"** (`/admin/cai-dat/phien-dang-nhap`) — danh sách phiên đăng nhập thật từ bảng `sessions` của tài khoản đang dùng, đánh dấu "Phiên hiện tại", cho thu hồi từng phiên khác (không thu hồi được phiên đang dùng)
  - ⚠️ 2FA chỉ là placeholder "Sắp có"; "Xóa tài khoản" hiển thị thông báo trung thực chưa hỗ trợ — xem mục 10
- ✅ **Cài đặt thông báo email** (`/admin/cai-dat`, chỉ admin): kết nối gửi email tự động tới `hlafreshfarm@gmail.com` mỗi khi có đơn hàng mới, qua dịch vụ [Resend](https://resend.com)
  - Nhập/đổi **Resend API Key** và **email nhận thông báo** trực tiếp trên UI, lưu vào D1 (bảng `settings`) — không cần deploy lại hoặc đổi Cloudflare secret
  - Nút **"Gửi email test"** để kiểm tra cấu hình hoạt động đúng trước khi dùng thật
  - API Key được che một phần khi hiển thị lại (chỉ hiện vài ký tự đầu/cuối)
- ✅ **Email gửi từ domain riêng** `donhang@hlafreshfarm.com` (domain `hlafreshfarm.com` đã xác minh trên Resend) — thay cho địa chỉ test `onboarding@resend.dev` trước đây, email trông chuyên nghiệp hơn và gửi được tới mọi địa chỉ nhận
- ✅ **Email xác nhận đơn hàng tự động gửi cho khách hàng** (nếu khách có điền email lúc đặt hàng): gồm mã đơn hàng, danh sách sản phẩm, tổng tiền, và thông tin chuyển khoản ngân hàng (nếu chọn thanh toán chuyển khoản) — gửi song song với email thông báo cho chủ shop, không chặn luồng đặt hàng nếu gửi lỗi
- ✅ **Thông báo đơn hàng mới qua Group Telegram** (`/admin/cai-dat`, chỉ admin): mỗi đơn hàng mới tự động gửi tin nhắn chi tiết vào 1 Group Telegram có cả **Admin và Nhân viên** — giúp cả nhóm theo dõi đơn hàng ngay lập tức, tránh trường hợp Admin chưa kịp kiểm tra email
  - Nhập/đổi **Telegram Bot Token** và **Chat ID** trực tiếp trên UI, lưu vào D1 (bảng `settings`), không cần deploy lại
  - Có hướng dẫn từng bước lấy Bot Token (qua @BotFather) và Chat ID ngay trên trang Cài đặt
  - Nút **"Gửi Telegram test"** để kiểm tra cấu hình hoạt động đúng trước khi dùng thật
  - Gửi song song với email thông báo, không chặn luồng đặt hàng nếu gửi lỗi (ví dụ Bot Token sai, hoặc bot chưa được thêm vào group)
- ✅ **Thông báo tự động khi có người liên hệ qua website (v2.5.3)**: dùng chung hạ tầng/cấu hình với thông báo đơn hàng (Resend + Telegram, cấu hình tại `/admin/cai-dat`) — mỗi khi khách gửi form liên hệ ở `/contact`, hệ thống tự động **gửi email qua Resend** tới email nhận thông báo và **gửi tin nhắn tới Group Telegram** để Admin/Nhân viên biết ngay, không cần đợi kiểm tra định kỳ trang quản trị; không chặn luồng lưu liên hệ của khách nếu gửi thông báo lỗi

### Backend / API
- ✅ `POST /api/order` — nhận đơn hàng, validate, ghi vào D1 (`orders` + `order_items`) kèm `payment_method`, trạng thái khởi tạo `moi`, **tự động gửi email thông báo** đơn hàng mới (không chặn response nếu gửi email lỗi)
- ✅ `POST /api/contact` — nhận tin nhắn liên hệ, ghi vào `contact_messages`, **tự động gửi email thông báo (Resend) + tin nhắn Telegram** tới Admin/Nhân viên (v2.5.3, không chặn response nếu gửi thông báo lỗi)
- ✅ Toàn bộ route quản trị (`/admin/*`) được bảo vệ bằng middleware `requireAuth`/`requireAdmin`

## 3. Danh sách route (Entry URIs)

### Trang công khai (không cần đăng nhập)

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
| `/thanks?order_id=<code>&payment_method=<mã phương thức>` | GET | Trang cảm ơn sau đặt hàng — mã `payment_method` tra động theo bảng `payment_methods` trong D1 |
| `/static/*` | GET | Static assets (CSS, JS, hình ảnh) |
| `*` | — | 404 fallback |

### Xác thực quản trị

| Path | Method | Mô tả |
|---|---|---|
| `/dang-nhap` | GET | Trang đăng nhập |
| `/dang-nhap` | POST | Xử lý đăng nhập (`username`, `password`) |
| `/dang-xuat` | POST | Đăng xuất, xoá session |

### Trang quản trị (`/admin/*`, cần đăng nhập — `requireAuth`)

| Path | Method | Vai trò | Mô tả |
|---|---|---|---|
| `/admin` | GET | admin, staff | Dashboard (doanh thu chỉ hiện cho admin) |
| `/admin/don-hang` | GET | admin, staff | Danh sách đơn hàng (query: `status`, `payment_method`, `q` tìm khách, `from`/`to` khoảng ngày, `page`, `page_size`) — v2.5.4 |
| `/admin/don-hang/xuat-file` | GET | admin, staff | Xuất CSV danh sách đơn hàng đang lọc (giữ nguyên query filter) — v2.5.4 |
| `/admin/don-hang/tao-moi` | GET/POST | admin, staff | Tạo đơn hàng thủ công (chọn sản phẩm + thông tin khách hàng) — v2.5.4 |
| `/admin/don-hang/:id` | GET | admin, staff | Chi tiết đơn hàng (thông tin khách, sản phẩm, cập nhật trạng thái) — v2.5.4 |
| `/admin/don-hang/:id/trang-thai` | POST | admin, staff | Cập nhật trạng thái đơn hàng (redirect về trang chi tiết) |
| `/admin/san-pham` | GET | **admin only** | Danh sách sản phẩm (quản lý) |
| `/admin/san-pham/them` | GET/POST | **admin only** | Thêm sản phẩm mới |
| `/admin/san-pham/:id/sua` | GET/POST | **admin only** | Sửa sản phẩm |
| `/admin/san-pham/:id/an-hien` | POST | **admin only** | Bật/tắt hiển thị sản phẩm |
| `/admin/san-pham/:id/xoa` | POST | **admin only** | Xoá sản phẩm |
| `/admin/danh-muc` | GET | **admin only** | Danh sách danh mục (query: `status` Đang hiển thị/Ẩn, `q` tìm kiếm tên) — v2.5.6 |
| `/admin/danh-muc/them` | GET/POST | **admin only** | Thêm danh mục mới (tự sinh slug nếu để trống) — v2.5.6 |
| `/admin/danh-muc/:id/sua` | GET/POST | **admin only** | Sửa danh mục (tên, slug, thứ tự hiển thị, mô tả, hiển thị/ẩn) — v2.5.6 |
| `/admin/danh-muc/:id/an-hien` | POST | **admin only** | Bật/tắt hiển thị danh mục (lan truyền ẩn sản phẩm bên trong trên trang công khai) — v2.5.6 |
| `/admin/danh-muc/:id/xoa` | POST | **admin only** | Xoá danh mục (chặn hẳn nếu còn sản phẩm bên trong) — v2.5.6 |
| `/admin/kho-hang` | GET | **admin only** | Danh sách tồn kho (query: `category_id`, `status` Đủ hàng/Sắp hết/Hết hàng, `q` tìm tên/SKU) — v2.5.7 |
| `/admin/kho-hang/xuat-file` | GET | **admin only** | Xuất CSV danh sách tồn kho đang lọc — v2.5.7 |
| `/admin/kho-hang/nhap-kho` | GET | **admin only** | Lịch sử giao dịch Nhập kho (query: `q` tìm tên/SKU) — v2.5.7 |
| `/admin/kho-hang/nhap-kho/them` | GET/POST | **admin only** | Ghi nhận 1 giao dịch nhập kho (cộng vào tồn kho) — v2.5.7 |
| `/admin/kho-hang/xuat-kho` | GET | **admin only** | Lịch sử giao dịch Xuất kho (query: `q` tìm tên/SKU) — v2.5.7 |
| `/admin/kho-hang/xuat-kho/them` | GET/POST | **admin only** | Ghi nhận 1 giao dịch xuất kho (trừ khỏi tồn kho, chặn nếu vượt tồn kho hiện tại) — v2.5.7 |
| `/admin/kho-hang/kiem-kho` | GET | **admin only** | Lịch sử giao dịch Kiểm kho (query: `q` tìm tên/SKU) — v2.5.7 |
| `/admin/kho-hang/kiem-kho/them` | GET/POST | **admin only** | Ghi nhận 1 giao dịch kiểm kho (nhập số lượng thực tế đếm được, tự tính chênh lệch) — v2.5.7 |
| `/admin/phuong-thuc-thanh-toan` | GET | **admin only** | Danh sách phương thức thanh toán |
| `/admin/phuong-thuc-thanh-toan/them` | GET/POST | **admin only** | Thêm phương thức thanh toán mới |
| `/admin/phuong-thuc-thanh-toan/:id/sua` | GET/POST | **admin only** | Sửa phương thức (tên, mô tả, icon, thông tin ngân hàng, thứ tự) |
| `/admin/phuong-thuc-thanh-toan/:id/an-hien` | POST | **admin only** | Bật/tắt hiển thị phương thức (chặn nếu là phương thức cuối cùng đang hoạt động) |
| `/admin/phuong-thuc-thanh-toan/:id/xoa` | POST | **admin only** | Xoá phương thức (chặn nếu là phương thức cuối cùng đang hoạt động) |
| `/admin/khach-hang` | GET | admin, staff | Danh sách khách hàng, thiết kế lại theo ảnh tham chiếu — v2.5.8 (query: `q` tìm kiếm, `tab` lọc theo tab: rỗng/`moi`/`thuong_xuyen`/`tiem_nang`, `sort` sắp xếp, `page`/`page_size` phân trang) |
| `/admin/khach-hang/xuat-file` | GET | admin, staff | Xuất CSV danh sách khách hàng đang lọc |
| `/admin/khach-hang/:phone` | GET | admin, staff | Hồ sơ chi tiết 1 khách hàng + "Đơn hàng gần đây" + mục "Ghi chú" nội bộ — v2.5.8 |
| `/admin/khach-hang/:phone/ghi-chu` | POST | admin, staff | Lưu/cập nhật ghi chú nội bộ về khách hàng (bảng `customer_notes`) — mới, v2.5.8 |
| `/admin/khach-hang/:phone/xuat-file` | GET | admin, staff | Xuất CSV riêng 1 khách hàng |
| `/admin/bao-cao` | GET | **admin only** | Trang Báo cáo — 6 KPI, biểu đồ doanh thu/danh mục/phương thức thanh toán/khách hàng mới, panel Tổng kết (query: `range` 7/30/90/365, hoặc `from`/`to` khoảng ngày tuỳ ý) — v2.5.9 |
| `/admin/bao-cao/xuat-file` | GET | **admin only** | Xuất CSV toàn bộ số liệu báo cáo đang xem (giữ nguyên khoảng ngày) — v2.5.9 |
| `/admin/khuyen-mai` | GET | **admin only** | Danh sách khuyến mãi (query: `status` rỗng/`dang_dien_ra`/`sap_dien_ra`/`da_ket_thuc`, `q` tìm tên/mã, `page`/`page_size`) — v2.6.0 |
| `/admin/khuyen-mai/xuat-file` | GET | **admin only** | Xuất CSV danh sách khuyến mãi đang lọc (giữ nguyên query filter) — v2.6.0 |
| `/admin/khuyen-mai/them` | GET/POST | **admin only** | Thêm khuyến mãi mới (mã tự sinh từ tên nếu để trống) — v2.6.0 |
| `/admin/khuyen-mai/:id/sua` | GET/POST | **admin only** | Sửa khuyến mãi (mã không thể đổi sau khi tạo) — v2.6.0 |
| `/admin/khuyen-mai/:id/xoa` | POST | **admin only** | Xoá khuyến mãi (chặn nếu đã có lượt sử dụng thật, `used_count > 0`) — v2.6.0 |
| `/admin/nhan-vien` | GET | **admin only** | Danh sách tài khoản quản trị/nhân viên |
| `/admin/nhan-vien/them` | GET/POST | **admin only** | Thêm tài khoản mới |
| `/admin/nhan-vien/:id/sua` | GET/POST | **admin only** | Sửa tài khoản (họ tên, vai trò, mật khẩu, trạng thái) |
| `/admin/nhan-vien/:id/khoa-mo` | POST | **admin only** | Khoá/mở tài khoản |
| `/admin/nhan-vien/:id/xoa` | POST | **admin only** | Xoá tài khoản |
| `/admin/cai-dat` | GET | **admin only** | Trang Cài đặt 7 tab (query: `tab` = `thong-tin-chung`\|`cua-hang`\|`thanh-toan`\|`van-chuyen`\|`email-thong-bao`\|`phan-quyen`\|`nhat-ky`, mặc định `thong-tin-chung`) — v2.7.0 |
| `/admin/cai-dat/thong-tin-chung` | POST | **admin only** | Lưu Cài đặt kinh doanh (tiền tệ/ngày/ngôn ngữ/múi giờ + 4 công tắc) — v2.7.0 |
| `/admin/cai-dat/cua-hang` | POST | **admin only** | Lưu Thông tin cửa hàng (tên/slogan/mô tả/logo/liên hệ) — v2.7.0 |
| `/admin/cai-dat/mang-xa-hoi` | POST | **admin only** | Lưu liên kết Mạng xã hội (Facebook/Instagram/Zalo/YouTube) — v2.7.0 |
| `/admin/cai-dat/van-chuyen` | POST | **admin only** | Lưu cấu hình Vận chuyển (phí mặc định, ngưỡng freeship) — v2.7.0 |
| `/admin/cai-dat/doi-mat-khau` | GET/POST | **admin only** | Đổi mật khẩu tự phục vụ cho tài khoản đang đăng nhập (yêu cầu đúng mật khẩu hiện tại) — v2.7.0 |
| `/admin/cai-dat/phien-dang-nhap` | GET | **admin only** | Danh sách phiên đăng nhập thật của tài khoản đang dùng (bảng `sessions`) — v2.7.0 |
| `/admin/cai-dat/phien-dang-nhap/:id/thu-hoi` | POST | **admin only** | Thu hồi (xoá) 1 phiên đăng nhập khác — chặn thu hồi phiên hiện tại — v2.7.0 |
| `/admin/cai-dat/gui-test` | POST | **admin only** | Gửi 1 email test để kiểm tra cấu hình Resend (tab Email & Thông báo) |
| `/admin/cai-dat/telegram` | POST | **admin only** | Cập nhật cấu hình Telegram (Bot Token, Chat ID của Group) |
| `/admin/cai-dat/telegram/gui-test` | POST | **admin only** | Gửi 1 tin nhắn test vào Group Telegram để kiểm tra cấu hình |

### API (JSON)

| Path | Method | Body request | Response |
|---|---|---|---|
| `/api/order` | POST | `{ order: { customer_name, phone, email?, address, note?, total_quantity?, total_amount?, source?, payment_method? }, items: [{ sku, product_name, price, quantity, subtotal }] }` | `{ success: true, order_id: "HLA-..." }` hoặc `{ error: "..." }` (400/500) |
| `/api/order` | GET | — | `{ orders: [...] }` (50 đơn gần nhất) |
| `/api/contact` | POST | `{ name, phone?, email?, subject?, message }` | `{ success: true }` hoặc `{ error: "..." }` (400/500) |

## 4. Kiến trúc dữ liệu

**Storage**: Cloudflare D1 (SQLite phân tán edge), binding tên `DB`.

```
categories
├── id            INTEGER PK AUTOINCREMENT
├── name          TEXT NOT NULL          -- Nhang Thơm / Nụ Hương Thảo Mộc / Đặc Sản Quê
├── slug          TEXT UNIQUE NOT NULL
├── description   TEXT                   -- mô tả danh mục (mới, v2.5.6, hiển thị ở /admin/danh-muc)
├── is_active     INTEGER NOT NULL DEFAULT 1   -- bật/tắt hiển thị (mới, v2.5.6) — ẩn thì lan truyền ẩn cả sản phẩm bên trong trên trang công khai
├── sort_order    INTEGER NOT NULL DEFAULT 0
└── created_at    DATETIME DEFAULT CURRENT_TIMESTAMP

products
├── id               INTEGER PK AUTOINCREMENT
├── category_id       INTEGER → FK categories.id
├── name              TEXT NOT NULL
├── slug              TEXT UNIQUE NOT NULL
├── sku               TEXT UNIQUE NOT NULL
├── price_original    INTEGER NOT NULL
├── price_sale        INTEGER NOT NULL
├── unit              TEXT
├── badge             TEXT
├── icon              TEXT
├── theme             TEXT
├── image             TEXT
├── short_desc        TEXT
├── features          TEXT              -- JSON array dạng string, ví dụ: ["Đặc điểm 1","Đặc điểm 2"]
├── is_active         INTEGER NOT NULL DEFAULT 1   -- bật/tắt hiển thị công khai
├── stock_quantity    INTEGER NOT NULL DEFAULT 50  -- tồn kho hiện tại (mới, phục vụ Dashboard "Sản phẩm sắp hết hàng")
├── stock_min         INTEGER NOT NULL DEFAULT 10  -- ngưỡng tối thiểu, <= ngưỡng này coi là sắp hết (mới)
└── created_at        DATETIME DEFAULT CURRENT_TIMESTAMP

admin_users
├── id               INTEGER PK AUTOINCREMENT
├── username         TEXT UNIQUE NOT NULL
├── password_hash    TEXT NOT NULL        -- format "saltHex:hashHex" (PBKDF2-SHA256, 100k vòng)
├── full_name        TEXT
├── role             TEXT NOT NULL        -- 'admin' | 'staff'
├── is_active        INTEGER NOT NULL DEFAULT 1
└── created_at       DATETIME DEFAULT CURRENT_TIMESTAMP

sessions
├── id            TEXT PK              -- session token (random)
├── user_id       INTEGER NOT NULL → FK admin_users.id
├── expires_at    DATETIME NOT NULL
└── created_at    DATETIME DEFAULT CURRENT_TIMESTAMP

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
├── source           TEXT DEFAULT 'website'          -- 'website' (khách tự đặt) | 'admin' (Admin/Nhân viên tạo thủ công, v2.5.4) — hiển thị dạng "Kênh đặt hàng" ở /admin/don-hang
├── payment_method   TEXT NOT NULL DEFAULT 'cod'   -- mã (code) tham chiếu payment_methods.code, ví dụ 'cod' | 'bank_transfer'
├── status           TEXT NOT NULL DEFAULT 'moi'   -- moi | dang_xu_ly | dang_giao | da_giao | huy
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

settings                                  -- key-value, cấu hình toàn bộ module Cài đặt (quản lý qua UI /admin/cai-dat) — mở rộng 4 → 23 khoá ở v2.7.0
├── key              TEXT PK              -- notification_email | resend_api_key | telegram_bot_token | telegram_chat_id (v2.1)
│                                          -- store_name | store_slogan | store_description | store_logo | store_email | store_phone | store_address (v2.7.0)
│                                          -- social_facebook | social_instagram | social_zalo | social_youtube (v2.7.0)
│                                          -- biz_currency | biz_date_format | biz_language | biz_timezone (v2.7.0)
│                                          -- biz_show_stock | biz_allow_out_of_stock_order | biz_auto_confirm_order | biz_enable_reviews (v2.7.0, '0'/'1')
│                                          -- shipping_default_fee | shipping_freeship_threshold (v2.7.0, chưa nối vào checkout)
├── value            TEXT
└── updated_at       DATETIME DEFAULT CURRENT_TIMESTAMP

payment_methods                           -- Phương thức thanh toán (mới, v2.5.0) — quản lý qua UI /admin/phuong-thuc-thanh-toan,
├── id                    INTEGER PK AUTOINCREMENT      -- thay cho việc hard-code cố định COD/Chuyển khoản SHB như trước
├── code                  TEXT UNIQUE NOT NULL   -- mã, sinh 1 lần lúc tạo (slug từ tên), KHÔNG đổi được sau đó (orders.payment_method tham chiếu theo mã này)
├── name                  TEXT NOT NULL          -- tên hiển thị, ví dụ "Chuyển khoản ngân hàng"
├── description           TEXT                   -- mô tả ngắn hiển thị dưới tên trên form đặt hàng
├── icon                  TEXT NOT NULL DEFAULT 'fa-wallet'   -- class icon Font Awesome
├── show_bank_info        INTEGER NOT NULL DEFAULT 0          -- 1 = có hiển thị khối thông tin chuyển khoản (không giới hạn chỉ 1 phương thức)
├── bank_name             TEXT                   -- Tên ngân hàng (chỉ dùng khi show_bank_info=1)
├── bank_account_number   TEXT                   -- Số tài khoản
├── bank_account_holder   TEXT                   -- Chủ tài khoản
├── is_active             INTEGER NOT NULL DEFAULT 1   -- bật/tắt hiển thị trên form đặt hàng công khai (ẩn/hiện)
├── sort_order            INTEGER NOT NULL DEFAULT 0   -- thứ tự hiển thị
├── created_at            DATETIME DEFAULT CURRENT_TIMESTAMP
└── updated_at            DATETIME DEFAULT CURRENT_TIMESTAMP

stock_transactions                        -- Sổ giao dịch kho (mới, v2.5.7) — quản lý qua UI /admin/kho-hang,
├── id               INTEGER PK AUTOINCREMENT      -- ghi lại lịch sử nhập/xuất/kiểm kho mà products.stock_quantity (chỉ 1 giá trị hiện tại) không lưu được
├── product_id       INTEGER NOT NULL → FK products.id
├── type             TEXT NOT NULL       -- 'nhap' | 'xuat' | 'kiemke'
├── quantity         INTEGER NOT NULL    -- số lượng thay đổi có DẤU (+ nhập, - xuất; kiểm kho = số thực tế - tồn trước)
├── stock_before      INTEGER NOT NULL   -- tồn kho NGAY TRƯỚC giao dịch (snapshot)
├── stock_after       INTEGER NOT NULL   -- tồn kho NGAY SAU giao dịch (snapshot) = products.stock_quantity tại thời điểm ghi
├── note              TEXT               -- ghi chú (lý do nhập/xuất, người giao...)
├── created_by         TEXT               -- người thực hiện (họ tên nhập tay, không FK admin_users vì có thể là người ngoài hệ thống)
└── created_at         DATETIME DEFAULT CURRENT_TIMESTAMP
```

> **Lưu ý thiết kế**: bảng KHÔNG có cột "kho" (warehouse) vì HLA FreshFarm chỉ có 1 kho lưu trữ thật duy nhất — khác với ảnh giao diện tham khảo mô phỏng nhiều kho (Kho chính/Kho mát/Kho phụ). Mỗi lần ghi giao dịch, `stock_after` và `products.stock_quantity` được cập nhật **đồng thời, nguyên tử** qua `db.batch()` trong `createStockTransaction()` (`src/lib/db-inventory.ts`) để đảm bảo không lệch số liệu giữa sổ giao dịch và tồn kho hiện tại.

```
promotions                                -- Khuyến mãi (mới, v2.6.0) — quản lý qua UI /admin/khuyen-mai
├── id                        INTEGER PK AUTOINCREMENT
├── code                      TEXT UNIQUE NOT NULL   -- mã, tự sinh VIẾT HOA không dấu từ tên lúc tạo, KHÔNG đổi được sau đó (orders.promotion_code sẽ tham chiếu theo mã này)
├── name                      TEXT NOT NULL
├── description               TEXT
├── type                      TEXT NOT NULL          -- 'freeship' | 'percent' | 'amount' | 'combo' | 'points'
├── value                     INTEGER NOT NULL DEFAULT 0   -- % (percent/combo) hoặc VNĐ (amount); luôn 0 với freeship/points (chưa có hạ tầng phí ship/điểm thật)
├── min_order_amount          INTEGER NOT NULL DEFAULT 0   -- đơn tối thiểu để áp dụng
├── max_discount_amount       INTEGER                -- giảm tối đa (VNĐ), dùng cho loại percent/combo để chặn giảm quá nhiều trên đơn lớn
├── applies_to_category_id    INTEGER → FK categories.id    -- NULL = áp dụng toàn bộ sản phẩm
├── start_date                TEXT NOT NULL          -- YYYY-MM-DD
├── end_date                  TEXT NOT NULL          -- YYYY-MM-DD
├── usage_limit               INTEGER                -- giới hạn tổng số lượt dùng, NULL = không giới hạn
├── used_count                INTEGER NOT NULL DEFAULT 0    -- chỉ tăng khi có đơn hàng THẬT dùng mã (chưa nối vào checkout ở v2.6.0, luôn = 0)
├── is_active                 INTEGER NOT NULL DEFAULT 1    -- bật/tắt; nếu tắt thì trạng thái luôn là "Đã kết thúc" bất kể ngày
├── image                     TEXT
├── created_at                DATETIME DEFAULT CURRENT_TIMESTAMP
└── updated_at                DATETIME DEFAULT CURRENT_TIMESTAMP
```

> **Lưu ý thiết kế**: trạng thái hiển thị (Đang diễn ra/Sắp diễn ra/Đã kết thúc) **không lưu thành cột riêng** — luôn tính lại từ `is_active` + so sánh `date('now')` với `start_date`/`end_date` (hàm `computePromotionStatus()` ở JS, biểu thức `CASE` tương đương ở SQL) để tránh dữ liệu lệch theo thời gian nếu chỉ lưu 1 lần lúc tạo. Migration `0011` cũng thêm 2 cột `orders.promotion_code`/`orders.discount_amount` để **chuẩn bị sẵn** cho việc nối mã khuyến mãi vào luồng đặt hàng công khai — 2 cột này **chưa được ghi dữ liệu** ở phiên bản hiện tại vì checkout chưa tích hợp (xem mục 10).

Migration files: [`migrations/0001_initial_schema.sql`](./migrations/0001_initial_schema.sql) (orders/order_items/contact_messages), [`migrations/0002_ecommerce_upgrade.sql`](./migrations/0002_ecommerce_upgrade.sql) (categories/products/admin_users/sessions + `payment_method` column), [`migrations/0003_seed_categories_products_admin.sql`](./migrations/0003_seed_categories_products_admin.sql) (dữ liệu mẫu: 3 danh mục, 6 sản phẩm, 1 tài khoản admin), [`migrations/0004_settings.sql`](./migrations/0004_settings.sql) (bảng `settings` + giá trị mặc định `notification_email='hlafreshfarm@gmail.com'`), [`migrations/0005_telegram_settings.sql`](./migrations/0005_telegram_settings.sql) (thêm 2 key `telegram_bot_token`, `telegram_chat_id`), [`migrations/0006_product_stock.sql`](./migrations/0006_product_stock.sql) (thêm cột `stock_quantity`, `stock_min` vào `products` + seed số liệu tồn kho minh hoạ cho 6 sản phẩm hiện có, phục vụ widget "Sản phẩm sắp hết hàng" trên Dashboard mới), [`migrations/0007_payment_methods.sql`](./migrations/0007_payment_methods.sql) (bảng `payment_methods` mới + seed 2 phương thức hiện có: `cod`, `bank_transfer` với thông tin ngân hàng SHB — **v2.5.0**), [`migrations/0008_category_management.sql`](./migrations/0008_category_management.sql) (thêm cột `description`, `is_active` vào `categories` + seed mô tả tiếng Việt thật cho 3 danh mục hiện có — **v2.5.6**), [`migrations/0009_stock_transactions.sql`](./migrations/0009_stock_transactions.sql) (bảng `stock_transactions` mới — sổ giao dịch nhập/xuất/kiểm kho, không seed dữ liệu giả — **v2.5.7**), [`migrations/0010_customer_notes.sql`](./migrations/0010_customer_notes.sql) (bảng `customer_notes` mới — ghi chú nội bộ về khách hàng, khoá theo số điện thoại — **v2.5.8**), [`migrations/0011_promotions.sql`](./migrations/0011_promotions.sql) (bảng `promotions` mới + thêm cột `promotion_code`, `discount_amount` vào `orders` — chuẩn bị cho tích hợp checkout, không seed dữ liệu giả — **v2.6.0**)

**Luồng dữ liệu khi khách đặt hàng:**

```
[Browser] Thêm sản phẩm vào giỏ (localStorage: hla_cart)
    │
    ▼
[Browser] Mở modal đặt hàng → chọn phương thức thanh toán (danh sách lấy động từ D1 `payment_methods`) → submit
    │
    ▼
POST /api/order   { order: {..., payment_method: <mã phương thức>}, items }
    │
    ▼
Validate payment_method theo danh sách phương thức ĐANG HOẠT ĐỘNG trong D1 — nếu mã gửi lên
không hợp lệ/đã bị ẩn, tự fallback về phương thức đầu tiên đang hoạt động (sort_order thấp nhất)
    │
    ▼
INSERT INTO orders (status='moi', payment_method=<mã>) + INSERT INTO order_items
    │
    ▼
Gửi email thông báo đơn hàng mới tới hlafreshfarm@gmail.com (chủ shop)
và email xác nhận đơn hàng tới khách (nếu khách có điền email) qua Resend API,
từ địa chỉ donhang@hlafreshfarm.com (domain đã xác minh trên Resend)
+ gửi tin nhắn thông báo đơn hàng mới vào Group Telegram (Admin + Nhân viên) qua Telegram Bot API
(đọc cấu hình từ D1 bảng `settings`; tên phương thức + thông tin ngân hàng tra động theo
`payment_methods.code`; lỗi gửi thông báo (email hoặc Telegram) KHÔNG chặn response)
    │
    ▼
[Browser] redirect → /thanks?order_id=...&payment_method=<mã>
    │  (nếu phương thức có show_bank_info=1 → hiện box thông tin chuyển khoản tra động từ D1)
```

**Luồng xử lý đơn hàng nội bộ:**
```
[Admin/Staff] Đăng nhập → /admin/don-hang → xem đơn "Mới"
    │
    ▼
Cập nhật trạng thái: mới → đang xử lý → đang giao → đã giao (hoặc huỷ)
```

## 5. Công nghệ sử dụng

| Thành phần | Công nghệ |
|---|---|
| Backend framework | [Hono](https://hono.dev) (TypeScript), chạy trên Cloudflare Workers |
| Server-side rendering | `hono/jsx` — JSX render thẳng ra HTML |
| Database | Cloudflare D1 (SQLite phân tán edge) |
| Xác thực | Custom PBKDF2-SHA256 (Web Crypto API) + session lưu trong D1 — **không dùng provider xác thực ngoài** |
| CSS | TailwindCSS (CDN) + CSS tùy chỉnh (`public/static/styles.css`, `public/static/admin.css`) |
| Icon | Font Awesome 6.4.0 (CDN) |
| Client JS | Vanilla JavaScript (`public/static/app.js`) |
| Build tool | Vite + `@hono/vite-build/cloudflare-pages` |
| Dev server (sandbox) | `wrangler pages dev` quản lý qua PM2 |
| Deploy | Wrangler CLI → Cloudflare Pages |

## 6. Cấu trúc thư mục

```
webapp/
├── migrations/
│   ├── 0001_initial_schema.sql             # orders, order_items, contact_messages
│   ├── 0002_ecommerce_upgrade.sql          # categories, products, admin_users, sessions + payment_method
│   ├── 0003_seed_categories_products_admin.sql  # dữ liệu mẫu
│   ├── 0004_settings.sql                   # settings (key-value) + notification_email mặc định
│   ├── 0005_telegram_settings.sql          # thêm 2 key telegram_bot_token, telegram_chat_id
│   ├── 0006_product_stock.sql              # thêm cột stock_quantity, stock_min vào products
│   ├── 0007_payment_methods.sql            # bảng payment_methods + seed cod/bank_transfer (v2.5.0)
│   └── 0008_category_management.sql        # thêm cột description, is_active vào categories + seed mô tả thật (v2.5.6)
├── public/static/
│   ├── app.js                    # Cart, modal, form submit, payment method, rate-limit, mobile menu
│   ├── styles.css                # CSS site công khai
│   ├── admin.css                 # CSS trang quản trị
│   └── images/
├── src/
│   ├── index.tsx                 # Entry point Hono — khai báo toàn bộ route, attachUser middleware
│   ├── middleware/
│   │   └── auth.ts               # attachUser, requireAuth, requireAdmin
│   ├── lib/
│   │   ├── auth.ts               # hashPassword, verifyPassword, session CRUD, cookie helpers
│   │   ├── db-products.ts        # Data access: categories/products (CRUD) + KPI tổng hợp, lọc/phân trang, thống kê danh mục, xuất/nhập CSV — v2.5.5; module CRUD Danh mục (listCategoriesWithCounts, getCategoriesSummary, getPopularCategories, deleteCategory có bảo vệ...) — v2.5.6
│   │   ├── db-orders.ts          # Data access: orders/order_items, dashboard aggregates, order status
│   │   ├── db-staff.ts           # Data access: admin_users (CRUD tài khoản admin/nhân viên)
│   │   ├── db-customers.ts       # Data access: khách hàng (suy ra từ orders theo SĐT), phân loại segment, xuất CSV
│   │   ├── db-settings.ts        # Data access: settings (notification_email, resend_api_key, telegram_bot_token, telegram_chat_id)
│   │   ├── db-payment-methods.ts # Data access: payment_methods (CRUD, ẩn/hiện, slugifyCode) — v2.5.0
│   │   ├── db-inventory.ts       # Data access: tồn kho + sổ giao dịch stock_transactions (listInventory, KPI, tồn theo danh mục, sản phẩm sắp hết, createStockTransaction nguyên tử, xuất CSV) — v2.5.7
│   │   └── notify.ts             # Gửi email thông báo đơn hàng mới (chủ shop) + email xác nhận (khách hàng) qua Resend API + thông báo Group Telegram qua Telegram Bot API — tên/thông tin ngân hàng tra động theo payment_methods
│   ├── components/
│   │   ├── Layout.tsx            # Layout/Header/Footer công khai + hằng số (SĐT...) — hằng số ngân hàng đã chuyển sang D1 từ v2.5.0
│   │   ├── AdminLayout.tsx       # Layout trang quản trị (sidebar + topbar, lọc theo role)
│   │   ├── OrderModals.tsx       # Modal giỏ hàng + form đặt hàng (nhận paymentMethods từ D1)
│   │   ├── PaymentMethodFields.tsx  # Component chọn phương thức thanh toán (dùng chung, render động từ payment_methods)
│   │   └── ProductDetailParts.tsx   # QuickOrderButton, PriceBlock, QuickOrderFormModal (nhận paymentMethods)...
│   ├── pages/
│   │   ├── Home.tsx / About.tsx / Products.tsx / Contact.tsx / Video.tsx / Privacy.tsx / Thanks.tsx
│   │   ├── products/             # 6 trang chi tiết sản phẩm (prop-based, lấy data từ D1, nhận paymentMethods)
│   │   └── admin/
│   │       ├── Login.tsx / Dashboard.tsx
│   │       ├── Orders.tsx / OrderDetail.tsx / OrderForm.tsx   # Module Đơn hàng — thiết kế lại v2.5.4
│   │       ├── ProductsAdmin.tsx / ProductForm.tsx   # Module Sản phẩm — thiết kế lại v2.5.5
│   │       ├── Categories.tsx / CategoryForm.tsx     # Module Danh mục — xây mới v2.5.6
│   │       ├── Inventory.tsx / InventoryForm.tsx / InventoryTransactions.tsx  # Module Kho hàng — xây mới v2.5.7
│   │       ├── Customers.tsx / CustomerDetail.tsx  # Danh sách + hồ sơ khách hàng, xuất CSV
│   │       ├── Staff.tsx / StaffForm.tsx      # Quản lý tài khoản admin/nhân viên
│   │       ├── Settings.tsx                   # Cài đặt 7 tab (kinh doanh/cửa hàng/thanh toán/vận chuyển/email-thông báo/phân quyền/nhật ký) + trang con đổi mật khẩu, phiên đăng nhập — thiết kế lại v2.7.0
│   │       └── PaymentMethods.tsx / PaymentMethodForm.tsx  # Quản lý phương thức thanh toán (v2.5.0)
│   └── routes/
│       ├── order.ts               # POST/GET /api/order (gửi email thông báo sau khi lưu đơn)
│       ├── contact.ts             # POST /api/contact
│       ├── auth.tsx               # /dang-nhap, /dang-xuat
│       └── admin.tsx              # /admin/* (dashboard, đơn hàng, sản phẩm, nhân viên, cài đặt)
├── ecosystem.config.cjs
├── wrangler.jsonc
├── vite.config.ts
├── package.json
├── DEPLOY.md
└── CHANGELOG.md
```

## 7. Hướng dẫn sử dụng

### Khách hàng (không cần tài khoản)
1. Vào trang chủ → chọn **"Sản phẩm"** hoặc bấm thẳng vào 1 sản phẩm
2. Chọn số lượng → **"Thêm vào giỏ"**, hoặc **"Đặt hàng nhanh"** trên trang chi tiết sản phẩm
3. Điền thông tin: Họ tên, SĐT, Địa chỉ (Email/Ghi chú không bắt buộc)
4. **Chọn phương thức thanh toán** (danh sách do Admin cấu hình, ví dụ COD hoặc Chuyển khoản ngân hàng)
5. Xác nhận đặt hàng → nhận mã đơn hàng trên trang cảm ơn (nếu chọn phương thức có hiển thị thông tin chuyển khoản, trang sẽ hiện thông tin ngân hàng để khách chuyển tiền)

### Admin / Nhân viên
1. Vào `/dang-nhap`, đăng nhập bằng tài khoản được cấp
2. **Admin**: xem dashboard đầy đủ (kèm doanh thu), vào **"Đơn hàng"** để cập nhật trạng thái, vào **"Sản phẩm"** để thêm/sửa/xoá/ẩn-hiện sản phẩm, vào **"Cài đặt"** để cấu hình thông tin cửa hàng/kinh doanh/vận chuyển/email nhận thông báo đơn hàng mới, đổi mật khẩu hoặc quản lý phiên đăng nhập của chính mình
3. **Nhân viên**: xem dashboard (không có doanh thu), chỉ có quyền vào **"Đơn hàng"** để xem & cập nhật trạng thái — không thấy mục "Sản phẩm" hay "Thanh toán"
4. Bấm **"Đăng xuất"** ở góc trên khi xong việc

**Quản lý phương thức thanh toán** (chỉ admin): vào mục **"Thanh toán"** trên sidebar quản trị (`/admin/phuong-thuc-thanh-toan`) để:
- Thêm phương thức mới (ví dụ "Ví MoMo", "ZaloPay"...) — nhập tên, mô tả, icon
- Sửa phương thức có sẵn — với phương thức có bật "Hiển thị thông tin chuyển khoản", có thể đổi trực tiếp **Ngân hàng / Số tài khoản / Chủ tài khoản**, áp dụng ngay không cần deploy lại
- Gạt nút để **ẩn/hiện** phương thức trên form đặt hàng công khai (không xoá dữ liệu)
- Xoá phương thức không còn dùng — hệ thống sẽ chặn nếu đó là phương thức cuối cùng đang hoạt động (đảm bảo khách luôn có ít nhất 1 lựa chọn thanh toán)

**Tài khoản Admin khởi tạo** (từ migration `0003`):
- Username: `admin`
- Password: `MLNaxFFtc7km` *(nên đổi ngay sau lần đăng nhập đầu tiên qua **"Nhân viên" → sửa tài khoản `admin` → nhập mật khẩu mới**)*

Admin có thể vào mục **"Nhân viên"** trên sidebar quản trị (`/admin/nhan-vien`) để tự tạo tài khoản cho từng nhân viên — không cần chạy lệnh SQL thủ công. Xem chi tiết ở mục 9.

**Đổi mật khẩu của chính mình**: vào mục **"Cài đặt"** → tab **"Thông tin chung"** → panel **"Bảo mật tài khoản"** → **"Đổi mật khẩu"** (`/admin/cai-dat/doi-mat-khau`) — cần nhập đúng mật khẩu hiện tại trước khi đổi. Cũng ở panel này, mục **"Phiên đăng nhập"** (`/admin/cai-dat/phien-dang-nhap`) cho xem danh sách các phiên đăng nhập còn hiệu lực và thu hồi (đăng xuất từ xa) từng phiên khác nếu nghi ngờ bị lộ mật khẩu.

**Nhận thông báo email khi có đơn hàng mới**: Admin vào mục **"Cài đặt"** → tab **"Email & Thông báo"** trên sidebar quản trị (`/admin/cai-dat`) để nhập **Resend API Key** (lấy tại [resend.com/api-keys](https://resend.com/api-keys)) và **email nhận thông báo** (mặc định `hlafreshfarm@gmail.com`). Sau khi lưu, mọi đơn hàng mới từ website sẽ tự động gửi email chi tiết đơn hàng đến địa chỉ này. Admin có thể bấm **"Gửi email test"** để kiểm tra cấu hình trước. Có thể đổi API Key hoặc email nhận bất kỳ lúc nào mà không cần deploy lại.

**Nhận thông báo qua Group Telegram (Admin + Nhân viên)**: Cũng ở mục **"Cài đặt"** → tab **"Email & Thông báo"** (`/admin/cai-dat`), phần **"Group Telegram"** — trang có sẵn hướng dẫn từng bước lấy **Bot Token** (tạo bot qua [@BotFather](https://t.me/BotFather) trên Telegram) và **Chat ID** (ID của Group đã thêm cả Admin + Nhân viên + bot vào). Sau khi nhập và lưu, mọi đơn hàng mới sẽ tự động gửi tin nhắn chi tiết vào Group đó — giúp **cả Admin và Nhân viên đều thấy ngay lập tức**, không phụ thuộc vào việc kiểm tra email. Admin có thể bấm **"Gửi Telegram test"** để kiểm tra cấu hình trước.

**Email xác nhận đơn hàng cho khách**: Nếu khách có điền **email** lúc đặt hàng, hệ thống tự động gửi thêm 1 email xác nhận riêng cho khách (mã đơn hàng, sản phẩm, tổng tiền, và thông tin chuyển khoản SHB nếu khách chọn thanh toán chuyển khoản). Nếu khách không điền email, bước này được bỏ qua, không ảnh hưởng tới việc đặt hàng. Cả email cho khách và email cho chủ shop đều được gửi từ địa chỉ **`donhang@hlafreshfarm.com`** (domain `hlafreshfarm.com` đã xác minh trên Resend).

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

## 9. Quản lý tài khoản nhân viên (qua UI)

Admin có thể tạo/sửa/khoá-mở/xoá tài khoản admin & nhân viên trực tiếp trên trang quản trị, không cần chạy lệnh SQL thủ công:

1. Đăng nhập bằng tài khoản **admin**
2. Vào mục **"Nhân viên"** trên sidebar (`/admin/nhan-vien`) — xem danh sách toàn bộ tài khoản quản trị/nhân viên
3. Bấm **"Thêm tài khoản"** → điền Tên đăng nhập, Họ tên, Mật khẩu (tối thiểu 6 ký tự), chọn Vai trò (`admin`/`staff`) → **"Tạo tài khoản"**
4. Để sửa: bấm **"Sửa"** trên dòng tài khoản tương ứng → có thể đổi Họ tên, Vai trò, đổi Mật khẩu (để trống = giữ mật khẩu cũ), bật/tắt Hoạt động
5. Để khoá/mở hoặc xoá: dùng nút tương ứng trên danh sách (có xác nhận trước khi xoá)

**Cơ chế bảo vệ** (áp dụng ở cả UI và server):
- Không thể tự khoá, tự xoá, hoặc tự đổi vai trò/tự tắt hoạt động tài khoản **của chính mình** đang đăng nhập
- Không thể hạ quyền (`admin` → `staff`), khoá, hoặc xoá **Quản trị viên cuối cùng** — hệ thống luôn đảm bảo còn ít nhất 1 admin đang hoạt động
- Xoá tài khoản sẽ tự dọn các session liên quan trước (tránh lỗi ràng buộc khoá ngoại với bảng `sessions`)

### Cách khác: tạo qua `wrangler d1 execute` (fallback khi cần script hàng loạt)

```bash
cd /home/user/webapp

# 1. Tạo password hash bằng Node.js (thay 'MatKhauMoi123' bằng mật khẩu thật)
node -e "
const crypto = require('crypto').webcrypto;
(async () => {
  const password = 'MatKhauMoi123';
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const km = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' }, km, 256);
  console.log(Buffer.from(salt).toString('hex') + ':' + Buffer.from(bits).toString('hex'));
})();
"

# 2. Insert vào D1 (local hoặc production, thêm --local nếu là local)
npx wrangler d1 execute hlafreshfarm-production --local --command="INSERT INTO admin_users (username, password_hash, full_name, role, is_active) VALUES ('tenđangnhap', 'HASH_VUA_TAO', 'Họ Tên Nhân Viên', 'staff', 1);"
```

## 10. Những phần chưa hoàn thiện / gợi ý phát triển tiếp

- ❌ **Chưa deploy production** — đang chờ chọn phương án triển khai Cloudflare (BYOK hoặc Genspark-hosted), xem [`DEPLOY.md`](./DEPLOY.md)
- ⚠️ **Module Khuyến mãi (v2.6.0) mới chỉ hoàn thiện phía Admin** — quản lý (CRUD/lọc/xuất CSV) đã đầy đủ, nhưng **chưa tích hợp mã khuyến mãi vào luồng đặt hàng công khai**: `src/routes/order.ts` (API `/api/order`) chưa nhận/validate `promotion_code`, `OrderModals.tsx`/`ProductDetailParts.tsx` (form giỏ hàng/đặt hàng nhanh) chưa có ô nhập mã, `public/static/app.js` chưa gửi mã lên server; các hàm data-access cần thiết (`validatePromotionForCheckout()`, `buildIncrementUsedCountStatement()` trong `db-promotions.ts`) đã viết sẵn nhưng chưa được gọi — vì vậy `used_count` và "Doanh thu từ KM" hiện tại luôn bằng 0
- ✅ **Trang "Đổi mật khẩu" tự phục vụ đã hoàn thành (v2.7.0)** — xem mục 2, 3 (`/admin/cai-dat/doi-mat-khau`)
- ⚠️ **Module Cài đặt (v2.7.0)**: phí vận chuyển (tab "Vận chuyển") mới chỉ lưu cấu hình, **chưa nối vào `order.ts`** để tính phí ship thật lúc đặt hàng; 2FA chỉ là placeholder UI "Sắp có", chưa có hạ tầng thật; tab "Nhật ký hoạt động" đang gộp tạm từ đơn hàng + giao dịch kho, chưa có bảng nhật ký hệ thống riêng (đăng nhập/đổi cài đặt)
- ⚠️ `GET /api/order` hiện **chưa có xác thực** — nên chuyển sang dùng route `/admin/don-hang` (đã có xác thực) và deprecate endpoint JSON thô này
- ✅ Đã có gửi email thông báo đơn hàng mới tới `hlafreshfarm@gmail.com` qua Resend (`/admin/cai-dat`), email xác nhận đơn hàng gửi tới khách hàng (nếu có điền email), cả 2 gửi từ `donhang@hlafreshfarm.com`, và thông báo đơn hàng mới qua Group Telegram (Admin + Nhân viên) — chưa có gửi SMS/Zalo OA xác nhận cho khách
- ⚠️ Chưa có thanh toán online tự động xác nhận (chuyển khoản hiện là thủ công — khách chuyển tiền, admin xác nhận bằng mắt qua sao kê)
- ⚠️ Chưa có phân trang/tìm kiếm cho danh sách đơn hàng/sản phẩm khi số lượng lớn
- 💡 Có thể thêm rate-limit ở tầng server (hiện chỉ có ở client) để chống spam triệt để hơn
- 💡 Có thể thêm ảnh sản phẩm dạng WebP responsive (`srcset`) để tối ưu tốc độ tải trên di động
- 💡 Có thể thêm log lịch sử thay đổi trạng thái đơn hàng (ai đổi, khi nào)
- ✅ Dashboard/Tổng quan (v2.4.1), Đơn hàng (v2.5.4), Sản phẩm (v2.5.5), **Danh mục (v2.5.6, module mới)**, **Kho hàng (v2.5.7, module mới)**, **Khách hàng (v2.5.8)**, **Báo cáo (v2.5.9, module mới)**, **Khuyến mãi (v2.6.0, module mới)** và **Cài đặt (v2.7.0, thiết kế lại 7 tab)** đã được thiết kế lại theo ảnh mockup tham khảo — **các trang quản trị còn lại (Nhân viên, Phương thức thanh toán) vẫn dùng giao diện cũ**, chưa được đồng bộ theo phong cách mới; nên làm tiếp ở phiên bản sau để toàn bộ admin panel nhất quán
- ✅ **Module Khách hàng thiết kế lại theo ảnh tham chiếu đã hoàn thành (v2.5.8)**: 5 KPI kèm % thay đổi theo tháng + 4 tab lọc nhanh (thay dropdown phân loại cũ) + phân loại (VIP/Thân thiết/Tiềm năng mới/Mới/Không hoạt động) + tìm kiếm/sắp xếp/phân trang thật + hồ sơ chi tiết (đơn hàng gần đây + ghi chú nội bộ có thể chỉnh sửa) + xuất CSV — xem mục 2 và 3
  - ⚠️ **Hạn chế cần biết**: vì chưa có bảng `customers` riêng, khách hàng (ở cả module này và widget "Khách hàng mới" trên Dashboard) được suy ra từ **số điện thoại** trong `orders` — nếu 2 người dùng chung SĐT (hiếm) sẽ bị gộp làm 1 khách hàng; nếu khách đổi SĐT sẽ bị tính là khách mới; nếu sau này có tài khoản khách hàng thật nên chuyển sang đếm theo `customer_id`
  - ⚠️ **Quy mô dữ liệu thật hiện rất nhỏ** (3 khách hàng/4 đơn hàng) so với ảnh tham chiếu (2.486 khách hàng) — toàn bộ UI/tính năng (5 KPI, 4 tab, phân trang, avatar) đã xây đầy đủ và đúng theo ảnh, số liệu sẽ hiển thị đúng tỉ lệ thật khi dữ liệu tăng lên, không có dữ liệu giả được thêm vào
  - 💡 Có thể mở rộng sau: cho khách tự tạo tài khoản (email/password) để có bảng `customers` chính thức, gửi email marketing/khuyến mại theo phân loại VIP
- ✅ **Module Kho hàng đã hoàn thành (v2.5.7)**: xây mới hoàn toàn theo ảnh giao diện tham chiếu, thêm **sổ giao dịch kho** (`stock_transactions`) với 3 loại Nhập/Xuất/Kiểm kho, cập nhật tồn kho nguyên tử qua `db.batch()`, chặn xuất kho vượt tồn kho hiện tại — xem mục 2, 3, 4
  - 💡 Tồn kho (`stock_quantity`) **vẫn có thể chỉnh trực tiếp** qua form Sửa sản phẩm mà không ghi vào sổ giao dịch — nên khoá trường này trên form Sản phẩm và chỉ cho chỉnh qua module Kho hàng nếu cần lịch sử tuyệt đối chính xác
  - 💡 **Chưa tự trừ kho khi có đơn hàng mới** — đặt hàng qua `/api/order` chưa tự tạo giao dịch "Xuất kho"; cần bổ sung nếu muốn theo dõi tồn kho chính xác theo thời gian thực ngay khi khách đặt hàng (không cần Admin ghi nhận xuất kho thủ công riêng)
- ✅ **Module Phương thức thanh toán đã hoàn thành (v2.5.0)**: Thêm/Sửa/Xoá + ẩn/hiện từng phương thức, tuỳ chỉnh thông tin ngân hàng (Ngân hàng/Số tài khoản/Chủ tài khoản), bảo vệ không cho ẩn/xoá phương thức cuối cùng — toàn bộ luồng khách hàng (form đặt hàng, validate đơn, email, Telegram, trang cảm ơn) và hiển thị ở trang quản trị (Đơn hàng, Khách hàng) đều đã chuyển sang đọc động từ D1 — xem mục 2, 3, 4
  - 💡 Có thể mở rộng sau: cho phép sắp xếp lại thứ tự phương thức bằng kéo-thả (hiện chỉnh `sort_order` qua form); thêm loại phương thức thanh toán online tự động xác nhận (ví dụ cổng thanh toán VNPay/MoMo) thay cho chuyển khoản thủ công
- ✅ **Giao diện `/contact` + thông báo liên hệ mới đã hoàn thành (v2.5.3)**: đồng bộ giao diện đúng theo `contact.html` (breadcrumb, section trích dẫn, 3 thẻ "liên hệ về điều gì", form tách section riêng, 3 thẻ liên hệ trực tiếp, bản đồ embed, section "Chúng tôi là ai", CTA 2 nút), và `POST /api/contact` giờ tự động gửi email (Resend) + tin nhắn Telegram tới Admin/Nhân viên mỗi khi có người liên hệ, tái sử dụng đúng hạ tầng của thông báo đơn hàng — xem mục 2
- ✅ **Module Đơn hàng thiết kế lại hoàn toàn (v2.5.4)**: giao diện đúng theo ảnh tham chiếu SaaS Admin Dashboard (tab trạng thái, 6 KPI, bảng + phân trang, sidebar Bộ lọc/Doanh thu/Hỗ trợ), thêm tạo đơn hàng thủ công, trang chi tiết đơn hàng, xuất Excel/CSV — toàn bộ số liệu lấy thật từ D1, không dùng số liệu giả trong ảnh mẫu — xem mục 2, 3
  - 💡 Đơn hàng tạo thủ công từ Admin (`source='admin'`) hiện **chưa gửi email/Telegram thông báo** (khác với đơn khách tự đặt qua website) — vì Admin đã biết ngay lúc tạo; có thể bổ sung sau nếu cần thông báo cho Nhân viên khác biết

## 11. Trạng thái triển khai

| Môi trường | Trạng thái | Ghi chú |
|---|---|---|
| Local (sandbox) | ✅ Hoạt động | Build thành công, migration 0001-0011 đã áp dụng D1 local, chạy qua PM2, đã test toàn bộ route công khai + luồng đặt hàng (COD & chuyển khoản) + đăng nhập admin/staff + phân quyền + CRUD sản phẩm (kèm tồn kho) + cập nhật trạng thái đơn hàng + CRUD tài khoản nhân viên + **gửi email thông báo đơn hàng mới (chủ shop) và email xác nhận đơn hàng (khách hàng) qua Resend, từ domain đã xác minh `donhang@hlafreshfarm.com` (đã test gửi thật thành công)** + **thông báo Group Telegram** (form lưu/gửi test đã kiểm tra luồng xử lý đúng, chờ admin nhập Bot Token/Chat ID thật để kích hoạt) + **Dashboard/Tổng quan thiết kế lại (v2.4.1)** với dữ liệu thật từ D1 (KPI, biểu đồ doanh thu 7 ngày, đơn hàng mới nhất, sản phẩm bán chạy, sản phẩm sắp hết hàng — đã kiểm tra cả 2 vai trò admin/staff) + **Module Khách hàng đầy đủ (v2.4.2)**: danh sách/phân loại/tìm kiếm/lọc/sắp xếp/hồ sơ chi tiết/xuất CSV đã test qua curl (danh sách, lọc theo segment, tìm kiếm, sắp xếp, chi tiết khách hàng, xuất CSV toàn bộ và từng khách) và Playwright (console trình duyệt không lỗi) + **Module Phương thức thanh toán đầy đủ (v2.5.0)**: CRUD + ẩn/hiện + bảo vệ phương thức cuối cùng đã test qua curl (thêm/sửa/xoá, toggle ẩn/hiện, chặn ẩn/xoá phương thức cuối cùng); toàn bộ luồng khách hàng (`/products`, 6 trang chi tiết sản phẩm, `POST /api/order` với cả mã hợp lệ/không hợp lệ, `/thanks`) và trang quản trị (Đơn hàng, Khách hàng) đã test end-to-end xác nhận đọc đúng dữ liệu động từ D1, không còn hằng số hard-code + **giao diện `/contact` đồng bộ theo mẫu và thông báo liên hệ mới (v2.5.3)**: đã test `POST /api/contact` end-to-end — lưu D1 thành công, gửi email qua Resend thành công, gọi Telegram đúng luồng (chỉ báo lỗi Bot Token do cấu hình sẵn có, không phải lỗi code) + **Module Đơn hàng thiết kế lại theo ảnh tham chiếu (v2.5.4)**: đã test qua curl toàn bộ luồng mới — danh sách + lọc theo trạng thái/khách hàng, chi tiết đơn hàng, xuất CSV, tạo đơn hàng thủ công (`source='admin'`), cập nhật trạng thái từ trang chi tiết; số liệu 6 KPI + tab trạng thái + tổng quan doanh thu đều khớp dữ liệu D1 thật; đã dọn sạch dữ liệu đơn hàng test; regression toàn bộ trang admin + công khai khác vẫn HTTP 200 + **Module Danh mục xây mới (v2.5.6)**: CRUD + ẩn/hiện (lan truyền ẩn sản phẩm bên trong trên `/products`) + bảo vệ xoá khi còn sản phẩm, đã test qua curl toàn bộ luồng + **Module Kho hàng xây mới (v2.5.7)**: migration 0009 (`stock_transactions`) áp dụng D1 local, đã test qua curl toàn bộ 9 route mới (danh sách tồn kho + lọc, xuất CSV, 3 tab lịch sử Nhập/Xuất/Kiểm kho, 3 form ghi nhận giao dịch); đã test **Nhập kho** (+10, tồn kho cộng đúng), **Xuất kho** (-5 hợp lệ trừ đúng; qty=9999 vượt tồn kho bị chặn đúng, không ghi D1), **Kiểm kho** (đếm thực tế 20 vs tồn trước 23 → tự tính lệch -3 đúng); phát hiện và sửa 1 lỗi (nhãn trạng thái dùng sai `getProductStatus()` thay vì `getStockLevel()`) trước khi hoàn tất; đã dọn sạch dữ liệu giao dịch test và khôi phục tồn kho gốc; regression toàn bộ route khác vẫn HTTP 200 + **Module Khách hàng thiết kế lại theo ảnh tham chiếu (v2.5.8)**: migration 0010 (`customer_notes`) áp dụng D1 local, thêm phân loại `Tiềm năng` mới, thêm hàm tính % thay đổi theo tháng (`getCustomersSummaryThisMonth/LastMonth`); đã test qua curl toàn bộ luồng mới — danh sách + 4 tab lọc (Tất cả/Mới/Thân thiết/Tiềm năng), phân trang, chi tiết khách hàng, lưu/đọc lại ghi chú nội bộ (`POST /admin/khach-hang/:phone/ghi-chu`), xuất CSV toàn bộ và từng khách; đã xác nhận đúng số liệu thật (3 khách hàng, 4 đơn hàng); regression toàn bộ trang admin + công khai khác vẫn HTTP 200 + **Module Báo cáo xây mới (v2.5.9)**: 6 KPI + 4 biểu đồ Chart.js + panel Tổng kết, dùng tỷ suất lợi nhuận ước tính 35% (ghi rõ "(ước tính)"), thay "Tỷ lệ hoàn đơn" bằng "Tỷ lệ khách hàng quay lại" (dữ liệu thật); đã test qua curl 4 mốc lọc nhanh (7/30/90/365 ngày) + khoảng ngày tuỳ ý + xuất CSV; regression toàn bộ route khác vẫn HTTP 200 + **Module Khuyến mãi xây mới (v2.6.0)**: migration 0011 (`promotions` + 2 cột mới trên `orders`) áp dụng D1 local (có `ResetSandbox` giữa quá trình do sandbox treo, đã xác nhận không mất file); phát hiện và sửa 1 lỗi `D1_ERROR: ambiguous column name: is_active` (tách `STATUS_CASE_SQL`/`STATUS_CASE_SQL_P`); đã test qua curl toàn bộ luồng CRUD — tạo đủ cả 5 loại khuyến mãi (freeship/percent/amount/combo/points) và cả 3 trạng thái (đang diễn ra/sắp diễn ra/đã kết thúc), 3 tab lọc trạng thái, khuyến mãi áp dụng theo danh mục thật (hiển thị đúng "Nhang Thơm" thay "Tất cả sản phẩm"), sửa (mã bị khoá đúng), xuất CSV (UTF-8 BOM đúng), **bảo vệ xoá** (chặn đúng khi `used_count > 0`, cho xoá đúng khi `used_count = 0`); ⚠️ **chưa tích hợp mã khuyến mãi vào luồng đặt hàng công khai** (`/api/order`, form giỏ hàng/đặt hàng nhanh) — xem mục 10; regression toàn bộ trang admin + công khai khác vẫn HTTP 200 |
| Production (Cloudflare Pages) | ❌ Chưa deploy | Chờ chọn phương án deploy — xem [`DEPLOY.md`](./DEPLOY.md) |

**Cập nhật lần cuối**: 2026-07-28 — thiết kế lại trang chi tiết sản phẩm `/products/khoai-deo-quang-binh` theo tài liệu marketing tham chiếu (v2.13.0): mở rộng từ 8 lên 14 khối, chủ đề màu hổ phách (`theme-khoaideoqb`, `.gradient-khoai` có sẵn, CSS mới `.badge-khoai`), tái sử dụng `.process-step-box` cho quy trình làm khoai deo 6 bước, thêm khối "Khoai Deo Là Gì?", "Nguồn Gốc", "Mùi Vị & Cảm Nhận", "Cách Dùng & Bảo Quản", "Đối Tượng Sử Dụng", "Thông Tin Sản Phẩm & Giá", CTA "Liên Hệ Đặt Số Lượng Lớn", "Phù Hợp Làm Quà Tặng" (loại bỏ 2 ảnh bao bì thương hiệu bên thứ ba, thay bằng icon/value-card), "Cam Kết Từ HLA FreshFarm" + FAQ 6 câu, dùng hằng số chung `SITE_PHONE`/`SITE_PHONE_LINK` — xem chi tiết ở mục "Trang chủ khách hàng" và `CHANGELOG.md`. (Trước đó v2.12.0 thiết kế lại `/products/hong-treo-gio`; v2.11.0 thiết kế lại `/products/nu-tram`; v2.10.0 thiết kế lại `/products/nu-thao-moc`; v2.9.0 thiết kế lại `/products/nu-vetiver`; v2.6.0 thêm **Module Khuyến mãi**: quản lý khuyến mãi đầy đủ (5 loại, CRUD, lọc theo trạng thái, áp dụng theo danh mục, bảo vệ xoá theo lượt sử dụng, xuất CSV) — phía Admin đã hoàn thiện, **chưa tích hợp vào luồng đặt hàng công khai**.)
