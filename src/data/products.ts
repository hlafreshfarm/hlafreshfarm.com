// Dữ liệu sản phẩm HLA FreshFarm - dùng chung cho toàn bộ site

export interface Product {
  slug: string
  sku: string
  name: string
  shortDesc: string
  image: string
  badge: string
  features: string[]
  priceOriginal: number
  priceSale: number
  unit: string
  theme: string // css theme class
  icon: string
}

export const products: Product[] = [
  {
    slug: 'nhang-vetiver',
    sku: 'HLA-INC-VETIVER-STD',
    name: 'Nhang Vetiver',
    shortDesc:
      'Nhang Vetiver 100% tự nhiên từ rễ Vetiver Quảng Bình. Ít khói, thơm dịu, không cay mắt. Phù hợp cho thờ cúng, thiền, yoga, và thanh tẩy không gian.',
    image: '/static/images/Nhang-vetiver-vo-ninh-quang-binh.webp',
    badge: 'Sản phẩm yêu thích',
    features: ['100% Vetiver', 'Ít khói', 'Hương tự nhiên'],
    priceOriginal: 120000,
    priceSale: 80000,
    unit: '500g / hộp',
    theme: 'theme-nhangvetiver',
    icon: 'fa-fire'
  },
  {
    slug: 'nu-vetiver',
    sku: 'HLA-CON-VETIVER-STD',
    name: 'Nụ Vetiver',
    shortDesc:
      'Nụ Vetiver 95% bột rễ Vetiver Quảng Bình nguyên chất. Hương đất sâu lắng, bình an, ổn định. Phù hợp thiền định, yoga, thư giãn, thanh lọc không gian.',
    image: '/static/images/Nu-vetiver.webp',
    badge: 'Đất & Gốc Rễ',
    features: ['95% Vetiver', '20-30 phút/nụ', 'Hương sâu lắng'],
    priceOriginal: 200000,
    priceSale: 150000,
    unit: '20 nụ / hộp',
    theme: 'theme-nuvetiver',
    icon: 'fa-seedling'
  },
  {
    slug: 'nu-thao-moc',
    sku: 'HLA-CON-HERBAL-STD',
    name: 'Nụ Thảo Mộc',
    shortDesc:
      'Nụ thảo mộc 95% bột thảo mộc tự nhiên từ ngải cứu, vỏ bưởi, tía tô, sả, Vetiver. Hương thanh sạch, khử mùi, xua côn trùng. Phù hợp thiền, yoga, spa, thanh tẩy không gian.',
    image: '/static/images/Nu-thao-moc.webp',
    badge: 'Thảo mộc tự nhiên',
    features: ['95% Thảo mộc', 'Khử mùi', 'Xua côn trùng'],
    priceOriginal: 200000,
    priceSale: 150000,
    unit: '20 nụ / hộp',
    theme: 'theme-thaomoc',
    icon: 'fa-leaf'
  },
  {
    slug: 'nu-tram',
    sku: 'HLA-CON-AGARWOOD-STD',
    name: 'Nụ Trầm',
    shortDesc:
      'Nụ trầm 93% bột trầm nguyên chất. Hương ấm dịu, thanh lọc không gian, nuôi dưỡng sự tĩnh tại. Phù hợp thiền, yoga, trà đạo và không gian sống cao cấp.',
    image: '/static/images/nu-tram-huong-thien.webp',
    badge: 'Thiền & Phong Thủy',
    features: ['93% Trầm', 'Hương ấm dịu', 'Thiền định'],
    priceOriginal: 280000,
    priceSale: 200000,
    unit: '20 nụ / hộp',
    theme: 'theme-nutram',
    icon: 'fa-spa'
  },
  {
    slug: 'hong-treo-gio',
    sku: 'HLA-DRY-PERSIMMON-STD',
    name: 'Hồng Treo Gió',
    shortDesc:
      'Hồng treo gió 100% từ hồng Đà Lạt chín cây. Treo khô tự nhiên 3 tuần, ngọt dịu, dẻo mềm, không đường, không chất bảo quản. Quà biếu Tết sang trọng, tinh tế.',
    image: '/static/images/hong-treo-gio1.webp',
    badge: 'Quà Tết Cao Cấp',
    features: ['100% Đà Lạt', 'Không đường', 'Quà Tết'],
    priceOriginal: 280000,
    priceSale: 200000,
    unit: '500g / túi',
    theme: 'theme-hongtreogio',
    icon: 'fa-apple-whole'
  },
  {
    slug: 'khoai-deo-quang-binh',
    sku: 'HLA-DRY-SWEETPOTATO-STD',
    name: 'Khoai Deo Quảng Bình',
    shortDesc:
      'Khoai Deo 100% khoai lang tự nhiên, làm thủ công, không đường, không chất bảo quản. Ngọt dịu, dẻo mềm, thơm mùi nắng gió quê hương. Đặc sản của đất cát biển.',
    image: '/static/images/khoai-deo-quang-binh-gb.webp',
    badge: 'Đặc Sản Quê',
    features: ['100% Tự nhiên', 'Thủ công', 'Không đường'],
    priceOriginal: 120000,
    priceSale: 80000,
    unit: '500g / túi',
    theme: 'theme-khoaideoqb',
    icon: 'fa-cookie-bite'
  }
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function formatPrice(value: number): string {
  return value.toLocaleString('vi-VN') + 'đ'
}
