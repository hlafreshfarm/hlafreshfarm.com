-- Seed dữ liệu: 3 danh mục, 6 sản phẩm (map theo yêu cầu khách hàng), tài khoản admin đầu tiên

-- Danh mục
INSERT OR IGNORE INTO categories (slug, name, sort_order) VALUES
  ('nhang-thom', 'Nhang Thơm', 1),
  ('nu-huong-thao-moc', 'Nụ Hương Thảo Mộc', 2),
  ('dac-san-que', 'Đặc Sản Quê', 3);

-- Sản phẩm (features lưu dạng JSON string)
INSERT OR IGNORE INTO products
  (slug, sku, category_id, name, short_desc, image, badge, features, price_original, price_sale, unit, theme, icon, is_active, sort_order)
VALUES
  (
    'nhang-vetiver', 'HLA-INC-VETIVER-STD',
    (SELECT id FROM categories WHERE slug = 'nhang-thom'),
    'Nhang Vetiver',
    'Nhang Vetiver 100% tự nhiên từ rễ Vetiver Quảng Bình. Ít khói, thơm dịu, không cay mắt. Phù hợp cho thờ cúng, thiền, yoga, và thanh tẩy không gian.',
    '/static/images/Nhang-vetiver-vo-ninh-quang-binh.webp',
    'Sản phẩm yêu thích',
    '["100% Vetiver","Ít khói","Hương tự nhiên"]',
    120000, 80000, '500g / hộp', 'theme-nhangvetiver', 'fa-fire', 1, 1
  ),
  (
    'nu-vetiver', 'HLA-CON-VETIVER-STD',
    (SELECT id FROM categories WHERE slug = 'nu-huong-thao-moc'),
    'Nụ Vetiver',
    'Nụ Vetiver 95% bột rễ Vetiver Quảng Bình nguyên chất. Hương đất sâu lắng, bình an, ổn định. Phù hợp thiền định, yoga, thư giãn, thanh lọc không gian.',
    '/static/images/Nu-vetiver.webp',
    'Đất & Gốc Rễ',
    '["95% Vetiver","20-30 phút/nụ","Hương sâu lắng"]',
    200000, 150000, '20 nụ / hộp', 'theme-nuvetiver', 'fa-seedling', 1, 2
  ),
  (
    'nu-thao-moc', 'HLA-CON-HERBAL-STD',
    (SELECT id FROM categories WHERE slug = 'nu-huong-thao-moc'),
    'Nụ Thảo Mộc',
    'Nụ thảo mộc 95% bột thảo mộc tự nhiên từ ngải cứu, vỏ bưởi, tía tô, sả, Vetiver. Hương thanh sạch, khử mùi, xua côn trùng. Phù hợp thiền, yoga, spa, thanh tẩy không gian.',
    '/static/images/Nu-thao-moc.webp',
    'Thảo mộc tự nhiên',
    '["95% Thảo mộc","Khử mùi","Xua côn trùng"]',
    200000, 150000, '20 nụ / hộp', 'theme-thaomoc', 'fa-leaf', 1, 3
  ),
  (
    'nu-tram', 'HLA-CON-AGARWOOD-STD',
    (SELECT id FROM categories WHERE slug = 'nu-huong-thao-moc'),
    'Nụ Trầm',
    'Nụ trầm 93% bột trầm nguyên chất. Hương ấm dịu, thanh lọc không gian, nuôi dưỡng sự tĩnh tại. Phù hợp thiền, yoga, trà đạo và không gian sống cao cấp.',
    '/static/images/nu-tram-huong-thien.webp',
    'Thiền & Phong Thủy',
    '["93% Trầm","Hương ấm dịu","Thiền định"]',
    280000, 200000, '20 nụ / hộp', 'theme-nutram', 'fa-spa', 1, 4
  ),
  (
    'hong-treo-gio', 'HLA-DRY-PERSIMMON-STD',
    (SELECT id FROM categories WHERE slug = 'dac-san-que'),
    'Hồng Treo Gió',
    'Hồng treo gió 100% từ hồng Đà Lạt chín cây. Treo khô tự nhiên 3 tuần, ngọt dịu, dẻo mềm, không đường, không chất bảo quản. Quà biếu Tết sang trọng, tinh tế.',
    '/static/images/hong-treo-gio1.webp',
    'Quà Tết Cao Cấp',
    '["100% Đà Lạt","Không đường","Quà Tết"]',
    280000, 200000, '500g / túi', 'theme-hongtreogio', 'fa-apple-whole', 1, 5
  ),
  (
    'khoai-deo-quang-binh', 'HLA-DRY-SWEETPOTATO-STD',
    (SELECT id FROM categories WHERE slug = 'dac-san-que'),
    'Khoai Deo Quảng Bình',
    'Khoai Deo 100% khoai lang tự nhiên, làm thủ công, không đường, không chất bảo quản. Ngọt dịu, dẻo mềm, thơm mùi nắng gió quê hương. Đặc sản của đất cát biển.',
    '/static/images/khoai-deo-quang-binh-gb.webp',
    'Đặc Sản Quê',
    '["100% Tự nhiên","Thủ công","Không đường"]',
    120000, 80000, '500g / túi', 'theme-khoaideoqb', 'fa-cookie-bite', 1, 6
  );

-- Tài khoản Admin đầu tiên
-- Username: admin
-- Password: MLNaxFFtc7km   (BẮT BUỘC đổi ngay sau khi đăng nhập lần đầu, xem README/DEPLOY.md)
-- Hash được tạo bằng PBKDF2-SHA256, 100000 vòng, salt 16 bytes (định dạng "saltHex:hashHex")
INSERT OR IGNORE INTO admin_users (username, password_hash, full_name, role, is_active) VALUES
  ('admin', 'ec1c02c3824b926597b229f59ffeca20:d53127aefbc6dc6ac6f2eb36499fda00c833b4c881f82f151eface822c4b869a', 'Quản trị viên', 'admin', 1);
