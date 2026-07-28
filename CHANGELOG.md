# Changelog

Tất cả các thay đổi đáng chú ý của dự án **HLA FreshFarm** được ghi lại tại đây.

Định dạng dựa theo [Keep a Changelog](https://keepachangelog.com/vi/1.0.0/), phiên bản theo [Semantic Versioning](https://semver.org/lang/vi/).

---

## [Chưa phát hành]

### Dự kiến
- Deploy chính thức lên Cloudflare Pages production
- Tích hợp mã khuyến mãi vào luồng đặt hàng công khai (`/api/order`, modal giỏ hàng, modal đặt hàng nhanh) — hạ tầng data-access (`validatePromotionForCheckout()`, `buildIncrementUsedCountStatement()`) đã sẵn sàng ở v2.6.0, chưa nối vào checkout
- Xây hạ tầng xác thực 2 lớp (2FA) thật — hiện chỉ hiển thị nhãn "Sắp có" ở tab Bảo mật
- Nối `shipping_default_fee`/`shipping_freeship_threshold` (Cài đặt → Vận chuyển) vào tính phí ship thật lúc đặt hàng — hiện chỉ lưu cấu hình, chưa dùng ở `order.ts`
- Bảng nhật ký hệ thống riêng (đăng nhập/đổi cài đặt...) — tab "Nhật ký hoạt động" hiện đang gộp tạm từ đơn hàng mới + giao dịch kho

---

## [2.13.0] — 2026-07-28

### Thay đổi (Changed) — thiết kế lại trang chi tiết sản phẩm công khai `/products/khoai-deo-quang-binh`

- **`KhoaiDeo.tsx` viết lại hoàn toàn từ 8 lên 14 khối nội dung**, giữ nguyên cấu trúc/Layout/component chung (`QuickOrderButton`, `PriceBlock`, `ProductToastAndSpinner`, `QuickOrderFormModal`) và bố cục/spacing/typography (`heading-font`, `section-padding`) đang dùng toàn site — bám sát file HTML marketing tham chiếu `khoai-deo-quang-binh.html` (1204 dòng) do người dùng cung cấp, kèm ảnh gallery tham chiếu
- **Chủ đề màu hổ phách riêng cho dòng Khoai Deo Quảng Bình** — dùng cặp màu `#f59e0b`/`#d97706` (amber sáng/đậm) của tài liệu tham chiếu, khớp với class `theme-khoaideoqb` đã có sẵn trong `styles.css` (`.theme-khoaideoqb .price-sale`, `.theme-khoaideoqb .btn-*`) và tái sử dụng `.gradient-khoai` đã có sẵn (`linear-gradient(135deg, #f59e0b 0%, #d97706 100%)`, trước đó chưa được dùng ở trang nào)
- **CSS mới trong `styles.css`**: chỉ thêm duy nhất `.badge-khoai` (nền gradient `#f59e0b`→`#d97706`, chữ trắng, bo tròn — đặt cạnh `.badge-orange` có sẵn); **sửa 1 giả định sai từ trước** — `.badge-khoai` được cho là đã tồn tại nhưng khi kiểm tra lại bằng `grep` thì không có, đã bổ sung đúng; toàn bộ các class cấu trúc còn lại (`.quote-large`, `.contact-card`, `.gallery-image`, `.process-step-box`/`.process-step-icon`, `.commitment-card`, `.faq-item`/`.faq-summary`/`.faq-chevron`/`.faq-answer`, `.beige-bg`, `.gradient-bg`, `.hero-overlay`, `.floating`) đều tái sử dụng nguyên trạng, không tạo thêm class trùng lặp
- **14 khối nội dung theo tài liệu tham chiếu**: Hero (ảnh nền động `p.image` qua `.hero-overlay`, 3 pill thống kê, ảnh floating), "Khoai Deo Là Gì?" (`.badge-warm`, 3 value-card: 100% Tự Nhiên/Phơi Khô Thủ Công/Mùi Vị Quê Hương), "Nguồn Gốc" (2 cột chữ + ảnh thật `khoai-deo-quang-binh.webp`, `.beige-bg`), "Quy Trình Làm" 6 bước (Chọn Khoai Lang→Rửa & Hấp→Bóc Vỏ & Giã→Ủ Men→Cán Mỏng & Phơi Nắng→Đóng Gói, tái sử dụng `.process-step-box`/`.process-step-icon`, nền `.gradient-khoai`), "Mùi Vị & Cảm Nhận" (`.gradient-bg` tối, 2 cột Mùi Vị/Cảm Nhận), "Cách Dùng & Bảo Quản" (2 cột trắng: Cách Dùng 4 mục/Bảo Quản 5 mục), "Đối Tượng Sử Dụng" (6 thẻ icon: Trẻ Em/Người Lớn/Người Cao Tuổi/Du Khách/Người Xa Quê/Quà Biếu), Đặt hàng/CTA chính (`id="order-form"`, `.gradient-khoai`), "Thông Tin Sản Phẩm & Giá" (bảng thông tin cơ bản + bảng giá theo số lượng + box "Cam Kết HLA FreshFarm" 4 dấu tick), CTA "Liên Hệ Đặt Số Lượng Lớn" (mới, theo pattern chung, `.beige-bg` + emoji floating), "Phù Hợp Làm Quà Tặng" (4 value-card icon: Quà Thăm Nhà/Quà Du Lịch/Quà Người Thân/Quà Doanh Nghiệp), "Cam Kết Từ HLA FreshFarm" (nền tối `#3d2f24`, 5-icon commitment-card, theo pattern chung toàn site), FAQ 6 câu hỏi (native `<details>/<summary>`), CTA cuối trang
- **Đổi số điện thoại về hằng số chung của site**: chuyển từ hardcode cũ sang `SITE_PHONE`/`SITE_PHONE_LINK` nhập từ `Layout.tsx`, đồng bộ với `nhang-vetiver`, `nu-vetiver`, `nu-thao-moc`, `nu-tram`, `hong-treo-gio`
- **Loại bỏ hoàn toàn 2 ảnh bao bì mang thương hiệu bên thứ ba trong bộ ảnh người dùng tải lên**: ảnh "Khoai Deo QB" (túi kraft kèm trang Facebook "đặc sản khoai deo quảng bình"/SĐT 0349.792.066 — không phải kênh liên hệ của HLA FreshFarm) và ảnh "Khoai Gieo" (bao bì Linh Hương/nhãn OCOP của cơ sở khác) — cả 2 đều KHÔNG được nhúng vào trang, thay bằng icon/value-card ở khối "Đối Tượng Sử Dụng" và "Phù Hợp Làm Quà Tặng", theo đúng tiền lệ đã áp dụng ở `nu-thao-moc`/`nu-vetiver` khi gặp ảnh stock/thương hiệu khác trong bộ ảnh tham chiếu
- **Ảnh dùng lại 100% ảnh thật đã có trong `public/static/images/`**: `khoai-deo-quang-binh-gb.webp` (Hero + ảnh floating, WEBP 800×533), `khoai-deo-quang-binh.webp` (khối "Nguồn Gốc", WEBP 956×1276) — không tải ảnh mới
- **Dữ liệu động lấy từ D1 thật** (`p.id=6`, `p.sku=HLA-DRY-SWEETPOTATO-STD`, `p.price_sale=80.000đ`, `p.price_original=120.000đ`, `p.unit="500g / túi"`, `p.badge="Đặc Sản Quê"`, `p.image`) — không bịa số liệu mới, bảng giá theo số lượng (1 túi/3 túi/5 túi/10+ túi giá sỉ) giữ đúng theo tài liệu tham chiếu

### Đã kiểm tra (Verified)
- `npm run build` thành công, không lỗi TypeScript/JSX (`dist/_worker.js` 552.28 kB, gzip 115.19 kB, built in 18.56s)
- `GET /products/khoai-deo-quang-binh` trả 200, đủ 13 `<h2>`, 6 `.faq-item`, 14 `<section>`, cả 2 ảnh thật đều xuất hiện trong HTML trả về, class `theme-khoaideoqb`/`badge-khoai` đúng, giá đúng 80.000đ/120.000đ, đơn vị "500g" đúng, tag HTML cân bằng (191 `<div>`/`</div>`)
- Không có console error khi tải trang (kiểm tra qua Playwright, chỉ có cảnh báo Tailwind CDN vốn có toàn site); tiêu đề trang đúng "Khoai Deo Quảng Bình - Đặc Sản Quê - Nắng Gió Của Đất Cát | HLA FreshFarm"
- Trang `/products` xác nhận có liên kết đúng tới `/products/khoai-deo-quang-binh` và hiển thị tên "Khoai Deo Quảng Bình"
- Regression: `/`, `/products`, `/products/nhang-vetiver`, `/products/nu-vetiver`, `/products/nu-thao-moc`, `/products/nu-tram`, `/products/hong-treo-gio`, `/products/khoai-deo-quang-binh`, `/about`, `/contact`, `/video` đều trả 200 sau khi thêm CSS mới

---

## [2.12.0] — 2026-07-25

### Thay đổi (Changed) — thiết kế lại trang chi tiết sản phẩm công khai `/products/hong-treo-gio`

- **`HongTreoGio.tsx` mở rộng từ 8 lên 16 khối nội dung**, giữ nguyên cấu trúc/Layout/component chung (`QuickOrderButton`, `PriceBlock`, `ProductToastAndSpinner`, `QuickOrderFormModal`) và bố cục/spacing/typography (`heading-font`, `section-padding`) đang dùng toàn site — bám sát file HTML marketing tham chiếu `hong-treo-gio.html` (1123 dòng) do người dùng cung cấp, kèm ảnh gallery tham chiếu
- **Chủ đề màu cam riêng cho dòng Hồng Treo Gió** — dùng cặp màu `#ff7a50`/`#ff5722` (cam sáng/cam đậm) của tài liệu tham chiếu, khớp với class `theme-hongtreogio` đã có sẵn trong `styles.css` (`.theme-hongtreogio .price-sale`, `.theme-hongtreogio .btn-*`) và tái sử dụng `.gradient-orange` đã có sẵn (`linear-gradient(135deg, #ff7a50 0%, #ff5722 100%)`, trước đó chưa được dùng ở trang nào)
- **CSS mới trong `styles.css`**: chỉ thêm duy nhất `.badge-orange` (nền `#ff7a50`, chữ trắng, bo tròn — đặt cạnh `.badge-incense` có sẵn) để dùng cho các badge chủ đề cam của trang này; khối "Quy Trình 5 Bước" tái sử dụng `.process-step-box`/`.process-step-icon` đã có sẵn từ `NhangVetiver.tsx` (banner quy trình sản xuất) thay vì tạo mới `.process-step`/`.process-number` như tài liệu tham chiếu tự định nghĩa; toàn bộ các class cấu trúc còn lại (`.quote-large`, `.contact-card`, `.commitment-card`, `.faq-item`/`.faq-summary`/`.faq-chevron`/`.faq-answer`, `.beige-bg`, `.gradient-bg`, `.gradient-green`, `.badge-green`, `.gallery-image`, `.floating`, `.hero-overlay`) đều tái sử dụng nguyên trạng, không tạo thêm class trùng lặp
- **16 khối nội dung theo tài liệu tham chiếu**: Hero (ảnh nền `hong-treo-gio-bg.webp` qua `.hero-overlay`), câu mở đầu, "Hồng Treo Gió Là Gì?" (phương pháp Hoshigaki, không sấy nhiệt/không đường/không bảo quản), "Nguồn Gốc" (100% hồng Đà Lạt chín cây, 3 thẻ), "Quy Trình 5 Bước" (Tuyển Chọn/Gọt Vỏ/Phơi Gió/Massage/Hoàn Thành, dùng `.process-step-box`), "Hương Vị & Trải Nghiệm" (`gradient-bg` tối, 2 cột), "Dinh Dưỡng" (Chất Xơ/Vitamin A,C/Khoáng Chất + "Phù hợp cho"), Đặt hàng/CTA chính (`id="order-form"`, `.gradient-orange`), "Thành Phần & Cam Kết", "Hướng Dẫn Sử Dụng & Bảo Quản" (2 khối gradient cam/xanh), "Thông Tin Sản Phẩm" (`gradient-bg` tối, 4 cột: Khối Lượng/Hạn Sử Dụng/Sản Xuất/Giấy Phép), CTA "Liên Hệ Đặt Số Lượng Lớn" (mới, theo pattern chung), "Phù Hợp Làm Quà Biếu" (3 ảnh gallery thật + 3 value-card), "Cam Kết Từ HLA FreshFarm" (mới, theo pattern chung toàn site, màu nhấn cam nhạt `#ffab91`), FAQ 6 câu hỏi (mới), CTA cuối trang
- **Đổi số điện thoại về hằng số chung của site**: chuyển từ không có/hardcode sang `SITE_PHONE`/`SITE_PHONE_LINK` (`0972 726 829`/`tel:0972726829`) nhập từ `Layout.tsx`, đồng bộ với `nhang-vetiver`, `nu-vetiver`, `nu-thao-moc`, `nu-tram`
- **Khác biệt với các trang trước: giữ lại ảnh gallery "Phù Hợp Làm Quà Biếu" của tài liệu tham chiếu** vì đây là 3 ảnh brand asset thật đã có sẵn trong `public/static/images/` (`hop-qua.webp`, `qua-tang-nguoi-lon-tuoi.webp`, `qua-tang-suc-khoe-tinh-te.webp`), không phải ảnh stock ngoài thương hiệu như các trang trước — không dùng các ảnh không liên quan trong bộ ảnh người dùng tải lên (máy đào Volvo, logo HLA rời, ảnh người/nông trại/văn phòng stock chung, ảnh Nhang/Nụ Vetiver, ảnh Nụ Trầm, Khoai Deo QB/Khoai Gieo)
- **Ảnh dùng lại 100% ảnh thật đã có trong `public/static/images/`**: `hong-treo-gio-bg.webp` (Hero), `hong-treo-gio1.webp` (ảnh sản phẩm D1 + khối "Là Gì?"), `hong-treo-gio-da-lat.webp` (khối "Hương Vị"), `hop-qua.webp`, `qua-tang-nguoi-lon-tuoi.webp`, `qua-tang-suc-khoe-tinh-te.webp` (khối "Quà Biếu") — không tải ảnh mới
- **Dữ liệu động lấy từ D1 thật** (`p.sku=HLA-DRY-PERSIMMON-STD`, `p.price_sale=200.000đ`, `p.price_original=280.000đ`, `p.unit="500g / túi"`, `p.badge="Quà Tết Cao Cấp"`, `p.image`) — không bịa số liệu mới

### Đã kiểm tra (Verified)
- `npm run build` thành công, không lỗi TypeScript/JSX (`dist/_worker.js` 532.85 kB)
- `GET /products/hong-treo-gio` trả 200, đủ 14 `<h2>`, 6 `.faq-item`, 16 `<section>`, cả 6 ảnh thật đều xuất hiện trong HTML trả về, class `theme-hongtreogio` đúng, giá đúng 200.000đ/280.000đ, số điện thoại `0972 726 829` đúng, tag HTML cân bằng (172 `<div>`/`</div>`)
- Không có console error khi tải trang (kiểm tra qua Playwright, chỉ có cảnh báo Tailwind CDN vốn có toàn site)
- Regression: `/`, `/products`, `/products/nhang-vetiver`, `/products/nu-vetiver`, `/products/nu-thao-moc`, `/products/nu-tram`, `/products/hong-treo-gio`, `/products/khoai-deo-quang-binh`, `/about`, `/contact`, `/video` đều trả 200 sau khi thêm CSS mới

---

## [2.11.0] — 2026-07-24

### Thay đổi (Changed) — thiết kế lại trang chi tiết sản phẩm công khai `/products/nu-tram`

- **`NuTram.tsx` mở rộng từ 6 lên 17 khối nội dung**, giữ nguyên cấu trúc/Layout/component chung (`QuickOrderButton`, `PriceBlock`, `ProductToastAndSpinner`, `QuickOrderFormModal`) và bố cục/spacing/typography (`heading-font`, `section-padding`) đang dùng toàn site — bám sát file HTML marketing tham chiếu `nu-tram.html` (1134 dòng) do người dùng cung cấp
- **Chủ đề màu vàng ấm/nâu riêng cho dòng Nụ Trầm** — dùng cặp màu `#c9a76b`/`#9d7f4d` (warm-gold/darker-warm-brown) của tài liệu tham chiếu, khớp với class `theme-nutram` đã có sẵn trong `styles.css`, tái sử dụng `.gradient-incense` đã có sẵn (`linear-gradient(135deg, #c9a76b 0%, #9d7f4d 100%)`, trước đó chưa được dùng ở trang nào)
- **CSS mới trong `styles.css`**: chỉ thêm duy nhất `.badge-incense` (nền `#c9a76b`, chữ `#3d2f24`, bo tròn — đặt cạnh `.badge-warm` có sẵn) để phân biệt với `.badge-warm` (#d4a574, đã dùng cho nu-thao-moc) và `.badge-earth` (#8b6f47, đã dùng cho nu-vetiver); toàn bộ các class cấu trúc còn lại (`.quote-large`, `.contact-card`, `.commitment-card`, `.faq-item`/`.faq-summary`/`.faq-chevron`/`.faq-answer`, `.beige-bg`, `.gradient-bg`, `.gradient-earth`) đều tái sử dụng nguyên trạng, không tạo thêm class trùng lặp
- **17 khối nội dung theo tài liệu tham chiếu**: Hero, câu mở đầu thiền tịnh, "Nụ Trầm Là Gì?", "Nguồn Gốc & Chất Liệu" (93% bột trầm/7% keo bời lời), CTA giữa trang, "Hương Trầm & Cảm Nhận", "Thời Gian & Cách Dùng", Đặt hàng/CTA chính (`id="order-form"`), "Công Dụng & Ứng Dụng", CTA "Liên Hệ Đặt Số Lượng Lớn" (mới, theo pattern `.gradient-bg` tối, không có tiền lệ trực tiếp ở NuVetiver.tsx), "Giá Trị Phong Thủy" (mới), "Thành Phần & Cam Kết" (mới), "Thông Tin Sản Phẩm" (mới), "Phù Hợp Làm Quà Tặng" (mới, thay 3 ảnh stock Unsplash trong tài liệu tham chiếu bằng icon value-card), "Cam Kết Từ HLA FreshFarm" (mới, theo pattern chung toàn site, màu nhấn vàng ấm `#d9bd82`), FAQ 6 câu hỏi (mới), CTA cuối trang
- **Đổi số điện thoại về hằng số chung của site**: chuyển từ số cứng cũ sang `SITE_PHONE`/`SITE_PHONE_LINK` (`0972 726 829`/`tel:0972726829`) nhập từ `Layout.tsx`, đồng bộ với `nhang-vetiver`, `nu-vetiver`, `nu-thao-moc`
- **Loại bỏ hoàn toàn ảnh stock ngoài thương hiệu trong tài liệu tham chiếu** (3 ảnh Unsplash trong khối "Phù Hợp Làm Quà Tặng") — thay bằng 3 icon value-card (thiền/thư giãn/cân bằng); không dùng các ảnh không liên quan trong bộ ảnh người dùng tải lên (máy đào Volvo, logo HLA rời, ảnh người/nông trại/văn phòng stock chung, Hồng Treo Gió, Khoai Deo/Khoai Gieo, ảnh Nhang/Nụ Vetiver và infographic Vetiver)
- **Ảnh dùng lại 100% ảnh thật đã có trong `public/static/images/`**: `Nu-tram-bg.webp` (Hero), `nu-tram-huong-thien.webp` (ảnh sản phẩm D1 + khối "Là Gì?"), `phong-thuy-tram-huong.webp` (khối "Giá Trị Phong Thủy"), `thien-dinh-voi-tram-huong.webp` (khối "Hương Trầm & Cảm Nhận") — không tải ảnh mới
- **Dữ liệu động lấy từ D1 thật** (`p.sku=HLA-CON-AGARWOOD-STD`, `p.price_sale=200.000đ`, `p.price_original=280.000đ`, `p.unit=\"20 nụ / hộp\"`, `p.badge=\"Thiền & Phong Thủy\"`, `p.image`) — không bịa số liệu mới, không dùng bảng giá theo số lượng "liên hệ" của tài liệu tham chiếu

### Đã kiểm tra (Verified)
- `npm run build` thành công, không lỗi TypeScript/JSX (`dist/_worker.js` 516.14 kB)
- `GET /products/nu-tram` trả 200, đủ 15 `<h2>`, 6 `.faq-item`, 17 `<section>`, cả 4 ảnh thật đều xuất hiện trong HTML trả về (200), class `theme-nutram` đúng, giá đúng 200.000đ/280.000đ, tag HTML cân bằng (158 `<div>`/`</div>`)
- Không có console error khi tải trang (kiểm tra qua Playwright, chỉ có cảnh báo Tailwind CDN vốn có toàn site)
- Regression: `/`, `/products`, `/products/nhang-vetiver`, `/products/nu-vetiver`, `/products/nu-thao-moc`, `/products/hong-treo-gio`, `/products/khoai-deo-quang-binh`, `/about`, `/contact`, `/video` đều trả 200 sau khi thêm CSS mới

---

## [2.10.0] — 2026-07-24

### Thay đổi (Changed) — thiết kế lại trang chi tiết sản phẩm công khai `/products/nu-thao-moc`

- **`NuThaoMoc.tsx` mở rộng từ 7 lên 13 khối nội dung**, giữ nguyên cấu trúc/Layout/component chung (`QuickOrderButton`, `PriceBlock`, `ProductToastAndSpinner`, `QuickOrderFormModal`) và bố cục/spacing/typography (`heading-font`, `section-padding`) đang dùng toàn site — bám sát file HTML marketing tham chiếu `nu-thao-moc.html` do người dùng cung cấp
- **Chủ đề màu xanh thảo mộc riêng cho dòng Nụ Thảo Mộc** — dùng cặp màu `#7fb069`/`#5d8c4b` (herbal green sáng/đậm) và màu nhấn ấm `#d4a574` (warm-tan) của tài liệu tham chiếu, khớp với class `theme-thaomoc` đã có sẵn trong `styles.css` (`.theme-thaomoc .price-sale`, `.theme-thaomoc .btn-*`) và tái sử dụng `.gradient-herbal` đã có sẵn (`linear-gradient(135deg, #7fb069 0%, #5d8c4b 100%)`)
- **CSS mới trong `styles.css`**: chỉ thêm duy nhất `.badge-warm` (nền `#d4a574`, chữ trắng, bo tròn — đặt cạnh `.badge-earth` có sẵn) để dùng cho các badge chủ đề màu ấm của trang này; toàn bộ các class cấu trúc còn lại (`.quote-large`, `.feature-tag`, `.commitment-card`, `.faq-item`/`.faq-summary`/`.faq-chevron`/`.faq-answer`, `.contact-card`, `.beige-bg`, `.gradient-herbal`, `.badge-green`) đều tái sử dụng nguyên trạng, không tạo thêm class trùng lặp
- **13 khối nội dung theo tài liệu tham chiếu**: Hero, câu mở đầu thiền tịnh, "Nụ Thảo Mộc Là Gì?", "Thành Phần Từ Thiên Nhiên" (6 pill nguyên liệu: ngải cứu/vỏ bưởi/tía tô/bột Vetiver/sả/lá trầm, tỉ lệ 95%/5%), "Hương Thơm & Cảm Nhận", "Thời Gian Cháy & Cách Dùng" (mới), Đặt hàng/CTA, "Công Dụng Chính" (mở rộng thêm ứng dụng thực tế), "Xua Đuổi Côn Trùng Tự Nhiên", "Giá Trị Phong Thủy & Tinh Thần" (mới), "Thành Phần & Cam Kết Chất Lượng" (mới), "Thông Tin Sản Phẩm" (mới), "Phù Hợp Làm Quà Tặng" (mới, thay ảnh stock bằng value-card icon), "Cam Kết Từ HLA FreshFarm" (mới, theo pattern chung toàn site), FAQ 6 câu hỏi (mới), CTA cuối trang
- **Loại bỏ hoàn toàn ảnh stock ngoài thương hiệu trong tài liệu tham chiếu** (ảnh nền Hero từ Unsplash, khối Image Break, 3 ảnh trong khối "Quà Tặng") — Hero dùng `gradient-bg` mặc định như các trang khác thay vì ảnh nền ngoài; khối Quà Tặng thay bằng 4 value-card icon; không bịa thêm dữ liệu/ảnh không thuộc ngành hàng HLA FreshFarm
- **Ảnh dùng lại 100% ảnh thật đã có trong `public/static/images/`**: `Nu-thao-moc.webp`, `thien-dinh-voi-tram-huong.webp`, `Nu-tram-bg.webp`, `nu-tram-huong-thien.webp` — không tải ảnh mới
- **Dữ liệu động lấy từ D1 thật** (`p.sku=HLA-CON-HERBAL-STD`, `p.price_sale=150.000đ`, `p.price_original=200.000đ`, `p.unit="20 nụ / hộp"`, `p.badge`, `p.image`) — không bịa số liệu mới

### Đã kiểm tra (Verified)
- `npm run build` thành công, không lỗi TypeScript/JSX (`dist/_worker.js` 493.92 kB)
- `GET /products/nu-thao-moc` trả 200, đủ 13 khối `<h2>`, 6 `.faq-item`, cả 4 ảnh thật đều xuất hiện trong HTML trả về, class `theme-thaomoc` đúng, tag HTML cân bằng (179 `<div>`/`</div>`, 16 `<section>`/`</section>`)
- Không có console error khi tải trang (kiểm tra qua Playwright, chỉ có cảnh báo Tailwind CDN vốn có toàn site)
- Regression: `/`, `/products`, `/products/nhang-vetiver`, `/products/nu-vetiver`, `/products/nu-tram`, `/products/hong-treo-gio`, `/products/khoai-deo-quang-binh`, `/about`, `/contact`, `/video` đều trả 200 sau khi thêm CSS mới

---

## [2.9.0] — 2026-07-23

### Thay đổi (Changed) — thiết kế lại trang chi tiết sản phẩm công khai `/products/nu-vetiver`

- **`NuVetiver.tsx` mở rộng từ 7 lên 11 khối nội dung**, giữ nguyên cấu trúc/Layout/component chung (`QuickOrderButton`, `PriceBlock`, `ProductToastAndSpinner`, `QuickOrderFormModal`) và bố cục/spacing/typography (`heading-font`, `section-padding`) đang dùng toàn site — bám sát file HTML marketing tham chiếu `nu-vetiver.html` do người dùng cung cấp (phiên bản dạng Nụ/cone, khác `nhang-vetiver.html` dạng tăm)
- **Chủ đề màu nâu đất riêng cho dạng Nụ** — dùng đúng cặp màu `#8b6f47`/`#5a4a3a` (earth/brown-dark) của tài liệu tham chiếu, khác màu xanh `#66a530` (green) dùng cho `/products/nhang-vetiver`; khớp với class `theme-nuvetiver` đã có sẵn trong `styles.css` (`.theme-nuvetiver .price-sale`, `.theme-nuvetiver .btn-*`)
- **CSS mới trong `styles.css`**: `.gradient-earth` (`linear-gradient(135deg, #8b6f47 0%, #5a4a3a 100%)`, đặt cạnh `.gradient-nu` có sẵn) và `.badge-earth` (nền `#8b6f47`, chữ trắng, bo tròn — đặt cạnh `.badge-green` có sẵn) để dùng riêng cho các nút CTA/badge chủ đề nâu đất của trang này
- **Tái sử dụng khối phong thủy "Vetiver & Năng Lượng Đất: Tìm Về Sự Ổn Định"** (cùng ảnh thật `Vetiver-nang-luong.jpg` đã dùng ở `/products/nhang-vetiver`) — nội dung áp dụng chung cho nguyên liệu rễ Vetiver, không phân biệt dạng tăm/nụ
- **Không tái sử dụng khối "6 Bước Thanh Tẩy" (`.ritual-step-card`)** — nội dung nghi lễ đó gắn với hành động thắp/xông nhang tăm, không khớp trực tiếp với cách dùng nụ đốt trên đế; thay vào đó giữ khối "Thời Gian Cháy & Cách Dùng" riêng cho dạng nụ (20-30 phút/nụ)
- **Không tái sử dụng bảng so sánh/đánh giá** (có ở `nhang-vetiver.html` nhưng không có trong `nu-vetiver.html` tham chiếu) — tránh bịa nội dung không có trong tài liệu nguồn
- **Thêm khối "Cam Kết Từ HLA FreshFarm"** (5 mục, cùng pattern `.commitment-card` đã có) và **khối FAQ 6 câu hỏi** dùng `<details>/<summary>` (`.faq-item`/`.faq-summary`/`.faq-chevron`/`.faq-answer` có sẵn, không thêm JS) — trong đó có câu hỏi riêng cho dạng nụ: "Nụ Vetiver khác gì với Nhang Vetiver dạng tăm?"
- **Ảnh dùng lại 100% ảnh thật đã có trong `public/static/images/`**: `Nu-vetiver-alt.jpg`, `Re-vetiver.webp`, `cach-dung-Vetiver.jpg`, `Vetiver-nang-luong.jpg` — không tải ảnh mới, không dùng ảnh ngoài ngành hàng (loại bỏ hoàn toàn các ảnh không liên quan trong bộ ảnh người dùng tải lên: máy đào Volvo, hộp nhang thương hiệu khác, Hồng Treo Gió, Khoai Deo, ảnh người/nông trại stock chung)
- **Dữ liệu động lấy từ D1 thật** (`p.sku=HLA-CON-VETIVER-STD`, `p.price_sale=150.000đ`, `p.price_original=200.000đ`, `p.unit="20 nụ / hộp"`, `p.badge`, `p.image`) — không bịa số liệu mới
- **Sửa lỗi nhỏ**: nút gọi điện ở khối CTA dùng sai cú pháp `style="hover:color:...;"` (không hợp lệ, vô hiệu) — đổi sang class Tailwind `hover:text-[#5a4a3a]` đúng chuẩn

### Đã kiểm tra (Verified)
- `npm run build` thành công, không lỗi TypeScript/JSX (`dist/_worker.js` 472.19 kB)
- `GET /products/nu-vetiver` trả 200, đủ 11 khối `<h2>`, 6 `.faq-item`, cả 5 ảnh thật đều xuất hiện trong HTML trả về, giá đúng 150.000đ/200.000đ, class `theme-nuvetiver` đúng
- Không có console error khi tải trang (kiểm tra qua Playwright, chỉ có cảnh báo Tailwind CDN vốn có toàn site)
- Regression: `/`, `/products`, `/products/nhang-vetiver`, `/products/nu-tram`, `/products/nu-thao-moc`, `/products/hong-treo-gio`, `/products/khoai-deo-quang-binh`, `/about`, `/contact`, `/video` đều trả 200 sau khi thêm CSS mới

---

## [2.8.0] — 2026-07-22

### Thay đổi (Changed) — thiết kế lại trang chi tiết sản phẩm công khai `/products/nhang-vetiver`

- **`NhangVetiver.tsx` mở rộng từ 8 lên 12 khối nội dung**, giữ nguyên cấu trúc/Layout/component chung (`QuickOrderButton`, `PriceBlock`, `ProductToastAndSpinner`, `QuickOrderFormModal`) và 8 khối gốc (Hero/Vấn đề/Thành phần/Lợi ích/So sánh/Đánh giá/Ưu đãi/Hướng dẫn dùng) — bám sát bố cục, màu sắc (`#5a4a3a`/`#66a530`/`#d1beaa`), typography (`heading-font`), khoảng cách (`section-padding`) đang dùng toàn site, dựa theo file HTML marketing tham chiếu `nhang-vetiver.html` do người dùng cung cấp
- **Thêm khối "Câu chuyện sản phẩm" + banner quy trình sản xuất 5 bước** (🌾 Thu hoạch → ☀️ Phơi nắng → ⚙️ Xay mịn → 🌿 Se cùng keo bời lời → ✨ Phơi khô), dùng ảnh thật `Re-vetiver.webp` đã có sẵn trong `public/static/images/`
- **Thêm khối "6 Bước Thanh Tẩy Năng Lượng Nhà Cửa Với Nhang Vetiver"** — nội dung chính bám theo ảnh tham chiếu người dùng cung cấp, tái hiện bằng HTML/CSS thuần (không nhúng ảnh ngoài) chia 3 giai đoạn: **Chuẩn Bị** (Dọn Dẹp & Mở Cửa / Tâm Thế An Tĩnh / Thắp Hương Xin Phép), **Thực Hiện Thanh Tẩy** (Xông Theo Chiều Kim Đồng Hồ / Đưa Khí Xấu Ra Ngoài / Mời Năng Lượng Tốt Vào Nhà), **Hoàn Tất & Lưu Ý** (Hoàn Tất Nghi Lễ / Vì Sao Nên Dùng Nhang Vetiver / Khi Nào Nên Thanh Tẩy) + trích dẫn "Như rễ Vetiver giữ đất không trôi, hương Vetiver giữ tâm không lung lay" — chọn HTML/CSS thay vì nhúng ảnh để nội dung 100% tiếng Việt, không mang watermark/artefact từ công cụ tạo ảnh gốc, nhất quán triết lý server-render không phụ thuộc ảnh tĩnh của site
- **Thêm khối "Vetiver & Năng Lượng Đất: Tìm Về Sự Ổn Định"** (phong thủy) dùng ảnh thật `Vetiver-nang-luong.jpg` đã có sẵn trong `public/static/images/` (xác nhận trùng khớp ảnh tham chiếu người dùng cung cấp)
- **Khối "Thành Phần" bổ sung ô "Xuất Xứ Rõ Ràng" dạng highlight** (viền vàng, giống bố cục HTML tham chiếu) thay cho đoạn text thường trước đây
- **Thêm khối "Cam Kết Từ HLA FreshFarm"** (5 mục: 100% Tự Nhiên / Không Hương Liệu / Không Phụ Gia / Sản Xuất Chuẩn / Hoàn Tiền 100%)
- **Khối "Hướng Dẫn Sử Dụng" bổ sung ảnh thật `cach-dung-Vetiver.jpg`** (lư xông + nến nhang) kèm 4 gợi ý dùng đúng cách
- **Thêm khối FAQ (6 câu hỏi)** dùng `<details>/<summary>` HTML thuần (không JS) để giữ đúng triết lý "không phụ thuộc JS framework" của site — tương đương `toggleFAQ()` ở file HTML tham chiếu nhưng không cần thêm hàm mới vào `app.js`
- **Dữ liệu động lấy từ D1 thật** (`p.unit`, `p.price_original`, `p.price_sale`, `p.image`, `p.sku`, `p.name`) — không bịa số liệu mới; các nội dung tĩnh (quy trình sản xuất, nghi lễ, cam kết, FAQ) đều lấy nguyên văn từ tài liệu marketing/ảnh tham chiếu do người dùng cung cấp, không thêm nội dung ngoài ngành hàng
- **CSS mới trong `styles.css`**: `.process-step-box`/`-icon` (banner quy trình), `.ritual-stage-title`/`-number`, `.ritual-step-card`/`-icon`/`-num` (khối 6 bước thanh tẩy), `.commitment-card` (khối cam kết), `.faq-item`/`-summary`/`-chevron`/`-answer` (accordion FAQ thuần CSS qua thuộc tính `[open]` — không thêm JS)

### Đã kiểm tra (Verified)
- `npm run build` thành công, không lỗi TypeScript/JSX
- `GET /products/nhang-vetiver` trả 200, đủ 9 `.ritual-step-card`, 6 `.faq-item`, 5 `.process-step-box`, 5 `.commitment-card`, cả 3 ảnh thật (`Vetiver-nang-luong.jpg`, `cach-dung-Vetiver.jpg`, `Re-vetiver.webp`) đều xuất hiện trong HTML trả về
- Không có console error khi tải trang (kiểm tra qua Playwright)
- Regression: `/`, `/products`, `/products/nu-vetiver`, `/products/nu-tram`, `/products/nu-thao-moc`, `/products/hong-treo-gio`, `/products/khoai-deo-quang-binh`, `/about`, `/contact`, `/video` đều trả 200 sau khi thêm CSS mới

---

## [2.7.0] — 2026-07-22

### Thay đổi (Changed) — thiết kế lại module "Cài đặt" trong Admin Dashboard theo ảnh giao diện tham chiếu

- **Trang Cài đặt (`/admin/cai-dat`, chỉ admin) xây lại từ 2 panel đơn giản (Email/Telegram) thành 7 tab đầy đủ** theo bố cục/phong cách ảnh mockup người dùng cung cấp: **Thông tin chung** (Cài đặt kinh doanh + Bảo mật tài khoản), **Cửa hàng** (Thông tin cửa hàng + Mạng xã hội), **Thanh toán** (liên kết sang module Phương thức thanh toán có sẵn, không xây trùng), **Vận chuyển** (cấu hình phí ship — chưa nối vào checkout), **Email & Thông báo** (giữ nguyên nguyên trạng từ v2.1), **Phân quyền** (ma trận quyền thật theo `AdminLayout.tsx`), **Nhật ký hoạt động** (gộp đơn hàng + giao dịch kho thật) — chọn tab qua `?tab=...`, tái dùng pattern `.order-tabs`/`.order-tab` (đổi tên `.settings-tabs`/`.settings-tab` cho đúng ngữ nghĩa)
- **Thích ứng vì ảnh tham chiếu trùng nội dung giữa tab "Thông tin chung" và "Cửa hàng"** (ảnh gốc nhét panel Thông tin cửa hàng/Mạng xã hội vào đúng tab "Thông tin chung" trong khi tab bar lại có riêng 1 tab "Cửa hàng" khác): quyết định tách theo đúng TÊN tab để không trùng lặp — không thiếu panel nào so với ảnh gốc, chỉ đổi tab chứa cho hợp lý về ngữ nghĩa (xem chú thích chi tiết trong `Settings.tsx`)
- **Data layer `db-settings.ts` mở rộng từ 4 lên 23 khoá cài đặt**: thêm `store_*` (tên/slogan/mô tả/logo/email/điện thoại/địa chỉ), `social_*` (facebook/instagram/zalo/youtube), `biz_*` (tiền tệ/ngày/ngôn ngữ/múi giờ + 4 công tắc hiển thị tồn kho/cho phép đặt hàng khi hết hàng/tự động xác nhận đơn/bật đánh giá), `shipping_*` (phí mặc định/ngưỡng freeship) — thêm hàm `setSettings()` lưu nhiều khoá 1 lần; giá trị mặc định khai báo tập trung ở `DEFAULTS`
- **Migration mới `0012_settings_extended.sql`**: chèn giá trị mặc định cho 19 khoá cài đặt mới bằng `INSERT OR IGNORE` — **không bịa dữ liệu**: `store_name`/`store_slogan`/`store_email`/`store_phone`/`store_address` lấy đúng từ hằng số thật đã dùng ở `Layout.tsx`/`AdminLayout.tsx` (SITE_NAME/SITE_EMAIL/SITE_PHONE/SITE_ADDRESS, slogan sidebar admin), `store_logo`/`social_*` để trống (đã tìm kiếm web xác nhận HLA FreshFarm chưa có logo file hay trang mạng xã hội thật nào), `biz_currency=VND`/`biz_date_format=DD/MM/YYYY`/`biz_language=vi`/`biz_timezone=Asia/Ho_Chi_Minh` (website chỉ vận hành 1 lựa chọn duy nhất, dropdown chỉ có đúng 1 `<option>` kèm chú thích rõ chưa có hạ tầng đa tiền tệ/đa ngôn ngữ thật), 4 công tắc kinh doanh mặc định `0` (tắt), `shipping_*` để trống
- **Công tắc bật/tắt (`.settings-toggle-switch`) xây thuần HTML/CSS `<input type="checkbox">`** — không dùng JS, submit tự nhiên theo `<form>` bao ngoài khi bấm "Lưu thay đổi" (nhất quán với kiến trúc server-render không JS framework của toàn site); khác `.pm-toggle-switch` ở module Phương thức thanh toán (submit ngay từng công tắc 1, không nằm trong form lớn) — 2 pattern phục vụ 2 nhu cầu khác nhau nên không dùng chung
- **Trang con "Đổi mật khẩu" (`/admin/cai-dat/doi-mat-khau`, GET+POST)** — tính năng tự phục vụ đã ghi trong mục "Dự kiến" từ v2.6.0, nay hoàn thành: hàm mới `changeOwnPassword()` (`db-staff.ts`) yêu cầu nhập đúng mật khẩu hiện tại (khác `updateStaffUser()` ở trang "Nhân viên" — admin đặt lại mật khẩu người khác không cần biết mật khẩu cũ), validate mật khẩu mới ≥ 6 ký tự và khớp nhập lại, báo lỗi rõ theo từng trường hợp (sai mật khẩu hiện tại / không khớp nhập lại / quá ngắn)
- **Trang con "Phiên đăng nhập" (`/admin/cai-dat/phien-dang-nhap`, GET + `POST .../:id/thu-hoi`)** — danh sách **thật** từ bảng `sessions` của chính tài khoản đang đăng nhập (thời gian đăng nhập/hết hạn), gắn nhãn "Phiên hiện tại" cho phiên đang dùng (dò qua cookie `getSessionCookie()`) và không cho thu hồi phiên đó (chặn ở server, trả lỗi 400 rõ ràng, hướng dẫn dùng nút Đăng xuất); các phiên khác có nút "Thu hồi" xoá thẳng khỏi bảng `sessions`
- **Tab "Phân quyền"**: ma trận quyền theo vai trò lấy **thật** từ `NAV_ITEMS` của `AdminLayout.tsx` (11 module, cột "Nhân viên" tính theo cờ `adminOnly` thật của từng module) — không bịa ra hệ thống phân quyền chi tiết hơn thực tế đang có; sidebar phải hiển thị số lượng Quản trị viên/Nhân viên đang hoạt động thật (`listStaffUsers()`)
- **Tab "Nhật ký hoạt động"**: gộp 8 đơn hàng mới nhất (`listOrders()`) + 8 giao dịch kho gần nhất (`listRecentTransactions()`) thật, sắp theo thời gian giảm dần, tái dùng `.inventory-txn-row`/`.inventory-txn-icon` từ module Kho hàng — chú thích rõ đây chưa phải bảng nhật ký hệ thống riêng (đăng nhập/sửa cài đặt)
- **Tab "Thanh toán"**: chỉ hiển thị panel giới thiệu + nút liên kết sang `/admin/phuong-thuc-thanh-toan` — không xây trùng module Phương thức thanh toán đã có từ v2.5.0
- **Tab "Vận chuyển"**: banner cảnh báo màu vàng nói rõ 2 trường phí mặc định/ngưỡng freeship **chỉ lưu cấu hình, chưa được nối vào tính phí ship thật lúc đặt hàng** (`order.ts` hiện không tính phí ship)
- **2FA**: hiển thị đúng như ảnh tham chiếu (hàng riêng, badge) nhưng badge ghi "Sắp có" (không phải "Đã bật" như ảnh gốc) vì hạ tầng 2FA thật chưa được xây — tránh hiển thị sai trạng thái bảo mật
- **"Xóa tài khoản"**: hiển thị hàng nguy hiểm (đỏ) đúng như ảnh nhưng nội dung là thông báo trung thực "chưa hỗ trợ tự xoá tài khoản đang đăng nhập" kèm hướng dẫn nhờ 1 Quản trị viên khác xoá tại trang "Nhân viên" — không giả vờ có nút xoá hoạt động
- **CSS mới trong `admin.css`**: `.settings-tabs`/`.settings-tab`, `.settings-grid`/`.settings-main`/`.settings-sidebar`, `.settings-logo-*`, `.settings-social-*` (+ 4 màu thương hiệu Facebook/Instagram/Zalo/YouTube), `.settings-toggle-row`/`-label`/`-desc`/`-switch`/`-slider`, `.settings-security-*`/`.settings-danger-row`, cùng quy tắc responsive Mobile (≤768px: `.settings-grid` 1 cột, tab bar cuộn ngang, hàng logo/mạng xã hội xuống dòng)

### Đã kiểm tra (Verified)

- `npm run build` — thành công, `dist/_worker.js` 440.11 kB (gzip 99.98 kB)
- Migration `0012_settings_extended.sql` áp dụng D1 local thành công (22 lệnh, xác nhận qua `wrangler d1 execute`)
- Curl (đăng nhập admin) cả 7 tab qua `GET /admin/cai-dat?tab=...` — đều HTTP 200, đúng nội dung thật (tên/email/điện thoại/địa chỉ cửa hàng khớp `Layout.tsx`, số Quản trị viên/Nhân viên đúng dữ liệu D1, hoạt động gần đây có dữ liệu thật)
- 4 form lưu cài đặt (`POST /cai-dat/thong-tin-chung`, `/cua-hang`, `/mang-xa-hoi`, `/van-chuyen`) — tất cả HTTP 200 kèm thông báo thành công đúng tab
- `GET /admin/cai-dat/doi-mat-khau` (HTTP 200) và `POST` — kiểm cả 4 nhánh: sai mật khẩu hiện tại, nhập lại không khớp, mật khẩu mới quá ngắn (đều báo lỗi đúng, không đổi), đổi thành công (báo "Đã đổi mật khẩu thành công", xác nhận đăng nhập lại được với mật khẩu mới) — đã đổi thử rồi đổi ngược lại mật khẩu gốc để không ảnh hưởng dữ liệu thật
- `GET /admin/cai-dat/phien-dang-nhap` — hiển thị đúng danh sách phiên thật từ bảng `sessions`, đánh dấu đúng "Phiên hiện tại"; `POST .../:id/thu-hoi` với phiên cũ → 302 (xoá thành công, xác nhận qua D1 còn 0 dòng), với phiên hiện tại → HTTP 400 kèm thông báo chặn đúng
- Hồi quy: `/`, `/products`, `/admin`, `/admin/don-hang`, `/admin/san-pham`, `/admin/danh-muc`, `/admin/nhan-vien`, `/admin/khach-hang`, `/admin/phuong-thuc-thanh-toan`, `/admin/kho-hang`, `/admin/bao-cao`, `/admin/khuyen-mai` — tất cả vẫn HTTP 200
- `pm2 logs --nostream` — không có lỗi phát sinh trong toàn bộ quá trình test

### Chưa hoàn thiện (ghi rõ để làm tiếp)

- ⚠️ Phí vận chuyển cấu hình ở tab "Vận chuyển" **chưa được nối vào `order.ts`** — đặt hàng hiện tại chưa cộng phí ship
- ⚠️ 2FA chỉ là placeholder UI ("Sắp có") — chưa có hạ tầng thật
- ⚠️ Tab "Nhật ký hoạt động" đang gộp tạm từ đơn hàng + giao dịch kho — chưa có bảng nhật ký hệ thống riêng ghi lại đăng nhập/thay đổi cài đặt

---

## [2.6.0] — 2026-07-22

### Thêm mới (Added) — xây mới module "Khuyến mãi" trong Admin Dashboard theo ảnh giao diện tham chiếu

- **Trang danh sách (`/admin/khuyen-mai`, chỉ admin) xây mới hoàn toàn** theo bố cục/phong cách ảnh mockup người dùng cung cấp (5 thẻ KPI, tab bar 4 tab, toolbar "Tạo khuyến mãi"/"Xuất Excel", bảng 9 cột, phân trang, sidebar phải "Chi tiết khuyến mãi" + "Thống kê nhanh") — tái dùng trực tiếp các pattern đã xây cho Đơn hàng/Danh mục/Khách hàng (`admin-kpi-grid`, `order-tabs`/`order-tab`, `admin-filter-bar`, `admin-table`, `order-actions`/`order-action-btn`, `orders-pagination`/`page-btn`, `admin-side-card`)
- **Migration mới `0011_promotions.sql`**: bảng `promotions` (code, name, type, value, min_order_amount, max_discount_amount, applies_to_category_id FK, start_date/end_date, usage_limit/used_count, is_active, image) + thêm 2 cột `promotion_code`, `discount_amount` vào `orders` (chuẩn bị sẵn cho tích hợp checkout, chưa dùng ở phiên bản này)
- **Data-access layer mới `src/lib/db-promotions.ts`** (~17.7KB): 5 loại khuyến mãi thật (`freeship`/`percent`/`amount`/`combo`/`points`), `computePromotionStatus()` (trạng thái tính từ ngày bắt đầu/kết thúc + cờ `is_active`, không lưu cột trạng thái riêng để tránh lệch dữ liệu theo thời gian), `getPromotionsSummary()`, `listPromotionsFiltered()` (lọc theo trạng thái/tìm kiếm + phân trang thật), `getPromotionWithStatsById()`/`getFeaturedPromotion()` (doanh thu/số lượt dùng/số khách thật từ `orders.promotion_code`), CRUD đầy đủ, `slugifyPromoCode()` (mã tự sinh từ tên, VIẾT HOA không dấu, khác `slugifyCode()` của Phương thức thanh toán vốn dùng chữ thường — theo quy ước mã khuyến mãi thường viết hoa), `promotionsToCsv()` (UTF-8 BOM), và **2 hàm chuẩn bị cho tích hợp checkout** (`validatePromotionForCheckout()`, `buildIncrementUsedCountStatement()`) — **chưa được gọi ở đâu trong luồng đặt hàng công khai**, xem mục "Chưa hoàn thiện"
- **Trang tạo/sửa (`PromotionForm.tsx`)**: form đầy đủ (tên, mã, loại, giá trị, giảm tối đa, đơn tối thiểu, áp dụng theo danh mục thật/tất cả sản phẩm, ngày bắt đầu/kết thúc, giới hạn lượt dùng, ảnh, mô tả, bật/tắt) — JS inline tự đổi nhãn "Giá trị giảm (%)"/"(VNĐ)" theo loại, tự ẩn hẳn trường "Giá trị" khi chọn Freeship/Tích điểm (vì 2 loại này không có % hay số tiền cố định), mã tự viết hoa khi đang tạo và **khoá cứng không sửa được khi đã tạo** (cùng quy ước với mã Phương thức thanh toán — vì `orders.promotion_code` sẽ tham chiếu theo mã này)
- **Thích ứng vì HLA FreshFarm chưa có hạ tầng phí vận chuyển/điểm tích lũy thật nào** (khác ảnh tham chiếu có sẵn khuyến mãi kiểu Freeship/Tích điểm với số tiền/điểm cụ thể): quyết định **không bịa ra hệ thống phí ship hoặc sổ điểm giả** — 2 loại này vẫn tạo/hiển thị/lọc đầy đủ trên UI đúng như ảnh mẫu, nhưng số tiền giảm giá thật luôn tính ra **0đ** một cách minh bạch (không giả vờ có giảm giá không có cơ sở dữ liệu thật phía sau) cho tới khi hệ thống phí ship/điểm tích lũy thật được xây
- **Bảo vệ xoá theo lượt sử dụng thật**: chặn xoá (hiện lỗi ngay trên trang, không redirect) nếu `used_count > 0` — vì lúc đó đã có đơn hàng thật tham chiếu tới mã này, xoá sẽ làm sai lệch dữ liệu đơn hàng cũ (cùng nguyên tắc với bảo vệ xoá của module Phương thức thanh toán/Danh mục); gợi ý dùng "Sửa" → tắt "Kích hoạt" thay cho xoá
- **CSS mới trong `admin.css`**: `.promo-kpi-grid`, `.promo-name-cell`/`-icon`/`-main`/`-code`, `.promo-badge` (5 màu theo loại: xanh Freeship/hồng %/xanh dương tiền mặt/tím Combo/vàng Tích điểm), `.status-pill.promo-status-*` (3 trạng thái), `.promo-row-trend`, `.promo-detail-card`/`-banner`/`-title`/`-hint`/`-row`/`-code-row`/`-code-chip`/`-stats`, `.promo-quickstat-row`, 2 class icon KPI mới `.icon-pink`/`.icon-gray` — kèm responsive Tablet (≤1100px: KPI 3 cột) và Mobile (≤768px: KPI 2 cột)
- Mục menu **"Khuyến mãi"** được thêm vào sidebar Admin (`AdminLayout.tsx`, icon `fa-tags`, đặt giữa "Báo cáo" và "Thanh toán", chỉ hiện với vai trò admin)

### Đã kiểm tra (Verified)

- `npm run build` — thành công, `dist/_worker.js` 412.87 kB (gzip 93.74 kB)
- **Đã phát hiện và sửa 1 lỗi trong lúc kiểm tra**: `D1_ERROR: ambiguous column name: is_active` — do biểu thức SQL tính trạng thái (`STATUS_CASE_SQL`, dùng chung cột `is_active`/`start_date`/`end_date` không gắn alias bảng) được nhúng vào câu query có `LEFT JOIN categories` (bảng `categories` cũng có cột `is_active` trùng tên) → sửa bằng cách tách thành 2 hằng số: `STATUS_CASE_SQL` (không alias, dùng cho câu query không JOIN) và `STATUS_CASE_SQL_P` (gắn alias `p.` rõ ràng, dùng cho câu query có JOIN) — build lại, test lại xác nhận hết lỗi
- Migration `0011_promotions.sql` áp dụng D1 local thành công (xác nhận qua `PRAGMA table_info(orders)` và `sqlite_master`) — quá trình áp dụng cần 1 lần `ResetSandbox` để khôi phục sandbox bị treo do quá tải tài nguyên (đã xác nhận toàn bộ file không mất sau khi reset)
- Curl (đăng nhập admin): `GET /admin/khuyen-mai` — HTTP 200, đúng 5 KPI/tab bar/toolbar/bảng/sidebar
- Tạo 5 khuyến mãi thử qua `POST /admin/khuyen-mai/them` bao phủ đủ **cả 5 loại** (freeship/percent ×2/amount/combo/points) và **cả 3 trạng thái** (đang diễn ra/sắp diễn ra/đã kết thúc) — tất cả 302 (thành công), xác nhận qua `wrangler d1 execute` mã tự sinh đúng quy ước VIẾT HOA (ví dụ "Giảm 15% Nhang Thơm" → `GIAM15NHANGTHOM`)
- `GET /admin/khuyen-mai?status=dang_dien_ra|sap_dien_ra|da_ket_thuc` — cả 3 tab lọc đúng, đúng phân loại tính từ ngày bắt đầu/kết thúc
- **Khuyến mãi áp dụng theo danh mục thật** (`applies_to_category_id=1`, Nhang Thơm) — hiển thị đúng "Nhang Thơm" ở cột "Áp dụng" trong bảng và ở panel "Chi tiết khuyến mãi" (thay vì "Tất cả sản phẩm"); `GET /admin/khuyen-mai/:id/sua` — đúng danh mục được chọn sẵn (`selected`) trong dropdown
- `GET /admin/khuyen-mai/:id/sua` (loại percent) — form hiện đúng dữ liệu, trường mã bị khoá (disabled) kèm hidden input giữ giá trị
- **Bảo vệ xoá**: `POST /admin/khuyen-mai/:id/xoa` với `used_count=0` → xoá thành công (302, xác nhận qua D1 record đã mất); với `used_count=3` (giả lập) → HTTP 200 kèm thông báo lỗi rõ ràng ngay trên trang, record vẫn còn trong D1 (không bị xoá)
- `GET /admin/khuyen-mai/xuat-file` — trả CSV đúng UTF-8 BOM (`file` xác nhận "CSV Unicode text, UTF-8 (with BOM)"), tiêu đề không dấu đúng quy ước, đúng nhãn trạng thái tiếng Việt
- Panel "Chi tiết khuyến mãi" (banner, badge loại, nút "Sao chép mã" dùng `navigator.clipboard`, thống kê doanh thu/lượt dùng/khách hàng) và "Thống kê nhanh" — đều hiển thị đúng trong HTML trả về
- `pm2 logs --nostream` — không có lỗi mới phát sinh sau khi sửa lỗi ambiguous column

### Chưa hoàn thiện (ghi rõ để làm tiếp)

- ⚠️ **Chưa tích hợp mã khuyến mãi vào luồng đặt hàng công khai** — `src/routes/order.ts`, `OrderModals.tsx`, `ProductDetailParts.tsx` (`QuickOrderFormModal`), `public/static/app.js` đều **chưa được sửa**; `validatePromotionForCheckout()` và `buildIncrementUsedCountStatement()` đã viết sẵn trong `db-promotions.ts` nhưng **chưa được gọi ở đâu** — nên `used_count` và "Doanh thu từ KM" trên trang Khuyến mãi hiện tại luôn là 0 (đúng vì chưa có đơn hàng thật nào dùng mã)
- ⚠️ `orders.OrderRow` (`src/lib/db-orders.ts`) chưa được thêm 2 trường `promotion_code`/`discount_amount` — cần bổ sung khi tích hợp checkout

---

## [2.5.9] — 2026-07-22

### Thay đổi (Changed) — xây mới module "Báo cáo" trong Admin Dashboard theo ảnh giao diện tham chiếu

- **Trang báo cáo (`/admin/bao-cao`, chỉ admin) xây mới hoàn toàn** theo bố cục/phong cách ảnh mockup người dùng cung cấp (toolbar chọn khoảng ngày + 4 nút lọc nhanh + nút "Xuất báo cáo", 6 thẻ KPI, biểu đồ doanh thu theo ngày + donut doanh thu theo danh mục, bảng sản phẩm bán chạy + donut phương thức thanh toán + biểu đồ cột khách hàng mới, panel "Tổng kết" 6 chỉ số) — tái dùng trực tiếp các pattern đã xây cho Đơn hàng/Sản phẩm/Kho hàng/Khách hàng (`admin-kpi-grid`, `admin-panel`, `admin-dash-row`, `category-donut-wrap`/`category-legend*`, `order-tabs`/`order-tab`, hàm `pct()`/`trendIcon()`)
- **Thanh công cụ chọn khoảng ngày linh hoạt** — khác các module trước chỉ có kỳ cố định (hôm nay/tháng này): thêm ô chọn ngày tuỳ ý (`from`/`to`) **và** 4 nút lọc nhanh 7 ngày/30 ngày/3 tháng/12 tháng (`range=7/30/90/365`) trong cùng 1 toolbar, đúng như ảnh tham chiếu — hàm mới `resolveReportRange()` ưu tiên khoảng ngày tuỳ ý nếu có, ngược lại dùng lọc nhanh (mặc định 7 ngày)
- **Thích ứng vì schema `products` không có trường giá vốn/cost basis** (chỉ có `price_original`/`price_sale`, đúng tình trạng đã ghi nhận từ module Kho hàng v2.5.7), khác ảnh tham chiếu có 2 chỉ số "Chi phí"/"Lợi nhuận ước tính" đòi hỏi giá vốn thật:
  - **Không thêm migration/cột giá vốn mới** — quyết định dùng **hằng số tỷ suất lợi nhuận ước tính `ASSUMED_MARGIN_RATIO = 0.35`** (khai báo kèm chú thích tiếng Việt chi tiết trong `db-reports.ts` giải thích rõ đây là số ước lượng, không phải số liệu thật) để suy ra "Chi phí"/"Lợi nhuận ước tính" từ doanh thu thật — nhất quán với cách ảnh tham chiếu tự gọi chỉ số này là "ước tính", không bịa ra một tỷ suất "chính xác" giả
  - Toàn bộ nơi hiển thị số liệu này (thẻ KPI, panel Tổng kết, CSV) đều **ghi rõ "(ước tính)"** để không gây hiểu nhầm là số liệu kế toán chính xác
- **Thích ứng vì ảnh tham chiếu dùng danh mục rau củ giả** ("Rau ăn lá", "Trái cây"...) — donut "Doanh thu theo danh mục" xây mới hàm **doanh thu thật theo danh mục** (`getRevenueByCategoryRange()`, join `order_items`→`orders`→`products`→`categories`, lọc theo khoảng ngày ngay trong điều kiện JOIN để giữ lại danh mục có 0 doanh thu) dùng đúng **3 danh mục thật của HLA FreshFarm** (Nhang Thơm/Nụ Hương Thảo Mộc/Đặc Sản Quê) — khác hẳn hàm `getCategoryStats()` sẵn có (đếm số sản phẩm, không phải doanh thu) nên phải viết hàm mới, không tái dùng được
- **Thích ứng vì ảnh tham chiếu dùng đơn vị "kg"** cho bảng sản phẩm bán chạy — HLA FreshFarm không bán theo kg (đơn vị thật là "hộp"/"túi", lưu trong cột `unit` dạng "500g/hộp") — thêm hàm `shortUnit()` tách phần đơn vị đóng gói thật từ chuỗi này để hiển thị đúng thực tế thay vì kg
- **Thích ứng vì ảnh tham chiếu có chỉ số "Tỷ lệ hoàn đơn"** — schema đơn hàng hiện tại **không có trạng thái hoàn/trả hàng** (chỉ có `moi`/`dang_xu_ly`/`dang_giao`/`da_giao`/`huy`) — quyết định **không bịa ra dữ liệu hoàn đơn không tồn tại**, thay bằng chỉ số thật **"Tỷ lệ khách hàng quay lại"** (số khách có ≥2 đơn không bị hủy trong kỳ / tổng số khách có đơn trong kỳ, hàm mới `getRepeatCustomerRate()`) — vẫn đo lường sức khỏe kinh doanh nhưng dùng dữ liệu thật 100%, có chú thích rõ trong code đây là quyết định thay thế có chủ đích
- **Hàm mới `pctInverse()`** — mở rộng cặp `pct()`/`trendIcon()` sẵn có cho các chỉ số mà **giảm mới là tốt** (Chi phí ước tính, Tỷ lệ hủy đơn): đảo ngược chiều mũi tên/màu so với `pct()` gốc (giảm → hiện mũi tên lên màu xanh, tăng → hiện mũi tên xuống màu đỏ) trong khi vẫn dùng chung ngôn ngữ hình ảnh đã có
- **Tên phương thức thanh toán không có trong bảng `payment_methods`** (ví dụ đơn test dùng mã `momo` chưa từng được Admin tạo qua module Phương thức thanh toán) **không hiển thị mã thô** — thêm hàm `prettify()` viết hoa chữ đầu + bỏ gạch dưới làm phương án dự phòng hiển thị tên
- Thêm mục menu **"Báo cáo"** vào sidebar Admin (`AdminLayout.tsx`, icon `fa-chart-line`, đặt giữa "Khách hàng" và "Thanh toán", chỉ hiện với vai trò admin vì đây là dữ liệu tài chính)

### Thêm mới (Added)

- **Data-access layer mới `src/lib/db-reports.ts`** (~13.2KB): hằng số `ASSUMED_MARGIN_RATIO`; `resolveReportRange()`/`previousRange()`/`formatDateVN()` (hỗ trợ cả lọc nhanh theo số ngày và khoảng ngày tuỳ ý); `getReportOverview()`, `getNewCustomersCount()`, `getRevenueSeriesRange()` (chuỗi doanh thu theo ngày cho biểu đồ đường), `getRevenueByCategoryRange()`, `getPaymentMethodBreakdownRange()` (kèm `prettify()`), `getNewCustomersSeriesRange()` (chuỗi khách mới theo ngày cho biểu đồ cột), `getBestSellersRange()`, `getCancelRate()`, `getRepeatCustomerRate()`, `estimateProfit()`, `reportToCsv()` (xuất CSV có BOM UTF-8, theo đúng khuôn các module trước)
- **Trang mới `src/pages/admin/Reports.tsx`** (~24.4KB): toolbar (form chọn ngày + 4 tab lọc nhanh + nút xuất báo cáo), ghi chú khoảng ngày đang xem, 6 thẻ KPI (Doanh thu, Số đơn hàng, Khách hàng mới, Giá trị đơn TB, Sản phẩm đã bán, Lợi nhuận ước tính), hàng biểu đồ doanh thu theo ngày (Chart.js line) + donut doanh thu theo danh mục (kèm nhãn tổng ở giữa), hàng 3 cột (bảng sản phẩm bán chạy + donut phương thức thanh toán + biểu đồ cột khách hàng mới theo ngày), panel "Tổng kết" toàn chiều rộng (6 chỉ số, dùng `pct()`/`pctInverse()` đúng bản chất từng chỉ số) — 4 biểu đồ Chart.js dựng qua `dangerouslySetInnerHTML`, có bảo vệ `typeof Chart === 'undefined'`
- **2 route mới trong `src/routes/admin.tsx`** (mục "Báo cáo (admin only)", middleware `requireAdmin`): `GET /admin/bao-cao` (query: `range` 7/30/90/365, hoặc `from`/`to` khoảng ngày tuỳ ý — trang báo cáo đầy đủ), `GET /admin/bao-cao/xuat-file` (xuất CSV toàn bộ số liệu báo cáo đang xem, giữ nguyên khoảng ngày/bộ lọc)
- **CSS mới trong `admin.css`**: `.reports-toolbar`/`-date-form`/`-date-picker`/`-range-tabs`/`-range-tab`/`-export-btn`/`-range-note`, `.reports-kpi-grid` (6 cột), `.reports-chart-row` (1.5fr/1fr), `.reports-donut-wrap`/`-sm`/`-center`/`-center-value`, `.reports-category-legend`, `.reports-legend-amount`, `.reports-bullet-dot`, `.reports-row3` (3 cột 1.3fr/1fr/1fr), `.reports-summary-panel`/`-row` (6 cột)/`-item`/`-label`/`-value` — kèm responsive Tablet (≤1100px: KPI 3 cột, các hàng gộp về 1 cột, Tổng kết 3 cột) và Mobile (≤768px: toolbar xếp cột, tab lọc nhanh cuộn ngang, KPI 2 cột, Tổng kết 2 cột)

### Đã kiểm tra (Verified)

- `npm run build` — thành công, `dist/_worker.js` 384.46 kB (gzip 87.77 kB)
- Đã phát hiện và sửa 2 lỗi trong lúc kiểm tra: (1) thiếu dấu `)` đóng route `/bao-cao/xuat-file` trong `admin.tsx` gây lỗi build `Expected ')' but found EOF`; (2) lỗi logic trong `resolveReportRange()` khiến `RANGE_DAYS['']` bị tra cứu sai khi `rangeKey` là chuỗi rỗng, gây `RangeError: Invalid time value` lúc chạy — đã sửa lại điều kiện ternary, kiểm tra lại xác nhận hết lỗi
- Curl (đăng nhập admin): `GET /admin/bao-cao` mặc định (7 ngày) và với `?range=30/90/365` — tất cả HTTP 200, đúng 6 thẻ KPI, đúng donut danh mục thật (Nhang Thơm/Nụ Hương Thảo Mộc/Đặc Sản Quê, tỷ lệ 47.5%/44.6%/7.9%), đúng tên "Momo" đã được `prettify()` cho mã phương thức chưa từng cấu hình
- Curl: `GET /admin/bao-cao?from=2026-07-15&to=2026-07-22` (khoảng ngày tuỳ ý) — HTTP 200, không có tab lọc nhanh nào ở trạng thái active (đúng hành vi)
- Curl: `GET /admin/bao-cao/xuat-file` — trả CSV đúng UTF-8 BOM, tiêu đề/nội dung không dấu đúng quy ước, đúng số liệu doanh thu/danh mục/phương thức thanh toán
- Regression: toàn bộ trang admin khác (`/admin`, `/admin/don-hang`, `/admin/san-pham`, `/admin/danh-muc`, `/admin/kho-hang`, `/admin/khach-hang`, `/admin/phuong-thuc-thanh-toan`) — vẫn đều HTTP 200, không có regression
- Mục menu "Báo cáo" trên `AdminLayout.tsx` — hiển thị đúng icon `fa-chart-line`, có class `active` khi đang ở `/admin/bao-cao`
- `PlaywrightConsoleCapture` — không phát sinh lỗi JS mới (chỉ có warning Tailwind CDN production đã biết từ trước)
- `pm2 logs --nostream` — không có lỗi mới phát sinh

---

## [2.5.8] — 2026-07-22

### Thay đổi (Changed) — xây mới module "Khách hàng" trong Admin Dashboard theo ảnh giao diện tham chiếu
- **Trang danh sách (`/admin/khach-hang`) xây mới hoàn toàn** theo bố cục/phong cách ảnh mockup người dùng cung cấp (tab bar 4 tab, toolbar "Thêm khách hàng"/"Xuất CSV", 5 thẻ KPI có % so sánh, thanh lọc, bảng 7 cột có avatar tròn, chân phân trang) — tái dùng trực tiếp các pattern đã xây cho Đơn hàng/Sản phẩm/Kho hàng (`order-tabs`/`order-tab`, `admin-kpi-grid`, `admin-panel`, `admin-filter-bar`, `admin-table`, `orders-pagination`/`page-btn`, `order-actions`/`order-action-btn`)
- **Thích ứng bắt buộc vì HLA FreshFarm chỉ có 3 khách hàng thật / 4 đơn hàng** (suy ra từ `orders.phone`, không có bảng `customers` riêng — xem chú thích đầu file `db-customers.ts`), khác hẳn ảnh tham chiếu mô tả quy mô "2.486 khách hàng / 249 trang":
  - **Không bịa thêm khách hàng giả để lấp đầy quy mô ảnh mẫu** — phân trang/thẻ KPI/bảng vẫn xây đầy đủ tính năng như ảnh, chỉ hiển thị đúng số liệu thật (hiện tại: "Hiển thị 1-3 của 3 khách hàng", 1 trang duy nhất)
  - **Nút "+ Thêm khách hàng"**: vì khách hàng được suy ra hoàn toàn từ đơn hàng (không có form "tạo khách hàng" độc lập trong data model hiện tại), nút này dẫn tới `/admin/don-hang/tao-moi` (tạo đơn hàng thủ công — cách duy nhất một số điện thoại mới trở thành "khách hàng" trong hệ thống), có tooltip giải thích rõ
  - **4 tab phân loại đổi tên/nhóm lại để khớp hệ thống segment sẵn có** (`vip`/`thuong_xuyen`/`moi`/`khong_hoat_dong` — xem `classifySegment()`): tab "Tất cả", "Khách hàng mới" (`moi`), "Khách hàng thân thiết" (gộp `thuong_xuyen` + `vip`, vì VIP cũng là khách rất thân thiết), và **thêm segment mới `tiem_nang`** (Tiềm năng — khách có đơn bị huỷ nhưng chưa có đơn nào hoàn tất, cần chăm sóc thêm để chuyển đổi) để khớp đúng 4 tab của ảnh tham chiếu — không có khách hàng thật nào thuộc nhóm này ở thời điểm hiện tại nên tab hiển thị trống, đúng thực tế
  - **Right-side detail panel động (click dòng → panel bên phải cập nhật) trong ảnh mẫu KHÔNG triển khai** vì đây là app JSX render phía server (không có SPA/client-side reactivity) — giữ nguyên pattern đã có: trang hồ sơ riêng `/admin/khach-hang/:phone` (đúng tiền lệ `OrderDetail.tsx`, `CategoryForm.tsx`...), bổ sung thêm phần **"Ghi chú"** ở trang này (xem mục Thêm mới) để khớp đầy đủ nội dung panel trong ảnh (Thông tin khách hàng/Thống kê mua hàng/Đơn hàng gần đây/Ghi chú)
  - **5 thẻ KPI có % so với kỳ trước** (trước đây chỉ có ghi chú tĩnh, không có % thật) — thêm 2 hàm mới `getCustomersSummaryThisMonth()`/`getCustomersSummaryLastMonth()` trong `db-customers.ts` (đúng pattern `getOrdersSummaryThisMonth/LastMonth` của `db-orders.ts`) để tính % tăng trưởng khách mới/tổng chi tiêu/giá trị đơn TB theo tháng, dùng cùng công thức `pct()` với module Đơn hàng
  - **Thêm phân trang thật** (trước đây `listCustomers()` trả về toàn bộ không phân trang) — lọc/sắp xếp toàn bộ rồi cắt trang ở tầng route (`filterAndSortCustomers()` dùng chung cho trang danh sách + xuất CSV, đảm bảo CSV luôn khớp đúng bộ lọc/tab đang xem)

### Thêm mới (Added)
- **Migration `migrations/0010_customer_notes.sql`**: tạo bảng **`customer_notes`** (`phone` PK, `note`, `updated_by`, `updated_at`) — ghi chú NỘI BỘ của admin/nhân viên về khách hàng (thói quen mua hàng, lưu ý giao hàng...), tách biệt hoàn toàn khỏi đơn hàng, không seed dữ liệu mẫu; đã áp dụng thành công vào D1 local
- **`db-customers.ts`**: thêm segment `tiem_nang` vào `CustomerSegment`/`CUSTOMER_SEGMENT_LABELS`/`classifySegment()`; thêm `CustomerPeriodSummary`/`getCustomersSummaryThisMonth()`/`getCustomersSummaryLastMonth()`; thêm `getCustomerNote()`/`saveCustomerNote()` (đọc/lưu ghi chú, dùng `INSERT ... ON CONFLICT DO UPDATE`); mở rộng `CustomerStats` (`loyalCount`, `potentialCount`, `totalSpent`, `avgOrderValue`)
- **Trang hồ sơ khách hàng (`CustomerDetail.tsx`)**: đổi layout 2 cột (`customer-detail-grid`) — cột trái "Đơn hàng gần đây" (đổi tên từ "Lịch sử đơn hàng" theo đúng nhãn ảnh mẫu, có link "Chi tiết" dẫn thẳng tới đơn), cột phải thêm thẻ **"Ghi chú"** mới (textarea + nút Lưu, gửi `POST /admin/khach-hang/:phone/ghi-chu`)
- **Route mới** `POST /admin/khach-hang/:phone/ghi-chu` (lưu ghi chú khách hàng)
- **CSS mới trong `admin.css`**: `.segment-pill.seg-potential` (cam, cho nhóm Tiềm năng), `.customers-kpi-grid` (5 cột + responsive), `.customer-cell`/`-avatar`/`-name`/`-sub` (avatar tròn trong bảng danh sách), `.customer-detail-grid`, `.customer-info-list`/`-row`/`-row-label`, `.customer-note-form`/`textarea`, `.customer-note-meta` — kèm responsive Tablet (≤1100px) và Mobile (≤768px)

---

## [2.5.7] — 2026-07-22

### Thay đổi (Changed) — xây dựng mới module "Kho hàng" trong Admin Dashboard theo ảnh giao diện tham chiếu
- **Trang tồn kho (`/admin/kho-hang`) xây mới hoàn toàn** theo bố cục/phong cách ảnh mockup người dùng cung cấp (header "Kho hàng" + tìm kiếm/chuông/avatar, tab bar, 5 thẻ KPI, thanh lọc + bảng, chân phân trang, sidebar 3 thẻ), đồng nhất với thương hiệu HLA FreshFarm, tái dùng trực tiếp các pattern đã xây cho module Đơn hàng/Sản phẩm/Danh mục (`admin-page-header`, `admin-kpi-grid`/`products-kpi-grid`, `order-tabs`/`order-tab`, `admin-panel`, `admin-filter-bar`, `admin-table`/`orders-table`, `status-pill`, `orders-main-grid`/`orders-sidebar`, `admin-side-card`, `order-actions`/`order-action-btn`, `category-donut-wrap`/`category-legend*` cho Chart.js donut)
- **Thích ứng bắt buộc vì HLA FreshFarm chỉ có 1 kho lưu trữ thật** (xưởng tại Xóm 02, Hà Thiệp, Quảng Ninh, Quảng Trị), khác hẳn ảnh tham chiếu mô tả chuỗi kho rau củ nhiều địa điểm (Kho chính/Kho mát/Kho phụ, 56 sản phẩm giả, 8.425kg, 256 triệu đồng):
  - **Bỏ hẳn khái niệm "kho"** (không có cột "Kho" trong bảng, không có donut "theo kho") — quản lý tồn kho theo **sản phẩm**, đúng thực tế 1 địa điểm duy nhất
  - **Donut "Tổng quan tồn kho" đổi từ "theo kho" (ảnh mẫu) sang "theo danh mục"** (3 danh mục thật: Nhang Thơm/Nụ Hương Thảo Mộc/Đặc Sản Quê) — tái dùng đúng widget Chart.js đã có ở `ProductsAdmin.tsx`, kèm danh sách chi tiết giá trị tồn theo từng danh mục + tổng cộng (thay cho "Chi tiết kho" trong ảnh mẫu)
  - **Tab "Chuyển kho" (chuyển hàng giữa các kho) trong ảnh mẫu bị loại bỏ** vì không áp dụng được với 1 kho duy nhất — thay bằng tab **"Kiểm kho"** (đối chiếu số lượng thực tế đếm được so với hệ thống), phù hợp và cần thiết hơn với quy mô thực tế
  - **Thẻ KPI thứ 5 "Kho hàng: 4" (số lượng kho) trong ảnh mẫu bị loại bỏ** (vô nghĩa với 1 địa điểm) — thay bằng **"Sản phẩm theo dõi"** (tổng số sản phẩm đang quản lý tồn kho)
  - **Bảng rút từ 10 cột (ảnh mẫu) xuống 9 cột**: bỏ cột "Kho" (không có khái niệm kho) và cột "Giá vốn TB" (schema `products` hiện tại không có trường giá vốn/cost basis, chỉ có `price_original`/`price_sale` — quyết định không bịa dữ liệu giá vốn giả, dùng `price_sale` để tính giá trị tồn kho, nhất quán với cách `getProductsSummary()` đã tính từ trước)
  - **Nút thao tác nhanh mỗi dòng sản phẩm**: 3 icon Nhập kho/Xuất kho/Kiểm kho, dẫn thẳng tới form tương ứng với sản phẩm đã chọn sẵn (`?product_id=`)
- **Thêm mục menu "Kho hàng" vào `AdminLayout.tsx`** (`{ href: '/admin/kho-hang', icon: 'fa-warehouse', label: 'Kho hàng' }`, đặt giữa "Danh mục" và "Khách hàng") — đúng tiền lệ v2.5.6 (Danh mục): thêm mục này vì chính là module đang được xây dựng trong phiên bản này

### Thêm mới (Added)
- **Migration `migrations/0009_stock_transactions.sql`**: tạo bảng **`stock_transactions`** (sổ cái giao dịch kho) — `id`, `product_id` (FK `products`), `type` (`nhap`/`xuat`/`kiemke`), `quantity` (thay đổi có dấu), `stock_before`, `stock_after`, `note`, `created_by` (lưu tên tĩnh, không FK tới `admin_users`, để giữ toàn vẹn lịch sử nếu tài khoản nhân viên bị xoá sau này), `created_at` — kèm 2 index (`product_id`, `created_at`); có chú thích tiếng Việt giải thích rõ lý do không có cột "kho" và không seed dữ liệu mẫu (nguyên tắc không dùng dữ liệu giả); đã áp dụng thành công vào D1 local
- **Data-access layer mới `src/lib/db-inventory.ts`** (~13.4KB): `StockTxnType`/`STOCK_TXN_LABELS`/`STOCK_TXN_ICONS`, `StockTransactionRow`, `InventoryItem`, `StockLevel`/`STOCK_LEVEL_LABELS`/`getStockLevel()` (mức tồn kho riêng cho module Kho hàng, chỉ dựa vào `stock_quantity` so với `stock_min`, khác `ProductStatus` của module Sản phẩm vốn còn phụ thuộc `is_active`), `listInventory()` (danh sách có lọc theo danh mục/mức tồn/tìm kiếm), `InventorySummary`/`getInventorySummary()` (5 chỉ số KPI tính trực tiếp từ D1), `InventoryByCategory`/`getInventoryByCategory()` (phân bổ giá trị tồn theo danh mục cho donut), `getLowStockItems()`, `listRecentTransactions()`, `listTransactionsFiltered()` (lọc theo loại giao dịch — dùng cho 3 tab lịch sử), `inventoryToCsv()`/`transactionsToCsv()` (xuất CSV có BOM UTF-8, theo đúng khuôn `productsToCsv()`)
- **Hàm cốt lõi `createStockTransaction(db, input)`**: ghi nhận 1 giao dịch kho VÀ cập nhật `products.stock_quantity` **trong cùng 1 lệnh `db.batch()`** — đảm bảo bảng sản phẩm và sổ cái giao dịch không bao giờ lệch nhau. Quy ước: `nhap` cộng số lượng dương vào tồn kho; `xuat` trừ số lượng khỏi tồn kho; `kiemke` nhận **số lượng thực tế đếm được** (không phải chênh lệch) và tự tính `quantity = actual - stock_before` — khớp đúng quy trình kiểm kho thực tế (nhân viên đếm và nhập số đếm được, không phải tự tính delta)
- **3 file trang mới**:
  - `src/pages/admin/Inventory.tsx` (~16.8KB) — trang chính "Tồn kho" (tab đang chọn), đầy đủ page header, 5 KPI, 4 tab, bảng + sidebar donut-theo-danh-mục/sắp-hết/giao-dịch-gần-đây
  - `src/pages/admin/InventoryForm.tsx` (~5.9KB) — form dùng chung cho 3 loại giao dịch Nhập kho/Xuất kho/Kiểm kho (tham số `type`), tự đổi nhãn/màu/gợi ý theo loại; JS nhỏ hiển thị tồn kho hiện tại của sản phẩm đang chọn ngay trong form
  - `src/pages/admin/InventoryTransactions.tsx` (~5.7KB) — trang lịch sử giao dịch dùng chung cho 3 tab Nhập kho/Xuất kho/Kiểm kho, có tìm kiếm theo tên/SKU
- **9 route mới trong `src/routes/admin.tsx`** dưới mục "Kho hàng (admin only)": `GET /admin/kho-hang` (danh sách tồn kho + lọc + KPI + sidebar), `GET /admin/kho-hang/xuat-file` (xuất CSV tồn kho), `GET /admin/kho-hang/{nhap-kho,xuat-kho,kiem-kho}` (lịch sử giao dịch theo loại), `GET`/`POST /admin/kho-hang/{nhap-kho,xuat-kho,kiem-kho}/them` (form tạo + xử lý ghi nhận giao dịch, dùng chung 1 cặp hàm `renderTransactionFormPage`/`handleCreateTransaction` cho cả 3 loại)
- **CSS mới trong `admin.css`**: `.inventory-tabs`, `.qty-ok`, `.admin-filter-bar-form`, `.admin-panel-link-sm`, `.prod-thumb-sm`/`.prod-thumb-sm-placeholder`, `.inventory-detail-list/-row/-total`, `.inventory-low-stock-list/-row/-name`, `.inventory-txn-list/-row/-icon` (+ `.txn-nhap`/`.txn-xuat`/`.txn-kiemke`)/`-info/-title/-sub/-time` — kèm responsive cho Tablet (≤1100px, dùng chung khối `.orders-main-grid` đã có) và Mobile (≤768px: filter form xếp cột, danh sách sắp hết/giao dịch wrap dòng)

### Thay đổi hành vi (Behavior change)
- **Chặn xuất kho vượt tồn kho hiện có**: route `POST /admin/kho-hang/xuat-kho/them` kiểm tra `qty > product.stock_quantity` trước khi gọi `createStockTransaction()`, trả lại form kèm thông báo lỗi rõ ràng nếu vượt — tránh tồn kho âm ngoài ý muốn (hàm `createStockTransaction()` tự chặn thêm ở tầng dưới, không cho `stock_after < 0`)
- **`stock_quantity` từ nay có lịch sử đầy đủ**: trước đây chỉ chỉnh được qua form sửa sản phẩm, không có sổ cái/audit trail; từ v2.5.7, mọi thay đổi tồn kho qua module "Kho hàng" đều được ghi lại trong `stock_transactions`. **Lưu ý phạm vi**: form sửa sản phẩm ở `/admin/san-pham` vẫn cho chỉnh trực tiếp `stock_quantity` như cũ (không tự động ghi sổ cái) — nằm ngoài phạm vi yêu cầu của phiên bản này (chỉ xây module "Kho hàng" theo ảnh tham chiếu)

### Đã kiểm tra (Verified)
- `npm run build` — thành công, `dist/_worker.js` 352.01 kB (gzip 81.27 kB)
- Curl (đăng nhập admin): `GET /admin/kho-hang` — HTTP 200, đúng 6 sản phẩm thật, 5 KPI đúng số liệu D1 (24.190.000đ / 148 / 4 / 0 / 6), donut theo danh mục đúng tỷ lệ, sidebar "Sản phẩm sắp hết" hiển thị đúng 4 sản phẩm, "Giao dịch kho gần đây" hiển thị đúng trạng thái trống khi chưa có giao dịch
- Curl: `GET /admin/kho-hang/{nhap-kho,xuat-kho,kiem-kho}` và `/them` — tất cả HTTP 200, form hiển thị đúng dropdown 6 sản phẩm + tồn kho hiện tại; `?product_id=1` chọn sẵn đúng sản phẩm
- Curl: `POST /admin/kho-hang/nhap-kho/them` (nhập +10 sản phẩm #1) — redirect 302 kèm thông báo thành công; D1 xác nhận `stock_quantity` 18→28 và bản ghi `stock_transactions` đúng (`quantity=10, stock_before=18, stock_after=28`)
- Curl: `POST /admin/kho-hang/xuat-kho/them` (xuất vượt tồn kho, qty=9999) — bị chặn đúng, trả về HTTP 200 kèm thông báo lỗi, KHÔNG redirect, KHÔNG ghi nhận giao dịch
- Curl: `POST /admin/kho-hang/xuat-kho/them` (xuất hợp lệ -5) — redirect 302 thành công; D1 xác nhận tồn kho 28→23
- Curl: `POST /admin/kho-hang/kiem-kho/them` (kiểm kho nhập số thực tế đếm được = 20, tồn hệ thống đang 23) — redirect 302 thành công; D1 xác nhận `quantity=-3` (tự tính đúng chênh lệch), `stock_before=23, stock_after=20`
- Curl: `GET /admin/kho-hang/xuat-file` — trả CSV đúng UTF-8 BOM, 6 dòng sản phẩm, nhãn trạng thái/tiêu đề không dấu đúng quy ước
- Đã sửa lỗi phát hiện trong lúc kiểm tra: `listInventory()`/`getLowStockItems()` ban đầu dùng nhầm `getProductStatus()` (nhãn "Đang ẩn"/"Đang bán" của module Sản phẩm) thay vì `getStockLevel()` (nhãn "Đủ hàng"/"Sắp hết"/"Hết hàng" đúng cho module Kho hàng) — đã sửa lại đúng, kiểm tra lại xác nhận nhãn hiển thị đúng
- Regression: toàn bộ trang admin khác (`/admin`, `/admin/don-hang`, `/admin/san-pham`, `/admin/danh-muc`, `/admin/khach-hang`, `/admin/phuong-thuc-thanh-toan`, `/admin/nhan-vien`, `/admin/cai-dat`) và trang công khai (`/`, `/products`, `/about`, `/contact`) — vẫn đều HTTP 200, không có regression
- Mục menu "Kho hàng" trên `AdminLayout.tsx` — hiển thị đúng icon `fa-warehouse`, có class `active` khi đang ở `/admin/kho-hang`
- Dữ liệu D1 được khôi phục sạch về trạng thái gốc (0 giao dịch trong `stock_transactions`, `stock_quantity` sản phẩm #1 về lại 18) sau toàn bộ quá trình kiểm tra
- `pm2 logs --nostream` — không có lỗi mới phát sinh (chỉ có warning Telegram Unauthorized đã biết từ trước, không liên quan module này)

---

## [2.5.6] — 2026-07-21

### Thay đổi (Changed) — xây dựng mới module "Danh mục" trong Admin Dashboard theo ảnh giao diện tham chiếu
- **Trang danh sách (`/admin/danh-muc`) xây mới hoàn toàn** theo bố cục/phong cách ảnh mockup người dùng cung cấp (dạng SaaS Admin Dashboard hiện đại), đồng nhất với thương hiệu HLA FreshFarm, tái dùng trực tiếp các pattern đã xây cho module Đơn hàng/Thanh toán (`admin-panel`, `admin-table`, `admin-filter-bar`, `status-pill`, `orders-main-grid`/`orders-sidebar`, `admin-side-card`, `order-actions`/`order-action-btn`):
  - **Page header riêng** (mới, class `.admin-page-header`): tiêu đề "Quản lý danh mục" + phụ đề "Tạo, chỉnh sửa và quản lý các danh mục sản phẩm" + nút xanh **"+ Thêm danh mục"** góc phải
  - **Thanh lọc trong thẻ bảng**: ô chọn trạng thái ("Tất cả trạng thái"/"Đang hiển thị"/"Ẩn") bên trái, ô tìm kiếm tên danh mục bên phải
  - **Bảng đúng 5 cột theo mẫu**: Danh mục (icon tròn màu + tên + slug), Mô tả, Số sản phẩm, Trạng thái (badge "Đang hiển thị"/"Ẩn"), Thao tác (nút sửa/ẩn-hiện/xoá dạng icon)
  - **Icon danh mục có màu theo bảng màu 10 màu tuần hoàn** (`.category-icon-badge.color-0`…`.color-9`, cycling theo vị trí dòng trong bảng), tái dùng ánh xạ `CATEGORY_ICON` (slug → icon FontAwesome) đã có ở `Products.tsx`, mở rộng thêm cho admin; danh mục không có icon ánh xạ sẵn (ví dụ danh mục tự tạo mới) dùng icon mặc định `fa-tag`
  - **Chân trang phân trang được đơn giản hoá có chủ đích**: vì số danh mục thật của HLA FreshFarm luôn nhỏ (hiện tại 3–4, không như 10 danh mục giả trong ảnh mẫu), không xây dựng logic phân trang nhiều trang đầy đủ như `ProductsAdmin.tsx` — chỉ hiển thị dòng tĩnh một trang duy nhất "Hiển thị 1-N của N danh mục" kèm nút điều hướng bị disable và ô "N/trang" cố định, đúng quy mô dữ liệu thực tế
  - **Sidebar phải 3 thẻ đúng bố cục mẫu**: **"Tổng quan danh mục"** (icon + số tổng lớn + 2 dòng phụ Đang hiển thị/Ẩn có chấm màu, số liệu thật từ D1), **"Danh mục phổ biến"** (danh sách top danh mục theo số sản phẩm giảm dần + nút "Xem tất cả"), **"Ghi chú"** (thẻ hướng dẫn)
  - **Nội dung thẻ "Ghi chú" được viết lại khác ảnh mẫu gốc**: ảnh tham chiếu mô tả tính năng kéo-thả sắp xếp danh mục, nhưng codebase hiện tại **chưa triển khai drag-and-drop** ở đâu cả — quyết định thiết kế: đổi nội dung ghi chú sang hướng dẫn dùng trường số **"Thứ tự hiển thị"** (`sort_order`) có sẵn trong form Thêm/Sửa để sắp xếp thay vì tuyên bố sai về một tính năng chưa có
- **Nguyên tắc "không dùng dữ liệu giả" tiếp tục được ưu tiên hơn việc bám số liệu/danh mục trong ảnh mẫu**: chỉ hiển thị **3 danh mục thật** của HLA FreshFarm (Nhang Thơm, Nụ Hương Thảo Mộc, Đặc Sản Quê, tổng 6 sản phẩm) — không dùng 10 danh mục rau củ/tạp hoá giả trong ảnh tham khảo — đúng yêu cầu "Không sử dụng dữ liệu giả quá xa với ngành hàng của HLA FreshFarm"
- **Thêm mục menu "Danh mục" vào `AdminLayout.tsx`** (`{ href: '/admin/danh-muc', icon: 'fa-sitemap', label: 'Danh mục' }`, đặt giữa "Sản phẩm" và "Khách hàng") — **khác với tiền lệ ở v2.5.5** (không thêm các mục chỉ có trong ảnh mẫu như Kho hàng/Báo cáo/Khuyến mãi/Đánh giá) vì "Danh mục" chính là module đang được xây dựng trong phiên bản này, không phải mục ngoài phạm vi

### Thêm mới (Added)
- **Migration `migrations/0008_category_management.sql`**: thêm 2 cột mới vào bảng `categories` — `description TEXT` (mô tả danh mục) và `is_active INTEGER NOT NULL DEFAULT 1` (trạng thái hiển thị) — kèm seed mô tả tiếng Việt thật cho 3 danh mục hiện có (Nhang Thơm, Nụ Hương Thảo Mộc, Đặc Sản Quê); đã áp dụng vào D1 local (`wrangler d1 migrations apply ... --local`)
- **Module CRUD danh mục hoàn chỉnh trong `src/lib/db-products.ts`** (mở rộng interface `Category` thêm `description`/`is_active`, phần code mới đặt cuối file dưới tiêu đề "Module Danh mục"): `listActiveCategories()` (chỉ lấy danh mục `is_active=1`, dùng cho trang công khai), `CategoryWithCount` (mở rộng `Category` + `product_count`), `listCategoriesWithCounts()` (LEFT JOIN + GROUP BY sản phẩm, hỗ trợ lọc `status`/`query`), `getCategoryById()`, `getCategoryBySlug()`, `countProductsInCategory()` (hàm kiểm tra dùng cho bảo vệ xoá), `CategoriesSummary` + `getCategoriesSummary()` (tổng/đang hiển thị/ẩn), `getPopularCategories()` (top danh mục theo số sản phẩm), `CategoryInput`, `createCategory()`, `updateCategory()`, `toggleCategoryActive()`, `deleteCategory()`, `slugifyCategorySlug()` (sinh slug dạng gạch-ngang, khác `slugifyCode()` dạng gạch-dưới của module Phương thức thanh toán, để khớp đúng quy ước slug danh mục hiện có như `nhang-thom`, `dac-san-que`)
- **6 route mới trong `src/routes/admin.tsx`** dưới mục "Danh mục (admin only)": `GET /admin/danh-muc` (danh sách + lọc + tổng quan + danh mục phổ biến), `GET`/`POST /admin/danh-muc/them` (form thêm + xử lý tạo mới, tự sinh slug qua `slugifyCategorySlug()` nếu để trống, kiểm tra trùng slug), `GET`/`POST /admin/danh-muc/:id/sua` (form sửa + xử lý cập nhật, kiểm tra trùng slug loại trừ chính danh mục đang sửa), `POST /admin/danh-muc/:id/an-hien` (bật/tắt hiển thị), `POST /admin/danh-muc/:id/xoa` (xoá có bảo vệ — xem mục "Thay đổi hành vi" dưới đây)
- **File mới**: `src/pages/admin/Categories.tsx` (trang danh sách, ~9.5KB), `src/pages/admin/CategoryForm.tsx` (form thêm/sửa, ~4.2KB, cấu trúc dựa theo `PaymentMethodForm.tsx`: tên, slug, thứ tự hiển thị, mô tả, checkbox hiển thị/ẩn — kèm banner cảnh báo khi sửa danh mục đang có sản phẩm, giải thích việc ẩn sẽ ẩn theo cả sản phẩm và xoá sẽ bị chặn)
- **CSS mới trong `admin.css`**: `.admin-page-header*` (tiêu đề trang + nút hành động, tái dùng được cho các module khác sau này), `.category-icon-badge` + `.color-0`…`.color-9`, `.category-name-cell/-main/-slug`, `.category-desc-cell`, `.status-pill.category-status-hien/-an`, `.category-overview-card/-icon/-value/-label/-stats/-stat` (+ `.stat-active`/`.stat-hidden`), `.category-popular-row/-name/-count`, `.category-note-card/-icon` — kèm responsive đầy đủ cho Mobile (≤768px, thêm vào khối `@media` sẵn có: page header xếp cột, nút full-width, thẻ tổng quan wrap)

### Thay đổi hành vi (Behavior change)
- **Ẩn danh mục (`is_active=0`) nay lan truyền ẩn cả sản phẩm thuộc danh mục đó trên trang công khai**, dù sản phẩm bản thân vẫn `is_active=1`: hardening `listActiveProducts()` và `getActiveProductBySlug()` trong `db-products.ts` để JOIN thêm điều kiện `c.is_active = 1`; `src/index.tsx` đổi từ `listCategories()` sang `listActiveCategories()` cho route `/products` — kết quả: ẩn danh mục "Nhang Thơm" sẽ ẩn luôn cả nút lọc danh mục đó **và** sản phẩm bên trong khỏi trang `/products` công khai, không cần sửa `src/pages/Products.tsx` (đã nhận `categories` đã được lọc sẵn từ tầng route)
- **Quy tắc bảo vệ xoá danh mục dựa trên số lượng sản phẩm** (khác quy tắc "danh mục cuối cùng đang hoạt động" của module Phương thức thanh toán ở v2.5): vì cột `products.category_id` là `NOT NULL REFERENCES categories(id)` **không có `ON DELETE CASCADE`**, route `POST /admin/danh-muc/:id/xoa` kiểm tra `countProductsInCategory(db, id) > 0` và **chặn xoá hẳn** (không phải chỉ chặn khi là danh mục cuối) kèm thông báo lỗi hiển thị lại ngay trên trang danh sách (không redirect) — nút xoá trên UI cũng được `disabled` sẵn khi `product_count > 0` để tránh người dùng bấm nhầm

### Đã kiểm tra (Verified)
- `npm run build` — thành công, `dist/_worker.js` 324.38 kB (gzip 75.45 kB)
- Curl (đăng nhập admin): `GET /admin/danh-muc` — HTTP 200, hiển thị đúng 3 danh mục thật + đủ marker giao diện mới (page header, thanh lọc, bảng 5 cột, 3 thẻ sidebar)
- Curl: `GET /admin/danh-muc/them` và `GET /admin/danh-muc/:id/sua` — HTTP 200, đủ trường form; trang sửa hiển thị đúng số sản phẩm liên quan
- Curl: `POST /admin/danh-muc/them` (tạo danh mục test "Tinh Dầu Thiên Nhiên") — redirect 302, xuất hiện đúng trong danh sách
- Curl: `POST /admin/danh-muc/1/xoa` (danh mục "Nhang Thơm" có 1 sản phẩm) — bị chặn đúng, hiển thị thông báo `Không thể xóa danh mục "Nhang Thơm" vì vẫn còn 1 sản phẩm...`
- Curl: `POST /admin/danh-muc/:id/xoa` (danh mục test 0 sản phẩm) — xoá thành công, biến mất khỏi danh sách
- Curl: `POST /admin/danh-muc/:id/an-hien` — đổi đúng trạng thái `is_active` trong D1 và badge trạng thái trên giao diện, khôi phục lại đúng trạng thái ban đầu sau kiểm tra
- Curl: lọc `?status=an` và `?q=Nhang` trên `/admin/danh-muc` — trả đúng kết quả đã lọc khớp dữ liệu D1
- Curl: `POST /admin/danh-muc/:id/sua` hợp lệ — redirect 302 thành công; sửa với slug trùng danh mục khác — bị chặn đúng với thông báo "đã được sử dụng bởi danh mục khác"
- Curl: `GET /products` (trang công khai) — ẩn danh mục "Nhang Thơm" làm mất cả nút lọc danh mục **và** sản phẩm `data-category="nhang-thom"` khỏi trang; khôi phục hiển thị lại đưa cả hai trở lại
- Curl: `ProductForm.tsx` (dropdown chọn danh mục khi thêm/sửa sản phẩm) — vẫn hiển thị đúng 3 danh mục, không bị ảnh hưởng bởi việc mở rộng interface `Category`
- Regression: toàn bộ trang admin khác (`/admin`, `/admin/don-hang`, `/admin/san-pham`, `/admin/khach-hang`, `/admin/phuong-thuc-thanh-toan`, `/admin/nhan-vien`, `/admin/cai-dat`) và trang công khai (`/`, `/about`, `/products`, `/contact`) — vẫn đều HTTP 200, không có regression
- Mục menu "Danh mục" trên `AdminLayout.tsx` — hiển thị đúng icon `fa-sitemap`, có class `active` khi đang ở `/admin/danh-muc`
- Dữ liệu D1 được khôi phục sạch về trạng thái gốc (3 danh mục Nhang Thơm/Nụ Hương Thảo Mộc/Đặc Sản Quê, đều `is_active=1`) sau toàn bộ quá trình kiểm tra
- `pm2 logs --nostream` — không có lỗi mới phát sinh (chỉ có warning Telegram Unauthorized đã biết từ trước, không liên quan module này)

---

## [2.5.5] — 2026-07-21

### Thay đổi (Changed) — thiết kế lại toàn bộ module "Sản phẩm" trong Admin Dashboard theo ảnh giao diện tham chiếu
- **Trang danh sách (`/admin/san-pham`) viết lại hoàn toàn** theo bố cục/phong cách ảnh mockup người dùng cung cấp (dạng SaaS Admin Dashboard hiện đại), đồng nhất với thương hiệu HLA FreshFarm (màu xanh lá chủ đạo, bo góc, khoảng cách, typography sẵn có ở `admin.css`, tái dùng trực tiếp các pattern đã xây cho module Đơn hàng ở v2.5.4: `buildQS()`, `admin-side-card`, `status-pill`, `orders-pagination`, `orders-main-grid`/`orders-sidebar`):
  - **Toolbar**: nút **"Thêm sản phẩm"**, **"Nhập Excel"** (input file ẩn, tự động submit form khi chọn file), **"Xuất Excel"** (giữ nguyên bộ lọc), ô chọn danh mục và ô tìm kiếm tên/SKU
  - **5 thẻ KPI** (đúng số lượng ảnh mẫu): Tổng sản phẩm, Đang bán, Hết hàng, Sắp hết hàng, Giá trị tồn kho
  - **Bảng sản phẩm** đúng 8 cột theo mẫu: checkbox chọn dòng, Sản phẩm (ảnh + tên + SKU), Danh mục, Giá bán, Tồn kho, Đã bán, Trạng thái (badge màu theo trạng thái), Thao tác — kèm **phân trang thật**
  - **Sidebar phải 2 thẻ** đúng bố cục mẫu: **"Bộ lọc"** (danh mục, trạng thái, khoảng giá, tìm kiếm) và **"Thống kê danh mục"** (biểu đồ tròn donut + chú giải tỉ lệ %) — thay cho các thẻ tổng quan doanh thu không liên quan tới sản phẩm trong ảnh mẫu
- **Nguyên tắc "không dùng dữ liệu giả" tiếp tục được ưu tiên hơn việc bám số liệu lớn trong ảnh mẫu**: toàn bộ 5 số KPI và biểu đồ tròn danh mục đều truy vấn **thật từ D1** tại thời điểm tải trang (6 sản phẩm/3 danh mục thật — Nhang Thơm, Nụ Hương Thảo Mộc, Đặc Sản Quê — không phải 256 sản phẩm/4 danh mục giả như ảnh tham khảo) — đúng yêu cầu "Không sử dụng dữ liệu giả quá xa với ngành hàng của HLA FreshFarm"
- **Không hiển thị % thay đổi giả trên thẻ KPI (khác thiết kế module Đơn hàng)**: sản phẩm không có dữ liệu lịch sử theo ngày/tháng để tính so sánh kỳ trước (khác đơn hàng có `created_at` theo luồng phát sinh liên tục) — quyết định thiết kế: mỗi thẻ KPI hiện **ghi chú mô tả trung lập** thay cho số % (ví dụ "Toàn bộ danh mục HLA FreshFarm", "Còn đủ hàng, đang hiển thị", "Cần nhập hàng ngay", "Dưới mức tồn kho tối thiểu", "Tính theo giá bán hiện tại") — nối tiếp tinh thần của thẻ "Sản phẩm sắp hết hàng" ở Dashboard chính (không có % tự chế)
- **Trạng thái sản phẩm được chuẩn hoá thành 4 mức rõ ràng** (kiểu `ProductStatus`): **Đang ẩn** (`is_active=0`, bất kể tồn kho) → **Hết hàng** (`is_active=1` và `stock_quantity<=0`) → **Sắp hết** (`is_active=1` và `stock_quantity<=stock_min`) → còn lại là **Đang bán** — thay cho quy tắc 3 mức tồn kho đơn giản (Sắp hết/Thấp/Đủ hàng) ở Dashboard chính
- **Sidebar/Header dùng chung (`AdminLayout.tsx`) giữ nguyên không đổi**, các mục menu chỉ có trong ảnh mẫu (Danh mục, Kho hàng, Báo cáo, Khuyến mãi, Đánh giá) **không được thêm vào** — đúng phạm vi yêu cầu chỉ thiết kế lại module "Sản phẩm", theo đúng tiền lệ đã áp dụng cho module Đơn hàng ở v2.5.4

### Thêm mới (Added)
- **Nhập Excel/CSV cập nhật giá & tồn kho** (`POST /admin/san-pham/nhap-file`, nhận file qua `c.req.parseBody()` multipart) — **tính năng nhập file đầu tiên trong codebase**: đọc file CSV (có hỗ trợ giá trị có dấu ngoặc kép chứa dấu phẩy), khớp từng dòng theo **SKU**, cập nhật `price_original`/`price_sale`/`stock_quantity`/`stock_min` cho sản phẩm **đã tồn tại**; dòng SKU không khớp trong hệ thống bị báo lỗi rõ ràng theo từng dòng, **không tạo sản phẩm mới** từ file nhập (tránh dữ liệu rác thiếu trường bắt buộc như tên/danh mục/ảnh) — kết quả nhập (số dòng thành công/lỗi) hiển thị dạng banner thông báo trên trang danh sách sau khi redirect
- **Xuất Excel/CSV sản phẩm** (`/admin/san-pham/xuat-file`, giữ nguyên bộ lọc đang áp dụng) — file CSV có UTF-8 BOM để Excel hiển thị đúng dấu tiếng Việt, gồm: SKU, Tên sản phẩm, Danh mục, Giá gốc, Giá bán, Đơn vị, Tồn kho, Tồn kho tối thiểu, Đã bán, Trạng thái
- **Hàm mới trong `src/lib/db-products.ts`**: `getProductStatus()` + type `ProductStatus` (4 mức trạng thái, dùng chung TS và biểu thức SQL `STATUS_CASE_SQL`), `getProductsSummary()` (5 số KPI thật từ D1), `getCategoryStats()` (số lượng + tỉ lệ % sản phẩm theo từng danh mục, phục vụ biểu đồ tròn), `getSoldQuantityBySku()` (tổng số lượng đã bán theo SKU, tính từ `order_items` loại trừ đơn đã hủy), `listProductsFiltered()` (lọc theo danh mục/trạng thái/khoảng giá/tên-SKU + phân trang), `productsToCsv()`, `importProductsFromCsv()` (parser CSV tự viết, xử lý giá trị có dấu ngoặc kép)
- **Biểu đồ tròn (donut) danh mục sản phẩm** — biểu đồ donut đầu tiên trong codebase (Dashboard chính dùng biểu đồ đường/line cho doanh thu 7 ngày), dùng Chart.js (`cutout: 68%`) kèm **chú giải HTML tự vẽ** (không dùng legend mặc định của Chart.js) để khớp đúng phong cách ảnh mẫu
- **CSS mới trong `admin.css`**: `.products-toolbar*`, `.products-kpi-grid` (5 cột, responsive về 3 cột ở Tablet và 2 cột ở Mobile), `.status-pill.product-status-*` (4 màu theo trạng thái), `.price-range-row`, `.category-donut-wrap`, `.category-legend*` — kèm responsive đầy đủ cho Tablet (≤1100px) và Mobile (≤768px)

### Thay đổi hành vi (Behavior change)
- `GET /admin/san-pham` nay nhận thêm các query filter (`category_id`, `status`, `price_min`, `price_max`, `q`, `page`, `page_size`) và trả về danh sách đã lọc + phân trang thay vì luôn hiển thị toàn bộ sản phẩm không lọc như trước
- Route `/admin/san-pham/them`, `/admin/san-pham/:id/sua`, `/admin/san-pham/:id/an-hien`, `/admin/san-pham/:id/xoa` và hàm `parseProductForm()` **giữ nguyên không đổi** — Phase 6 chỉ tập trung vào trang danh sách/dashboard theo đúng phạm vi ảnh tham chiếu, không đổi luồng thêm/sửa/xoá sản phẩm hiện có

### Đã kiểm tra (Verified)
- `npm run build` — thành công, `dist/_worker.js` 309.41 kB (gzip 73.02 kB)
- Curl (đăng nhập admin): `/admin/san-pham` — HTTP 200, đủ marker giao diện mới (5 thẻ KPI, toolbar, bảng đúng 8 cột, 2 thẻ sidebar); giá trị KPI khớp đúng dữ liệu D1 thật (`Tổng=6, Đang bán=2, Hết hàng=0, Sắp hết=4, Giá trị tồn kho=24.190.000đ`); tỉ lệ danh mục khớp đúng (Nhang Thơm 16.7%, Nụ Hương Thảo Mộc 50%, Đặc Sản Quê 33.3%)
- Curl: lọc theo `category_id`, `status`, `q`, `price_min`/`price_max`, `page`/`page_size` — đều trả đúng kết quả đã lọc/phân trang khớp dữ liệu D1
- Curl: `GET /admin/san-pham/xuat-file` — trả CSV đúng `Content-Type`, BOM, đúng dữ liệu, giữ nguyên bộ lọc
- Curl: `POST /admin/san-pham/nhap-file` (file test có 1 SKU thật + 1 SKU giả) — cập nhật đúng giá/tồn kho cho SKU thật (xác nhận qua D1 `SELECT`), báo lỗi rõ ràng cho SKU giả không khớp; đã khôi phục lại dữ liệu test về giá trị gốc sau khi kiểm tra (xác nhận qua D1 `SELECT`)
- Curl: `POST /admin/san-pham/:id/an-hien` (bật/tắt hiển thị) — đổi đúng trạng thái sang "Đang ẩn" rồi khôi phục lại "Đang bán", xác nhận qua D1 `SELECT`
- Curl: `GET /admin/san-pham/them` và `GET /admin/san-pham/:id/sua` — vẫn HTTP 200, không bị ảnh hưởng bởi thay đổi ở trang danh sách
- Regression: toàn bộ trang admin khác (`/admin`, `/admin/don-hang`, `/admin/khach-hang`, `/admin/phuong-thuc-thanh-toan`, `/admin/nhan-vien`, `/admin/cai-dat`) và trang công khai (`/`, `/products`, `/about`, `/contact`, trang chi tiết sản phẩm) — vẫn đều HTTP 200, không có regression
- `pm2 logs --nostream` — không có lỗi mới phát sinh (chỉ có warning Telegram Unauthorized đã biết từ trước, không liên quan module này)

---

## [2.5.4] — 2026-07-21

### Thay đổi (Changed) — thiết kế lại toàn bộ module "Đơn hàng" trong Admin Dashboard theo ảnh giao diện tham chiếu
- **Trang danh sách (`/admin/don-hang`) viết lại hoàn toàn** theo bố cục/phong cách ảnh mockup người dùng cung cấp (dạng SaaS Admin Dashboard hiện đại), đồng nhất với thương hiệu HLA FreshFarm (màu xanh lá chủ đạo, bo góc, khoảng cách, typography sẵn có ở `admin.css`):
  - **Thanh tab lọc trạng thái** (Tất cả/Mới/Đang xử lý/Đang giao/Đã giao/Đã hủy) kèm số lượng thật từng trạng thái (`orders-toolbar` + `order-tabs`), cùng 2 nút hành động **"Tạo đơn hàng"** và **"Xuất Excel"** ở góc phải toolbar
  - **6 thẻ KPI** (thay 4 thẻ cũ theo đúng số lượng ảnh mẫu): Tổng đơn hàng, Đơn hàng hôm nay, Đơn hàng hôm qua, Đơn hàng tháng này, Doanh thu tháng này, Đơn đang xử lý — mỗi thẻ có icon màu riêng (xanh/lam/cam/tím/xanh/đỏ) và **% thay đổi so với kỳ trước** (tái dùng logic `pctChange()` từ Dashboard)
  - **Bảng đơn hàng** đúng 8 cột theo mẫu: checkbox chọn dòng, Mã đơn hàng, Khách hàng (kèm SĐT), Ngày đặt, Tổng tiền, Thanh toán (badge), Trạng thái (badge màu theo trạng thái), Thao tác (xem chi tiết) — kèm **phân trang thật** (`orders-pagination`, chọn số dòng/trang)
  - **Sidebar phải 3 thẻ** đúng bố cục mẫu: **"Bộ lọc"** (tìm khách hàng, lọc theo phương thức thanh toán, khoảng ngày đặt), **"Tổng quan doanh thu"** (tổng doanh thu/đã thanh toán/chưa thanh toán/giá trị đơn trung bình — số liệu thật từ D1, loại trừ đơn đã hủy), **"Hỗ trợ"** (nút gọi ngay tới hotline `0972 726 829`)
- **Nguyên tắc "không dùng dữ liệu giả" được ưu tiên hơn việc bám số liệu lớn trong ảnh mẫu**: toàn bộ 6 số KPI, số trong tab lọc, và khối "Tổng quan doanh thu" đều truy vấn **thật từ D1** tại thời điểm tải trang (ví dụ tổng đơn hàng thật hiện tại là 4, không phải số ảo "1.248" như ảnh tham khảo) — đúng yêu cầu "Không sử dụng dữ liệu giả quá xa với ngành hàng của HLA FreshFarm"
- **Diễn giải lại bộ lọc "Phương thức giao hàng" trong ảnh mẫu** thành **"Kênh đặt hàng"** (Website / Tại quầy - Admin tạo), dùng ngay cột `source` đã có sẵn trong bảng `orders` — không phát sinh cột/schema mới không cần thiết
- **Suy luận trạng thái thanh toán** (chưa có cột riêng trong schema): `payment_method != 'cod'` → badge xanh "Đã thanh toán"; `payment_method = 'cod'` → badge xám mặc định — đúng bản chất nghiệp vụ COD/chuyển khoản hiện tại của shop

### Thêm mới (Added)
- **Tạo đơn hàng thủ công từ Admin** (`/admin/don-hang/tao-moi`, GET hiển thị form + POST xử lý) — phục vụ trường hợp Admin/Nhân viên nhận đơn qua điện thoại/tại quầy: chọn sản phẩm từ danh sách sản phẩm đang bán, nhập số lượng (JS thuần tính tổng tiền theo thời gian thực, không cần build step), điền thông tin khách hàng + phương thức thanh toán + trạng thái khởi tạo; đơn tạo từ đây được gắn `source='admin'` để phân biệt với đơn khách tự đặt qua website (`source='website'`)
- **Trang chi tiết đơn hàng** (`/admin/don-hang/:id`) — xem đầy đủ thông tin khách hàng, danh sách sản phẩm trong đơn kèm tổng tiền, và **cập nhật trạng thái ngay tại trang chi tiết** (trước đây chỉ đổi được trực tiếp trên dòng bảng ở trang danh sách); có khối "Liên hệ khách hàng" với nút gọi điện (`tel:`) và link nhanh tới hồ sơ khách hàng (module Khách hàng)
- **Xuất Excel/CSV đơn hàng** (`/admin/don-hang/xuat-file`, giữ nguyên bộ lọc đang áp dụng) — file CSV có UTF-8 BOM để Excel hiển thị đúng dấu tiếng Việt, gồm: Mã đơn hàng, Khách hàng, Điện thoại, Email, Địa chỉ, Số lượng SP, Tổng tiền, Phương thức thanh toán, Kênh đặt hàng, Trạng thái, Ngày đặt
- **Hàm mới trong `src/lib/db-orders.ts`**: `getOrdersSummaryAllTime/Today/Yesterday/ThisMonth/LastMonth()` (đếm đơn theo từng trạng thái + tổng, cho từng khoảng thời gian), `getRevenueOverview()` (tổng doanh thu/đã thanh toán/chưa thanh toán/giá trị đơn TB, loại trừ đơn hủy), `listOrdersFiltered()` (lọc theo trạng thái/phương thức thanh toán/kênh/tên-SĐT khách/khoảng ngày + phân trang), `ordersToCsv()`, `createManualOrder()`, `generateOrderCode()`
- **File mới**: `src/pages/admin/OrderDetail.tsx` (trang chi tiết đơn hàng), `src/pages/admin/OrderForm.tsx` (form tạo đơn hàng thủ công)
- **CSS mới trong `admin.css`**: toàn bộ class phục vụ module Đơn hàng mới (`.order-tabs`, `.orders-kpi-grid`, `.orders-main-grid`, `.orders-sidebar`, `.orders-table`, `.orders-pagination`, `.admin-side-card`, `.order-detail-grid`, `.order-info-grid`, `.order-item-row`, v.v.) kèm responsive đầy đủ cho Tablet (≤1100px) và Mobile (≤768px)

### Thay đổi hành vi (Behavior change)
- `POST /admin/don-hang/:id/trang-thai`: sau khi cập nhật trạng thái, nay **chuyển hướng về trang chi tiết đơn hàng** (`/admin/don-hang/:id`) thay vì về trang danh sách như trước — phù hợp với luồng mới khi trạng thái được đổi từ trang chi tiết

### Đã kiểm tra (Verified)
- `npm run build` — thành công, `dist/_worker.js` 293.01 kB (gzip 68.90 kB)
- Curl (đăng nhập admin): `/admin/don-hang` và `/admin/don-hang?status=moi` — HTTP 200, đủ marker giao diện mới (tab trạng thái, 6 thẻ KPI, bảng đúng 8 cột, 3 thẻ sidebar), lọc theo trạng thái trả đúng số lượng đơn khớp dữ liệu D1 thật
- Curl: `/admin/don-hang/:id` (đơn thật + đơn tạo test) — hiển thị đúng thông tin, đúng danh sách sản phẩm
- Curl: `/admin/don-hang/xuat-file` — trả CSV đúng `Content-Type`, BOM, đúng dữ liệu, giữ nguyên bộ lọc
- Curl: `GET /admin/don-hang/tao-moi` — HTTP 200, form hiển thị đúng sản phẩm + phương thức thanh toán đang hoạt động; `POST /admin/don-hang/tao-moi` (đơn test 2 x Nhang Vetiver) — tạo đúng đơn `source='admin'`, tổng tiền khớp, redirect 302 tới trang chi tiết
- Curl: `POST /admin/don-hang/:id/trang-thai` (đổi trạng thái đơn test) — cập nhật đúng D1, redirect 302 về trang chi tiết
- Xoá sạch dữ liệu đơn hàng test (order + order_items) khỏi D1 sau khi kiểm tra xong
- Regression: toàn bộ trang admin khác (`/admin`, `/admin/san-pham`, `/admin/khach-hang`, `/admin/phuong-thuc-thanh-toan`, `/admin/nhan-vien`, `/admin/cai-dat`) và trang công khai (`/`, `/about`, `/products`, `/contact`) — vẫn đều HTTP 200, không có regression
- `pm2 logs --nostream` — không có lỗi mới phát sinh (chỉ có warning Telegram Unauthorized đã biết từ trước, không liên quan module này)

---

## [2.5.3] — 2026-07-21

### Thay đổi (Changed) — đồng bộ giao diện trang `/contact` đúng theo file thiết kế mẫu `contact.html`
- **Breadcrumb**: thêm thanh điều hướng "Trang chủ > Liên hệ" (`bg-gray-100`) ngay dưới Header, đúng thiết kế mẫu — trang duy nhất trên site có breadcrumb (không tạo component chia sẻ vì mẫu chỉ hiển thị ở trang này)
- **Hero Section**: thêm dải pill "Nếu bạn đang tìm:" (3 thẻ bo tròn `bg-white/20`) và dòng kết "👉 Chúng tôi luôn sẵn sàng lắng nghe." còn thiếu ở bản cũ
- **Đoạn mở đầu (Opening Quote)**: thêm **section hoàn toàn mới** (`bg-gradient-to-br from-green-50 to-yellow-50`) với trích dẫn lớn `.quote-large` — trước đây không có
- **"Bạn Muốn Liên Hệ Về Điều Gì?"**: thêm **section hoàn toàn mới** — lưới 3 thẻ `.contact-card` (Hợp tác & Đối tác / Sản phẩm & Trải nghiệm / Dự án địa phương), mỗi thẻ có icon emoji, viền màu và danh sách check-list riêng, đúng mẫu
- **Form liên hệ**: tách ra thành **section riêng độc lập** (`id="contact-form"`, trước đây bị gộp lẫn vào section giới thiệu) — bố cục 2 cột: form trong thẻ trắng bo góc lớn (bên trái) + ảnh minh hoạ `.section-image` cao 500px và khối trích dẫn (bên phải); form đổi từ 5 trường (gồm "Chủ đề") xuống đúng 4 trường theo mẫu (Họ tên, Email, SĐT, Nội dung — bỏ trường "Chủ đề" để khớp thiết kế, backend vẫn hỗ trợ trường này nếu cần dùng lại); nút submit đổi thành "GỬI LỜI NHẮN" full-width có hiệu ứng `cta-pulse`
- **"Liên Hệ Trực Tiếp"**: thêm **section hoàn toàn mới** — lưới 3 thẻ bấm được (`<a>`) cho Hotline/Email/Website, mỗi thẻ đổi màu viền khi hover, đúng mẫu
- **"Đến Với HLA FreshFarm"**: thêm **section hoàn toàn mới** — thẻ địa chỉ + nút "Xem bản đồ" (bên trái) và Google Maps iframe embed (bên phải), đúng mẫu
- **"Chúng Tôi Là Ai?"**: thêm **section hoàn toàn mới** — giới thiệu ngắn + lưới 3 icon (🌱 Trân trọng đất / ❤️ Tôn trọng con người / 🌍 Tin vào giá trị dài hạn) + khối trích dẫn kết, đúng mẫu
- **"Lời Mời Đồng Hành"**: tách thành **section CTA riêng** (`gradient-green`, trước đây chỉ là đoạn text nằm trong cột trái) — thêm dải pill "Nếu bạn:" và **2 nút CTA còn thiếu**: "Gửi lời nhắn ngay" (neo tới `#contact-form`) và "Gọi tư vấn: 0972 726 829" (`tel:`)
- **Ảnh minh hoạ cho form**: do file thiết kế tham chiếu ảnh không có sẵn (`images/Vetiver.webp`), dùng lại ảnh có sẵn trong thư mục ảnh hiện tại (`Vetiver-nang-luong.jpg`) thay thế
- Giữ nguyên toàn bộ ID trường form JS cần (`#contactForm`, `#contactWebsiteField`, `#contactName`, `#contactPhone`, `#contactEmail`, `#contactMessage`) và markup toast (`#successMessage`/`#errorMessage`) — không cần sửa `public/static/app.js`

### Thêm mới (Added) — thông báo tự động khi có người liên hệ qua website
- Thêm 2 hàm mới vào `src/lib/notify.ts`: `sendContactNotificationEmail()` (gửi email qua Resend API) và `sendContactTelegramNotification()` (gửi tin nhắn tới Group Telegram) — tái sử dụng đúng hạ tầng/pattern đã có cho thông báo đơn hàng: đọc cấu hình (Resend API key, email nhận, Telegram Bot Token, Chat ID) từ D1 (`settings`, quản lý qua `/admin/cai-dat`), không throw lỗi (chỉ trả về `{ sent, error? }`) để không làm hỏng luồng lưu liên hệ của khách nếu gửi thất bại
- Cập nhật `src/routes/contact.ts`: sau khi lưu liên hệ vào D1 (`contact_messages`) thành công, tự động gọi 2 hàm thông báo trên (không chặn response — chỉ log cảnh báo nếu gửi lỗi), giúp Admin và Nhân viên biết ngay khi có người liên hệ qua website mà không cần kiểm tra định kỳ trang quản trị

### Đã kiểm tra (Verified)
- `npm run build` — thành công, `dist/_worker.js` ~266KB (gzip ~63.1KB)
- Curl `/contact` — HTTP 200, đủ tất cả marker theo thiết kế mẫu: breadcrumb, dải pill hero, đoạn mở đầu, 3 thẻ "liên hệ về điều gì", section form riêng (`#contact-form`), 3 thẻ liên hệ trực tiếp, section bản đồ + iframe embed, section "Chúng tôi là ai", 2 nút CTA cuối trang
- Curl ảnh minh hoạ mới dùng cho form (`Vetiver-nang-luong.jpg`) — HTTP 200
- Test `POST /api/contact` trực tiếp: lưu D1 thành công (`{"success":true}`), gọi thử `sendContactNotificationEmail()` — gửi qua Resend thành công (không có warning log); gọi thử `sendContactTelegramNotification()` — Telegram trả `Unauthorized` do Bot Token đã lưu trong `/admin/cai-dat` không còn hợp lệ (lỗi hạ tầng/cấu hình sẵn có, không liên quan tới code mới — response API vẫn trả `success:true` như thiết kế, không bị chặn)
- Xoá dữ liệu test khỏi `contact_messages` sau khi kiểm tra xong
- Curl các trang khác (`/`, `/about`, `/products`, `/video`) — vẫn đều HTTP 200, không bị ảnh hưởng

---

## [2.5.2] — 2026-07-21

### Thay đổi (Changed) — đồng bộ giao diện trang `/about` đúng theo file thiết kế mẫu `about.html`
- **Hero + Đoạn mở đầu**: gộp 2 khối riêng biệt (hero nền tối + section intro nền trắng) thành **1 khối duy nhất** nền sáng (`bg-gradient-to-br from-amber-50 to-green-50`), badge chữ không icon, `h1` lớn hơn (`text-4xl md:text-6xl`), toàn bộ đoạn giới thiệu ("Quê hương chúng tôi...") nằm ngay trong hero, đúng thiết kế mẫu
- **6 chặng hành trình (Journey Steps)**: chuyển từ layout 1 cột chỉ có chữ sang **layout 2 cột ảnh + chữ xen kẽ** (`grid md:grid-cols-2` với `order-1`/`order-2`), mỗi chặng có nền đúng theo mẫu (trắng/beige/trắng/gradient-xanh toàn màn hình/beige/trắng) thay cho kiểu xen kẽ `bg-gray-50`/`bg-white` đơn giản trước đây; thêm `<h3 class="italic">` tiêu đề phụ cho các chặng có (Trưởng thành, Tư duy, Quê hương, Hy vọng); chặng "Du Lịch & Học Hỏi Quốc Tế" thêm khối thẻ trắng bo góc với danh sách check xanh (`fa-check-circle`) đúng mẫu
- **Ảnh minh hoạ mới cho các chặng còn thiếu ảnh**: do file thiết kế tham chiếu tới 3 ảnh không có sẵn trong thư mục ảnh hiện tại (`hla.webp`, `hla1.webp`, `Co-Vetiver.webp`), đã thay bằng: ảnh Creative Commons mới tìm qua `image_search` cho 2 chặng "Khởi Nguồn" (`hoc-tap-dai-hoc.jpg`) và "Trưởng Thành" (`do-thi-lon-lam-viec.jpg`); dùng lại ảnh có sẵn `Re-vetiver.webp` cho chặng "Cây Vetiver"; các chặng "Tư Duy" và "Quê Hương" dùng lại đúng ảnh có sẵn (`hla2.webp`, `qb.webp`) như file mẫu
- **Video section**: đổi nền tối (`bg-gray-900`, chữ trắng) sang nền sáng (`bg-gray-50`, chữ `text-gray-800`/`text-gray-600`) đúng mẫu
- **Dòng thời gian (Timeline)**: đổi nền từ `bg-white` sang `beige-bg`; mục "Triết Lý Cốt Lõi" thêm khối thẻ trắng "3 KHÔNG" với icon đỏ (`fa-times-circle`) đúng mẫu, thay cho đoạn text đơn giản trước đây
- **Tầm nhìn tương lai (Vision)**: thêm lưới 3 thẻ icon (`fa-seedling`/`fa-users`/`fa-globe-asia`, nền trắng mờ `bg-opacity-10 backdrop-blur`) minh hoạ 3 định hướng, thay cho danh sách chữ đơn giản trước đây
- **Thông điệp kết (Final Message)**: tách thành **1 section riêng hoàn toàn mới** (trước đây bị gộp nhầm vào cuối section Tầm nhìn) — nền `bg-gradient-to-br from-green-50 to-amber-50`, khối thẻ trắng lớn bo góc với icon dấu ngoặc kép lớn (`fa-quote-left`/`fa-quote-right`) đúng mẫu
- **Khối CTA cuối trang**: đổi nền từ `gradient-green` sang `bg-white` (chữ tối), **thêm 2 nút CTA còn thiếu**: "Đặt Hàng Ngay" (trỏ tới `/products`, có hiệu ứng `cta-pulse`) và "Gọi Tư Vấn: 0972 726 829" (`tel:`), đổi icon hàng tiện ích từ `fa-truck`/`fa-undo`/`fa-award` sang đúng `fa-shipping-fast`/`fa-undo-alt`/`fa-certificate` màu xanh `#66a530` theo mẫu
- Sửa nhẹ CSS `.timeline-item`/`.timeline-dot` trong `public/static/styles.css` cho khớp giá trị chính xác của file mẫu (`border-left: 2px`, `.timeline-dot` dùng `rem` thay `px`)

### Đã kiểm tra (Verified)
- `npm run build` — thành công, `dist/_worker.js` ~250.6KB (gzip ~59.7KB)
- Curl `/about` — HTTP 200, đủ tất cả các marker theo thiết kế mẫu: hero gộp, 2 ảnh mới, ảnh tái sử dụng, icon check-xanh, icon X-đỏ + "3 KHÔNG", 3 icon Tầm nhìn, section Thông điệp kết (quote-left/quote-right), 2 nút CTA, đúng icon hàng tiện ích
- Curl các ảnh mới/ảnh dùng lại trên `/about` (`hoc-tap-dai-hoc.jpg`, `do-thi-lon-lam-viec.jpg`, `hla2.webp`, `Re-vetiver.webp`, `qb.webp`) — đều HTTP 200
- Curl các trang khác (`/`, `/products`, `/contact`, `/video`) — vẫn đều HTTP 200, không bị ảnh hưởng
- Kiểm tra `public/static/styles.css` sau build — giá trị `.timeline-item`/`.timeline-dot` đã cập nhật đúng theo mẫu

---

## [2.5.1] — 2026-07-21

### Thay đổi (Changed) — đồng bộ giao diện trang `/products` đúng theo file thiết kế mẫu `products.html`
- **Badge sản phẩm**: sửa lỗi hard-code `gradient-green` cho mọi sản phẩm → mỗi sản phẩm hiện đúng màu gradient badge riêng theo `theme` (`gradient-green`/`gradient-nu`/`gradient-herbal`/`gradient-incense`/`gradient-orange`/`gradient-khoai`) và có icon Font Awesome kèm badge, khớp thiết kế mẫu
- **Icon tiêu đề sản phẩm**: thêm icon Font Awesome (màu theo theme) trước tên mỗi sản phẩm trong thẻ `product-title`, dùng lại cột `icon` đã có sẵn trong D1 (trước đây chỉ dùng cho menu điều hướng)
- **Màu icon thẻ đặc điểm** (`feature-tag`): đổi từ hard-code màu xanh sang đúng theo theme từng sản phẩm (xanh/vàng/cam)
- **Hero section trang `/products`**: đổi từ hero chữ đơn giản (`gradient-bg`) sang hero có ảnh nền (`/static/images/qb.webp`) + lớp phủ gradient `.hero-overlay` + 2 nút CTA ("Khám Phá Sản Phẩm" neo tới `#sanpham`, nút gọi điện tư vấn), đúng theo thiết kế mẫu
- **Bộ lọc danh mục**: thêm icon Font Awesome cho từng nút lọc (Tất cả/Nhang Thơm/Nụ Hương Thảo Mộc/Đặc Sản Quê)
- **Hàng nút hành động mỗi thẻ sản phẩm**: thêm nút "Mua ngay" (`btn-buy-now`, mở nhanh modal đặt hàng cho riêng sản phẩm đó qua `openQuickOrderModal()` đã có sẵn) đặt cạnh nút "Chi tiết" (`btn-detail`), thay cho chỉ có 1 nút "Xem Chi Tiết" full-width trước đây
- **Khối CTA cuối trang**: thêm nút lớn "ĐẶT HÀNG NGAY" (trỏ tới `/contact`) cạnh nút gọi điện, đặt phía trên hàng 3 icon tiện ích, đúng theo thiết kế mẫu
- **Nút giỏ hàng**: chuyển từ nút nổi cố định góc dưới-phải (`fixed bottom-6 right-6`, chỉ có ở trang `/products`) sang nút trong Header (`#cartBtn`, cạnh nút điện thoại) — hiển thị **trên mọi trang** của site, đúng vị trí/hành vi theo thiết kế mẫu; badge số lượng (`#cartBadge`) đi theo nút, không đổi logic JS (`app.js` giữ nguyên, chỉ đổi vị trí markup)
- Thêm CSS còn thiếu so với thiết kế mẫu vào `public/static/styles.css`: `.product-actions`, `.product-actions .btn-detail`, `.product-actions .btn-buy-now` (nút cam gradient "Mua ngay")

### Đã kiểm tra (Verified)
- `npm run build` — thành công, `dist/_worker.js` ~243KB (gzip ~58.6KB)
- Curl toàn bộ trang chính (`/`, `/products`, `/products/nhang-vetiver`, `/about`, `/contact`, `/video`) — đều HTTP 200, đúng 1 `#cartBtn` + 1 `#cartBadge` mỗi trang (không trùng id)
- Kiểm tra HTML render `/products`: đủ 6 màu badge gradient khác nhau, đủ 6 icon tiêu đề sản phẩm đúng theme, hero có `hero-overlay`, đủ nút "ĐẶT HÀNG NGAY", đủ 6 hàng nút "Chi tiết"/"Mua ngay"
- Kiểm tra console trình duyệt (Playwright) trên `/products` — không có lỗi JavaScript runtime (chỉ có warning quen thuộc về Tailwind CDN)

---

## [2.5.0] — 2026-07-21

### Thêm mới (Added)
- **Module "Phương thức thanh toán" đầy đủ trong Admin Dashboard** (`/admin/phuong-thuc-thanh-toan`, chỉ Admin): thay thế hoàn toàn việc hard-code cố định 2 phương thức `COD`/`Chuyển khoản ngân hàng SHB` trong code bằng dữ liệu quản lý được trên UI, lưu ở D1 (bảng `payment_methods` mới)
  - **Thêm/Sửa/Xoá** phương thức thanh toán: tên, mô tả, icon (Font Awesome, tự thêm prefix `fa-`), thứ tự hiển thị (`sort_order`)
  - **Bật/tắt hiển thị (ẩn/hiện)** từng phương thức bằng nút gạt (toggle switch, cùng phong cách với Sản phẩm/Nhân viên) — phương thức bị ẩn giữ nguyên dữ liệu, chỉ không còn hiện trên form đặt hàng công khai
  - **Tuỳ chỉnh thông tin chuyển khoản** cho phương thức có bật `show_bank_info`: Ngân hàng, Số tài khoản, Chủ tài khoản — đổi trực tiếp trên UI, áp dụng ngay cho toàn bộ nơi hiển thị (form đặt hàng, trang cảm ơn, email, Telegram) **không cần deploy lại**
  - **Mã (`code`)** sinh tự động 1 lần từ tên lúc tạo (hàm `slugifyCode()`: bỏ dấu tiếng Việt, viết liền bằng `_`), hiển thị nhưng **không sửa được khi edit** (giống cơ chế username bất biến ở module Nhân viên) — vì `orders.payment_method` tham chiếu theo mã này
  - **Bảo vệ "phương thức cuối cùng"**: chặn ẩn hoặc xoá phương thức thanh toán cuối cùng đang hoạt động (kiểm tra qua `countActivePaymentMethods()`), tương tự cơ chế "không thể khoá/xoá Admin cuối cùng" đã có ở module Nhân viên — đảm bảo khách luôn có ít nhất 1 lựa chọn thanh toán khả dụng
  - Thêm mục **"Thanh toán"** vào sidebar admin (`AdminLayout.tsx`, chỉ Admin)
- **File mới `src/lib/db-payment-methods.ts`**: `listAllPaymentMethods()`, `listActivePaymentMethods()`, `getPaymentMethodById()`, `getPaymentMethodByCode()`, `countActivePaymentMethods()`, `createPaymentMethod()`, `updatePaymentMethod()`, `togglePaymentMethodActive()`, `deletePaymentMethod()`, `slugifyCode()`
- **Migration mới `migrations/0007_payment_methods.sql`**: tạo bảng `payment_methods` + seed 2 phương thức hiện có (`cod`, `bank_transfer` với thông tin ngân hàng SHB/99999999/Phạm Thanh Thiệu) — giữ nguyên mã (`code`) cũ để tương thích với `orders.payment_method` của các đơn hàng đã tồn tại

### Thay đổi (Changed) — dynamic hoá toàn bộ luồng thanh toán end-to-end
- **`src/components/PaymentMethodFields.tsx`** (component chọn phương thức, dùng chung cho giỏ hàng + đặt hàng nhanh): viết lại hoàn toàn để render **động** theo danh sách `PaymentMethod[]` truyền vào, thay cho 2 lựa chọn hard-code trước đây; hỗ trợ **nhiều khối thông tin chuyển khoản** (mỗi phương thức có `show_bank_info=1` có khối riêng, id dạng `bankInfoBox-<code>`), có màn hình dự phòng khi chưa cấu hình phương thức nào
- **`public/static/app.js`**: viết lại `selectPaymentMethod()` để chuyển đổi giữa nhiều khối `[id^="bankInfoBox-"]` bất kỳ số lượng, thay cho việc chỉ toggle 1 `#bankInfoBox` cố định
- **`src/components/OrderModals.tsx`, `src/components/ProductDetailParts.tsx` (`QuickOrderFormModal`), `src/pages/Products.tsx`, 6 trang chi tiết sản phẩm** (`NhangVetiver`, `NuVetiver`, `NuThaoMoc`, `NuTram`, `HongTreoGio`, `KhoaiDeo`): thread prop `paymentMethods: PaymentMethod[]` xuyên suốt từ route xuống tới `PaymentMethodFields`
- **`src/index.tsx`**: route `/products` và route dùng chung `renderProductPage()` (phục vụ 6 trang sản phẩm) nay gọi `listActivePaymentMethods(db)` và truyền xuống; route `/thanks` gọi `getPaymentMethodByCode(db, paymentMethod)` để lấy đúng thông tin ngân hàng của phương thức khách đã chọn
- **`src/routes/order.ts`**: bỏ điều kiện hard-code `payment_method === 'bank_transfer' ? 'bank_transfer' : 'cod'` — nay validate mã khách gửi lên theo danh sách phương thức **đang hoạt động** thật trong D1, tự fallback về phương thức đầu tiên (theo `sort_order`) nếu mã không hợp lệ/đã bị ẩn; trả lỗi 400 nếu không còn phương thức nào đang hoạt động
- **`src/lib/notify.ts`** (email thông báo cho shop, email xác nhận cho khách, tin nhắn Telegram): bỏ import 3 hằng số `BANK_NAME`/`BANK_ACCOUNT_NUMBER`/`BANK_ACCOUNT_HOLDER` từ `Layout.tsx`; 3 hàm `buildEmailHtml()`, `buildCustomerEmailHtml()`, `buildTelegramMessage()` nay nhận thêm tham số `PaymentMethod | null` (được 3 hàm `sendXxx()` — đã có sẵn `db` — tra bằng `getPaymentMethodByCode()` trước khi build nội dung), lấy tên và thông tin ngân hàng động; có nhãn/ghi chú dự phòng an toàn (`FALLBACK_PAYMENT_LABEL`) cho đơn hàng cũ tham chiếu phương thức đã bị xoá
- **`src/pages/Thanks.tsx`**: bỏ import 3 hằng số ngân hàng, nhận prop mới `bankInfo?: { bank_name, bank_account_number, bank_account_holder } | null` từ `index.tsx`; điều kiện hiện khối chuyển khoản đổi từ so sánh chuỗi `paymentMethod === 'bank_transfer'` sang kiểm tra `!!bankInfo` (dựa trên cờ `show_bank_info` của phương thức thật)
- **`src/pages/admin/Orders.tsx`, `src/pages/admin/CustomerDetail.tsx`**: nhãn phương thức thanh toán hiển thị (`pm-badge`) nay ưu tiên lấy từ `payment_methods.name` thật trong D1 (đọc **cả phương thức đã ẩn**, để đơn hàng cũ vẫn hiển thị đúng tên), fallback về nhãn tĩnh cũ (`cod`→COD, `bank_transfer`→Chuyển khoản) rồi cuối cùng về mã thô nếu phương thức đã bị xoá hẳn — `src/routes/admin.tsx` truyền thêm `paymentLabels` map khi render 2 trang này
- **`src/components/Layout.tsx`**: xoá 3 hằng số `BANK_NAME`, `BANK_ACCOUNT_NUMBER`, `BANK_ACCOUNT_HOLDER` (đã chuyển hoàn toàn sang D1 `payment_methods`, không còn nơi nào tham chiếu)

### Kiểm tra (Tested)
- Curl: trang quản trị Phương thức thanh toán — danh sách, thêm, sửa (round-trip đổi + phục hồi dữ liệu gốc SHB không để lại dư liệu test), ẩn/hiện, và **bảo vệ phương thức cuối cùng** (thử ẩn phương thức đang hoạt động duy nhất → bị chặn với thông báo lỗi rõ ràng, dữ liệu D1 không đổi)
- Curl: `/products` và `/products/nu-tram` render đúng danh sách phương thức + khối thông tin chuyển khoản động từ D1
- Curl: `POST /api/order` với mã hợp lệ (`bank_transfer`, `cod`) lưu đúng vào `orders.payment_method`; với mã không tồn tại (`nonexistent_method`) tự fallback đúng về phương thức đầu tiên đang hoạt động (`cod`)
- Curl: `/thanks?order_id=...&payment_method=bank_transfer` hiển thị đúng thông tin ngân hàng tra động từ D1 (Ngân hàng SHB / 99999999 / Phạm Thanh Thiệu)
- Curl (đăng nhập admin): `/admin/don-hang` và `/admin/khach-hang/:phone` hiển thị đúng nhãn phương thức thanh toán động ("Chuyển khoản ngân hàng", "Thanh toán khi nhận hàng (COD)") thay cho nhãn tĩnh cũ
- Build (`npm run build`) thành công sau toàn bộ thay đổi, dọn dữ liệu đơn hàng test trước khi kết thúc

---

## [2.4.2] — 2026-07-20

### Thêm mới (Added)
- **Module "Khách hàng" đầy đủ trong Admin Dashboard** (`/admin/khach-hang`, Admin + Nhân viên đều xem được): quản lý và khai thác dữ liệu khách hàng chi tiết, xây dựng hoàn toàn từ dữ liệu đơn hàng thật trong D1 (hệ thống chưa có bảng `customers` riêng — dùng **số điện thoại** làm định danh duy nhất, đây cũng là định danh dùng khi khách đặt hàng dạng guest)
  - **4 thẻ KPI**: Tổng khách hàng, Khách VIP, Khách hàng mới, Chi tiêu trung bình/khách
  - **Phân loại khách hàng (segment) tự động** theo quy tắc rõ ràng dựa trên số liệu thật, không gán tay từng khách: `VIP` (chi tiêu ≥ 1.000.000đ hoặc ≥ 5 đơn hoàn tất), `Thân thiết` (≥ 2 đơn hoàn tất), `Mới` (1 đơn, còn hoạt động), `Không hoạt động` (đơn gần nhất cách hiện tại > 60 ngày)
  - **Bộ lọc & tìm kiếm**: tìm theo tên/số điện thoại/email, lọc theo phân loại, sắp xếp theo mua gần đây nhất / chi tiêu cao nhất / nhiều đơn nhất / tên A-Z
  - **Trang hồ sơ khách hàng** (`/admin/khach-hang/:phone`): thông tin liên hệ (tên, SĐT, email, địa chỉ giao hàng gần nhất), 4 KPI tóm tắt (tổng đơn, tổng chi tiêu, giá trị trung bình/đơn, ngày mua đầu tiên/gần nhất), và **toàn bộ lịch sử đơn hàng** của khách (mã đơn, tổng tiền, phương thức thanh toán, trạng thái, ngày đặt)
  - **Xuất file CSV để khai thác dữ liệu**: xuất toàn bộ danh sách khách hàng đang lọc (`/admin/khach-hang/xuat-file`, giữ nguyên bộ lọc/sắp xếp hiện tại) hoặc xuất riêng 1 khách hàng từ trang hồ sơ (`/admin/khach-hang/:phone/xuat-file`) — file CSV có UTF-8 BOM để Excel hiển thị đúng dấu tiếng Việt, gồm đầy đủ: SĐT, tên, email, địa chỉ, phân loại, tổng số đơn, số đơn hoàn tất, số đơn hủy, tổng chi tiêu, tổng số lượng sản phẩm đã mua, giá trị trung bình/đơn, ngày mua đầu tiên, ngày mua gần nhất
  - Thêm mục **"Khách hàng"** vào sidebar admin (`AdminLayout.tsx`), hiển thị cho cả 2 vai trò Admin và Nhân viên
- **File mới `src/lib/db-customers.ts`**: `listCustomers()` (danh sách khách hàng suy ra từ `orders`, dùng CTE + window function `ROW_NUMBER()` để lấy thông tin liên hệ mới nhất theo từng SĐT), `getCustomerByPhone()`, `classifySegment()` (hàm phân loại segment thuần, dễ unit test), `computeCustomerStats()`, `customersToCsv()`
- **Hàm mới trong `src/lib/db-orders.ts`**: `listOrdersByPhone()` — lấy toàn bộ đơn hàng của 1 số điện thoại, dùng cho trang hồ sơ khách hàng
- **CSS mới trong `admin.css`**: `.admin-filter-bar`, `.admin-filter-search`, `.admin-filter-select`, `.segment-pill` (4 màu theo phân loại), `.customer-profile-card` — theo cùng phong cách "Fresh Organic Modern" đã áp dụng cho Dashboard ở v2.4.1

### Nguyên tắc thiết kế
- **Không hard-code phân loại từng khách hàng**: toàn bộ segment (VIP/Thân thiết/Mới/Không hoạt động) được tính tự động bằng công thức rõ ràng dựa trên số liệu đơn hàng thật, không gán cứng cho bất kỳ khách hàng cụ thể nào
- **Minh bạch về hạn chế dữ liệu**: vì chưa có bảng `customers` riêng, đã ghi rõ trong README rằng khách hàng dùng SĐT làm định danh — có thể gộp nhầm nếu 2 người dùng chung SĐT, hoặc tính là khách mới nếu 1 khách đổi SĐT

### Đã kiểm tra (Verified)
- Build TypeScript/Vite thành công, không lỗi
- `GET /admin/khach-hang` → hiển thị đúng danh sách khách hàng thật từ D1, đúng số liệu KPI, đúng phân loại segment theo dữ liệu thật (test với 3 khách hàng có sẵn trong D1 local, cả 3 đều được phân loại "Mới" đúng theo quy tắc vì mỗi khách chỉ có 1 đơn)
- Lọc theo `segment=moi`, tìm kiếm theo tên (`q=Tuấn`) → trả về đúng số lượng kết quả khớp
- `GET /admin/khach-hang/:phone` → hiển thị đúng hồ sơ khách hàng, đúng lịch sử đơn hàng (đã đối chiếu với dữ liệu thật trong D1), truy vấn số điện thoại không tồn tại → trả về 404 đúng như thiết kế
- `GET /admin/khach-hang/xuat-file` và `/admin/khach-hang/:phone/xuat-file` → trả về đúng `Content-Type: text/csv`, `Content-Disposition: attachment`, nội dung CSV đúng định dạng, đúng dữ liệu, giữ nguyên bộ lọc đang áp dụng khi xuất từ trang danh sách
- Kiểm tra qua PlaywrightConsoleCapture (route debug tạm thời, đã xoá sạch sau khi test) — trang danh sách và trang hồ sơ khách hàng đều load thành công, không có lỗi JavaScript thật (chỉ có warning Tailwind CDN và 404 favicon, không liên quan tính năng)
- Kiểm tra các route admin khác không bị ảnh hưởng (`/admin`, `/admin/don-hang`, `/admin/san-pham`, `/admin/nhan-vien`, `/admin/cai-dat`) — tất cả vẫn trả 200, không có regressions
- Xác nhận route `/admin/khach-hang*` được bảo vệ đúng bởi `requireAuth` (không đăng nhập → 302 redirect)
- Đã tạo và xoá sạch route debug tạm thời dùng để kiểm tra giao diện — xác nhận trả về 302 redirect như mọi route admin khác sau khi xoá

---

## [2.4.1] — 2026-07-20

### Thêm mới (Added)
- **Thiết kế lại toàn bộ trang "Tổng quan" (Dashboard) trong khu vực Admin** theo phong cách "Fresh Organic Modern", dựa trên bản gợi ý PRD và ảnh mockup do người dùng cung cấp — **chỉ áp dụng cho trang Tổng quan và khung sườn chung (sidebar/header)**, các trang admin khác (Đơn hàng, Sản phẩm, Nhân viên, Cài đặt) **giữ nguyên giao diện cũ** ở phiên bản này
  - **4 thẻ KPI** đầu trang: Doanh thu hôm nay (chỉ Admin xem được, Nhân viên thấy thông báo khoá), Đơn hàng hôm nay, Khách hàng mới hôm nay, Sản phẩm sắp hết hàng — mỗi thẻ có icon màu riêng và % thay đổi so với hôm qua (tính từ dữ liệu thật trong D1, không hard-code)
  - **Biểu đồ doanh thu 7 ngày qua** dùng Chart.js (CDN `chart.js@4.4.4`), dữ liệu lấy từ D1 theo ngày, tự lấp đầy các ngày không có đơn hàng bằng giá trị 0 để biểu đồ không bị đứt đoạn
  - **Panel "Đơn hàng mới nhất"**: 5 đơn hàng gần nhất kèm badge trạng thái màu sắc và thời gian tương đối ("x phút trước")
  - **Bảng "Sản phẩm bán chạy"**: top 5 sản phẩm theo số lượng bán, kèm ảnh thumbnail và tổng doanh thu từng sản phẩm
  - **Bảng "Sản phẩm sắp hết hàng"**: sản phẩm có `stock_quantity` gần hoặc dưới `stock_min`, kèm badge mức độ (hết hàng / sắp hết / cần theo dõi)
  - **Thiết kế lại `AdminLayout`** (sidebar + header dùng chung cho mọi trang admin): sidebar nền trắng với logo lá cây, thẻ trang trí quảng bá thương hiệu; header có thanh tìm kiếm (placeholder, chưa hoạt động), chuông thông báo có badge số đơn hàng mới, avatar người dùng kèm vai trò; sidebar chuyển thành menu ẩn/hiện trên di động bằng CSS thuần (checkbox + label, không cần JavaScript)
- **Theo dõi tồn kho sản phẩm**: thêm 2 cột `stock_quantity` (số lượng còn), `stock_min` (ngưỡng cảnh báo tối thiểu) vào bảng `products` — migration `migrations/0006_product_stock.sql`, kèm dữ liệu minh hoạ cho 6 sản phẩm hiện có
  - Thêm 2 trường **"Tồn kho hiện tại"** và **"Ngưỡng tồn kho tối thiểu"** vào form Thêm/Sửa sản phẩm (`/admin/san-pham`) để admin tự cập nhật số liệu thật
  - Hàm mới trong `src/lib/db-products.ts`: `countLowStockProducts()`, `listLowStockProducts()`
  - Hàm mới trong `src/lib/db-orders.ts`: `getRevenueSeries()` (doanh thu theo ngày, tự lấp ngày trống), `getBestSellersDetailed()`, `getYesterdayRevenue()`, `countYesterdayOrders()`, `countNewCustomersToday()`, `countNewCustomersYesterday()`
  - "Khách hàng mới" được định nghĩa tạm thời là số điện thoại đặt đơn hàng đầu tiên trong ngày hôm nay (chưa có bảng khách hàng riêng)

### Nguyên tắc thiết kế
- **Không hard-code số liệu**: toàn bộ số trên Dashboard đều truy vấn thật từ D1 tại thời điểm tải trang, đúng yêu cầu trong bản PRD gốc
- **Không bịa số liệu khi thiếu dữ liệu lịch sử**: thẻ KPI "Sản phẩm sắp hết hàng" không hiển thị % thay đổi so với hôm qua (khác với 3 thẻ còn lại) vì hệ thống chưa lưu lịch sử tồn kho theo ngày — thay vào đó hiển thị thông báo ngắn theo tình trạng hiện tại

### Đã kiểm tra (Verified)
- Build TypeScript/Vite thành công, không lỗi (`dist/_worker.js` ~209.6 kB gzip ~52 kB)
- Migration `0006` áp dụng thành công lên D1 local (9 lệnh SQL chạy không lỗi)
- Đăng nhập Admin → trang Tổng quan hiển thị đúng 4 thẻ KPI, số liệu khớp với dữ liệu thật trong D1 (đơn hàng, doanh thu, sản phẩm sắp hết hàng)
- Đăng nhập vai trò Nhân viên → thẻ "Doanh thu hôm nay" hiển thị đúng thông báo khoá "Chỉ Quản trị viên xem được", không lộ số liệu
- Biểu đồ doanh thu 7 ngày hiển thị đúng nhãn ngày và dữ liệu khớp với đơn hàng thật trong D1
- Kiểm tra các trang admin khác chưa chỉnh sửa (`/admin/don-hang`, `/admin/san-pham`, `/admin/cai-dat`, `/admin/nhan-vien`) vẫn hoạt động và hiển thị đúng sau khi thay toàn bộ `admin.css` — xác nhận các class CSS cũ (`.admin-panel`, `.admin-table`, `.status-select`, `.pm-badge`, v.v.) được giữ nguyên
- Form Sửa sản phẩm hiển thị đúng 2 trường tồn kho mới, giá trị mặc định hợp lý
- Đã tạo và xoá sạch route debug tạm thời dùng để kiểm tra giao diện (không còn tồn tại trong code, xác nhận trả về 302 redirect như mọi route admin khác)

---

## [2.4.0] — 2026-07-20

### Thêm mới (Added)
- **Thông báo đơn hàng mới qua Group Telegram** (Admin + Nhân viên cùng theo dõi): mỗi khi có đơn hàng mới, hệ thống tự động gửi tin nhắn chi tiết đơn hàng (khách hàng, SĐT, địa chỉ, sản phẩm, tổng tiền, phương thức thanh toán, thông tin chuyển khoản SHB nếu có) vào 1 Group Telegram đã cấu hình — giúp cả Admin và Nhân viên nhận biết ngay lập tức, tránh trường hợp Admin chưa kịp kiểm tra email
  - **UI "Cài đặt" mở rộng** (`/admin/cai-dat`, chỉ admin): thêm khối cấu hình **"Group Telegram"** riêng bên dưới khối Email, gồm 2 trường **Telegram Bot Token** và **Telegram Chat ID**, lưu vào D1 (bảng `settings`), không cần deploy lại khi cần đổi
  - Trang Cài đặt có sẵn **hướng dẫn từng bước** (dạng `<details>` thu gọn) để lấy Bot Token qua [@BotFather](https://t.me/BotFather) và lấy Chat ID của Group qua Telegram Bot API `getUpdates`
  - Nút **"Gửi Telegram test"** để xác nhận cấu hình hoạt động đúng trước khi dùng thật
  - `POST /api/order` sau khi lưu đơn hàng và gửi email thành công sẽ **tự động gọi Telegram Bot API `sendMessage`** gửi tin nhắn HTML-format tới Chat ID đã cấu hình — **lỗi gửi Telegram không làm hỏng luồng đặt hàng của khách** (chỉ log lại, response vẫn trả `success: true`), độc lập hoàn toàn với luồng gửi email (dù email lỗi, Telegram vẫn được gửi và ngược lại)
- **Bảng D1 mở rộng**: thêm 2 key mới `telegram_bot_token`, `telegram_chat_id` vào bảng `settings` — migration `migrations/0005_telegram_settings.sql`
- **Hàm mới trong `src/lib/notify.ts`**: `sendOrderTelegramNotification()` (gửi thông báo đơn hàng vào group), `sendTelegramTestMessage()` (gửi tin nhắn test riêng, dùng cho nút "Gửi Telegram test")
- **Mở rộng `src/lib/db-settings.ts`**: `SettingsMap` và `getSettings()` hỗ trợ thêm 2 field Telegram

### Đã kiểm tra (Verified)
- Build TypeScript/Vite thành công, không lỗi
- Migration `0005` áp dụng thành công lên D1 local, xác nhận 4 key trong bảng `settings`
- Lưu cấu hình Telegram (Bot Token + Chat ID) qua form → xác nhận lưu đúng vào D1
- Bấm "Gửi Telegram test" với token giả → nhận lỗi `Unauthorized` từ Telegram API, hiển thị đúng thông báo lỗi trên UI, không crash
- Đặt đơn hàng test với cấu hình Telegram sai (token giả) → đơn hàng vẫn lưu thành công (`success: true`), lỗi gửi Telegram chỉ log warning ở server, không chặn response
- Xác nhận route `/admin/cai-dat/telegram` và `/admin/cai-dat/telegram/gui-test` đều được bảo vệ bởi `requireAdmin` (staff không truy cập được)
- Đã xoá dữ liệu đơn hàng test và reset cấu hình Telegram giả khỏi D1 sau khi kiểm tra

---

## [2.3.0] — 2026-07-19

### Thêm mới (Added)
- **Email xác nhận đơn hàng tự động gửi cho khách hàng**: nếu khách có điền email lúc đặt hàng, hệ thống tự động gửi thêm 1 email xác nhận riêng cho khách (mã đơn hàng, danh sách sản phẩm, tổng tiền, thông tin người nhận) — kèm **thông tin chuyển khoản ngân hàng SHB** nếu khách chọn thanh toán chuyển khoản (giống nội dung trên trang "Đặt hàng thành công"). Nếu khách không điền email, bước này được bỏ qua, không ảnh hưởng luồng đặt hàng
  - Hàm mới `sendCustomerOrderConfirmationEmail()` trong `src/lib/notify.ts`, gọi song song với `sendOrderNotificationEmail()` (gửi cho chủ shop) trong `src/routes/order.ts` — cả hai đều **không chặn response** nếu gửi lỗi (chỉ log lại)

### Thay đổi (Changed)
- **Đổi địa chỉ gửi email** từ `onboarding@resend.dev` (domain test của Resend) sang **`donhang@hlafreshfarm.com`**, sau khi domain `hlafreshfarm.com` đã được xác minh trên Resend — email trông chuyên nghiệp hơn và có thể gửi tới bất kỳ địa chỉ nhận nào (trước đây domain test của Resend chỉ gửi được về đúng email của tài khoản Resend)
  - Thêm hằng số `FROM_ADDRESS` trong `src/lib/notify.ts`, dùng chung cho cả email thông báo chủ shop và email xác nhận khách hàng

### Đã kiểm tra (Verified)
- Build TypeScript/Vite thành công, không lỗi
- Đặt đơn hàng test có điền email (chuyển khoản) → xác nhận qua log server không có cảnh báo lỗi gửi email (cả 2 email — chủ shop + khách hàng — đều gửi thành công qua Resend)
- Đặt đơn hàng test **không** điền email (COD) → xác nhận chỉ gửi email cho chủ shop, email khách hàng được bỏ qua đúng như thiết kế, không có lỗi
- Gọi trực tiếp Resend API với `from: donhang@hlafreshfarm.com` gửi tới `hlafreshfarm@gmail.com` → nhận được `id` thành công, xác nhận domain đã hoạt động đúng
- Đã xoá dữ liệu đơn hàng test khỏi D1 sau khi kiểm tra

---

## [2.2.0] — 2026-07-19

### Thêm mới (Added)
- **Kết nối Gmail `hlafreshfarm@gmail.com` để nhận thông báo tự động khi có đơn hàng mới**, qua dịch vụ email API [Resend](https://resend.com) (Cloudflare Workers không hỗ trợ SMTP/kết nối trực tiếp tới Gmail nên dùng REST API trung gian):
  - **UI "Cài đặt" mới** (`/admin/cai-dat`, chỉ admin) — nhập/đổi **Resend API Key** và **email nhận thông báo** trực tiếp trên trang quản trị, lưu vào D1 (bảng `settings`), không cần deploy lại hay cấu hình Cloudflare secret khi cần đổi key
  - Nút **"Gửi email test"** để xác nhận cấu hình hoạt động đúng trước khi dùng thật
  - API Key được che một phần khi hiển thị lại (chỉ hiện vài ký tự đầu/cuối)
  - `POST /api/order` sau khi lưu đơn hàng thành công vào D1 sẽ **tự động gọi Resend API gửi email** chi tiết đơn hàng (khách hàng, SĐT, địa chỉ, sản phẩm, tổng tiền, phương thức thanh toán) đến email đã cấu hình — **lỗi gửi email không làm hỏng luồng đặt hàng của khách** (chỉ log lại, response vẫn trả `success: true`)
- **Bảng D1 mới**: `settings` (key-value) — migration `migrations/0004_settings.sql`, seed giá trị mặc định `notification_email = 'hlafreshfarm@gmail.com'`
- **File mới**: `src/lib/db-settings.ts` (data access: `getSettings`, `getSetting`, `setSetting` — upsert), `src/lib/notify.ts` (`sendOrderNotificationEmail` — build HTML email + gọi Resend API), `src/pages/admin/Settings.tsx` (UI cài đặt)
- Nav item mới **"Cài đặt"** trên sidebar `AdminLayout.tsx`, chỉ hiện với role `admin`

### Đã kiểm tra (Verified)
- `npm run build` — thành công, `dist/_worker.js` 184.86 kB (gzip 46.57 kB)
- Migration `0004_settings.sql` áp dụng thành công lên D1 local
- Lưu cài đặt qua `/admin/cai-dat` với Resend API Key thật → xác nhận đúng dữ liệu trong D1 (bảng `settings`)
- Nút "Gửi email test" → gọi Resend API thành công, nhận phản hồi `{"id": "..."}` từ Resend
- Đặt 1 đơn hàng thật qua `POST /api/order` (`payment_method=bank_transfer`) → đơn lưu đúng vào D1, log server không có warning gửi email thất bại (xác nhận email tự động đã được gửi)
- Vai trò `staff` bị chặn **403** khi truy cập `/admin/cai-dat` (middleware `requireAdmin`)
- Đã dọn toàn bộ dữ liệu test (đơn hàng test, tài khoản staff test) sau khi kiểm tra, chỉ giữ lại cấu hình Resend API Key + email nhận thông báo hợp lệ trong D1

---

## [2.1.0] — 2026-07-18

### Thêm mới (Added)
- **UI "Quản lý nhân viên" trong trang admin** (`/admin/nhan-vien`, chỉ admin) — thay thế hoàn toàn cách tạo tài khoản staff thủ công qua `wrangler d1 execute`:
  - Danh sách tài khoản admin/nhân viên (tên đăng nhập, họ tên, vai trò, trạng thái, ngày tạo)
  - Thêm tài khoản mới (`/admin/nhan-vien/them`) — chọn vai trò `admin`/`staff`, đặt mật khẩu ban đầu
  - Sửa tài khoản (`/admin/nhan-vien/:id/sua`) — đổi họ tên, vai trò, đổi mật khẩu (để trống = giữ mật khẩu cũ), bật/tắt hoạt động
  - Khoá/mở tài khoản (`/admin/nhan-vien/:id/khoa-mo`) — tài khoản bị khoá (`is_active=0`) không đăng nhập được, dữ liệu vẫn giữ nguyên
  - Xoá tài khoản (`/admin/nhan-vien/:id/xoa`) — tự dọn các session liên quan trước khi xoá (tránh lỗi `FOREIGN KEY constraint failed` với bảng `sessions`)
  - **Bảo vệ tự bảo toàn (self-protection)**: không thể tự khoá/xoá/hạ quyền/tắt hoạt động tài khoản của chính mình đang đăng nhập (chặn ở cả UI — input/nút bị `disabled` kèm tooltip — và server — route trả 400)
  - **Bảo vệ Quản trị viên cuối cùng (last-admin protection)**: `countActiveAdmins()` chặn hạ quyền, khoá, hoặc xoá tài khoản `admin` nếu đó là admin đang hoạt động cuối cùng trong hệ thống
  - Nav item mới **"Nhân viên"** trên sidebar `AdminLayout.tsx`, chỉ hiện với role `admin`
- **Data access layer mới**: `src/lib/db-staff.ts` — `listStaffUsers`, `getStaffUserById`, `getStaffUserByUsername`, `countActiveAdmins`, `createStaffUser`, `updateStaffUser`, `toggleStaffActive`, `deleteStaffUser`
- **Component mới**: `src/pages/admin/Staff.tsx` (danh sách), `src/pages/admin/StaffForm.tsx` (form thêm/sửa)
- Xử lý gotcha HTML: dùng `<input type="hidden">` song song khi `<select>`/checkbox bị `disabled` (trường hợp tự sửa tài khoản của mình) để đảm bảo giá trị vẫn được submit đúng trong form POST

### Không có thay đổi schema
- Không cần migration mới — tính năng dùng lại nguyên bảng `admin_users`/`sessions` đã có từ `0002_ecommerce_upgrade.sql`

### Đã kiểm tra (Verified)
- `npm run build` — thành công, `dist/_worker.js` 175.67 kB (gzip 44.11 kB)
- Tạo tài khoản staff mới qua UI → xác nhận đúng dữ liệu trong D1, đăng nhập được bằng tài khoản mới
- Vai trò `staff` bị chặn **403** khi truy cập `/admin/nhan-vien` (middleware `requireAdmin`)
- Trùng tên đăng nhập → trả lỗi "Tên đăng nhập đã tồn tại", không tạo dòng mới trong D1
- Sửa tài khoản (đổi họ tên, giữ mật khẩu cũ) → D1 xác nhận cập nhật đúng field, `password_hash` không đổi
- Khoá tài khoản → `is_active=0`; tài khoản bị khoá đăng nhập → **401 Unauthorized**
- Tự khoá tài khoản của chính mình → **400** "Không thể tự khoá tài khoản của mình"
- Tự xoá tài khoản của chính mình → **400** "Không thể tự xoá tài khoản của mình"
- Tạo tài khoản admin thứ 2 để kiểm tra kịch bản bảo vệ Quản trị viên cuối cùng — tạo thành công qua UI
- Xoá tài khoản test (staff + admin thứ 2) — **không có lỗi FOREIGN KEY**, xác nhận thứ tự xoá `sessions` trước `admin_users` hoạt động đúng
- Sau khi dọn dữ liệu test: D1 chỉ còn đúng 1 tài khoản `admin` (id=1) và các session hợp lệ của tài khoản này

---

## [2.0.0] — 2026-07-17

### Thêm mới (Added)
- **Nâng cấp thành website bán hàng đầy đủ** theo PRD "HLA FreshFarm - Website Bán Hàng", giữ nguyên 100% nội dung/thiết kế các trang gốc, chỉ bổ sung tính năng bán hàng
- **Lựa chọn phương thức thanh toán khi đặt hàng**: `COD` hoặc `Chuyển khoản ngân hàng` (SHB, số TK 99999999, chủ TK Phạm Thanh Thiệu)
  - Component chia sẻ mới `PaymentMethodFields.tsx`, dùng ở cả modal giỏ hàng và modal đặt hàng nhanh
  - Trang cảm ơn (`/thanks`) hiển thị thông tin chuyển khoản có điều kiện (mã đơn = nội dung CK) hoặc thông báo COD
- **Dữ liệu sản phẩm chuyển hoàn toàn sang Cloudflare D1** — xoá bỏ `src/data/products.ts` tĩnh, tất cả trang (Home/About/Products/Video/Privacy/Contact/Thanks + 6 trang chi tiết sản phẩm) nay nhận dữ liệu qua props (`navProducts`, `product`) được fetch từ D1 tại route handler
- **3 danh mục sản phẩm mới trong D1**: Nhang Thơm, Nụ Hương Thảo Mộc, Đặc Sản Quê (migration `0002_ecommerce_upgrade.sql`, seed `0003_seed_categories_products_admin.sql`)
- **Trang quản trị (`/admin`)** hoàn toàn mới:
  - Đăng nhập/đăng xuất (`/dang-nhap`, `/dang-xuat`) — xác thực PBKDF2-SHA256 (100k vòng lặp, Web Crypto API), session lưu D1 (bảng `sessions`), cookie `HttpOnly + Secure + SameSite=Lax`
  - Middleware `attachUser`, `requireAuth`, `requireAdmin` (`src/middleware/auth.ts`)
  - **2 vai trò**: `admin` (toàn quyền, CRUD sản phẩm + doanh thu) và `staff` (chỉ xem/cập nhật đơn hàng, không thấy doanh thu, bị chặn 403 ở trang sản phẩm)
  - Dashboard (`/admin`): đơn mới, đơn hôm nay, doanh thu hôm nay (chỉ admin), top sản phẩm bán chạy
  - Quản lý đơn hàng (`/admin/don-hang`): danh sách, chi tiết sản phẩm từng đơn, cập nhật trạng thái theo luồng `mới → đang xử lý → đang giao → đã giao / đã hủy`
  - Quản lý sản phẩm (`/admin/san-pham`, chỉ admin): thêm/sửa/xoá/bật-tắt hiển thị
  - Layout riêng `AdminLayout.tsx` + stylesheet riêng `public/static/admin.css`
- **Data access layer mới**: `src/lib/db-orders.ts` (order status workflow, dashboard aggregates), mở rộng `src/lib/db-products.ts` (CRUD đầy đủ: create/update/toggleActive/delete)
- **`src/lib/auth.ts`**: hashPassword/verifyPassword (PBKDF2), createSession/destroySession/getUserBySession, cookie helpers
- Cột `payment_method` thêm vào bảng `orders`; trạng thái đơn hàng đổi từ tiếng Anh (`new`) sang tiếng Việt có dấu gạch dưới (`moi`, `dang_xu_ly`, `dang_giao`, `da_giao`, `huy`)

### Thay đổi (Changed)
- `order.ts`: nhận và validate `payment_method`, đổi trạng thái khởi tạo đơn hàng từ `'new'` sang `'moi'`
- Tất cả trang sản phẩm chi tiết: đổi field `priceOriginal`/`priceSale` → `price_original`/`price_sale` theo schema D1
- `ProductDetailParts.tsx`: đổi nguồn `formatPrice` từ `data/products.ts` sang `lib/db-products.ts`

### Xoá bỏ (Removed)
- `src/data/products.ts` — không còn nguồn dữ liệu tĩnh, toàn bộ dữ liệu sản phẩm nay từ D1

### Đã kiểm tra (Verified)
- `npm run build` — thành công, `dist/_worker.js` 165.50 kB (gzip 42.41 kB)
- Migration `0002` + `0003` áp dụng thành công lên D1 local (3 danh mục, 6 sản phẩm, 1 tài khoản admin)
- Toàn bộ trang công khai (13 route) trả về HTTP 200; `/admin` không đăng nhập → 302 redirect `/dang-nhap`
- Đăng nhập admin (`admin` / mật khẩu seed) → set cookie session, vào được `/admin`, `/admin/don-hang`, `/admin/san-pham`
- Tạo tài khoản staff test → đăng nhập → dashboard **không** hiện doanh thu, `/admin/san-pham` → **403**, `/admin/don-hang` → 200 (đã xoá tài khoản test sau khi kiểm tra)
- `POST /api/order` với `payment_method=cod` và `payment_method=bank_transfer` — cả 2 lưu đúng vào D1, trạng thái khởi tạo `moi`
- Cập nhật trạng thái đơn hàng qua `/admin/don-hang/:id/trang-thai` — ghi đúng vào D1
- CRUD sản phẩm qua `/admin/san-pham/*` (tạo/bật-tắt hiển thị/xoá) — đã test và dọn dữ liệu test
- `/thanks?payment_method=bank_transfer` hiển thị đúng thông tin ngân hàng SHB/99999999/Phạm Thanh Thiệu; `payment_method=cod` hiển thị thông báo COD
- Kiểm tra console trình duyệt (Playwright) trên `/`, `/products`, `/products/nhang-vetiver`, `/dang-nhap` — không có lỗi JavaScript runtime (chỉ có warning CDN Tailwind, không liên quan)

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
