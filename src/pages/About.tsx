import type { FC } from 'hono/jsx'
import { Layout } from '../components/Layout'
import type { NavProduct } from '../components/Layout'

const TIMELINE = [
  {
    title: 'Quyết Tâm Khởi Nghiệp Tại Quê Nhà',
    subtitle: 'Bắt đầu lại từ con số 0',
    body: 'Khởi nghiệp ở quê không dễ. Khởi nghiệp nông nghiệp lại càng khó. Nhưng chúng tôi có đôi tay – sự kiên trì – và niềm tin vào đất.'
  },
  {
    title: 'Hình Thành HLA FreshFarm',
    subtitle: 'Từ ý tưởng đến thương hiệu',
    body: 'HLA FreshFarm ra đời với định hướng: Phát triển nông nghiệp bền vững, tạo sản phẩm tự nhiên, an lành, gắn thương hiệu với trách nhiệm môi trường.'
  },
  {
    title: 'Triết Lý Cốt Lõi',
    subtitle: 'Thổi hồn vào từng sản phẩm',
    special: true
  },
  {
    title: 'Vươn Ra Thị Trường',
    subtitle: 'Lan tỏa giá trị Việt',
    body: 'Từ vùng đất cát nghèo, HLA FreshFarm từng bước đưa sản phẩm ra thị trường. Con đường: Chậm nhưng chắc – Nhỏ nhưng sâu – Bền nhưng thật.'
  }
]

export const About: FC<{ navProducts?: NavProduct[] }> = ({ navProducts = [] }) => {
  return (
    <Layout
      title="Về Chúng Tôi - Hành Trình Thương Hiệu | HLA FreshFarm"
      description="Hành trình HLA FreshFarm từ đất cát quê hương Quảng Bình đến những giá trị bền vững. Câu chuyện về Vetiver và trách nhiệm với thiên nhiên."
      activePath="/about"
      navProducts={navProducts}
    >
      {/* Hero Opening Section (merged with intro) */}
      <section class="relative bg-gradient-to-br from-amber-50 to-green-50 py-20">
        <div class="container mx-auto px-4">
          <div class="max-w-4xl mx-auto text-center">
            <span class="badge-green mb-6">HÀNH TRÌNH THƯƠNG HIỆU</span>
            <h1 class="text-4xl md:text-6xl font-bold heading-font mb-6 text-gray-800">HLA FreshFarm</h1>
            <p class="text-xl md:text-2xl text-gray-700 leading-relaxed mb-8">
              Từ đất cát quê hương đến những giá trị bền vững cho con người
            </p>
            <div class="max-w-3xl mx-auto text-left space-y-4 text-gray-600 text-lg leading-relaxed">
              <p>Quê hương chúng tôi là một vùng đất nhiều nắng gió.</p>
              <p>
                Nơi <strong>cát trắng trải dài</strong>,<br />
                mùa nắng khắc nghiệt, mùa mưa khắc khoải.
              </p>
              <p>
                Ở đó, không phải ai sinh ra cũng có sẵn cơ hội.<br />
                Nhưng ai cũng có <strong>một gốc rễ để quay về</strong>.
              </p>
              <p class="text-xl font-semibold text-green-700 mt-6">
                HLA FreshFarm bắt đầu từ chính nơi như thế.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Khởi Nguồn Giấc Mơ */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4">
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div class="order-2 md:order-1">
              <span class="badge-green mb-4 inline-block">🟩 KHỞI NGUỒN</span>
              <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4 text-gray-800">
                Bắt Đầu Từ Việc Đi Học
              </h2>
              <div class="space-y-4 text-gray-700 leading-relaxed">
                <p>Chúng tôi rời quê đi học khi hành trang còn rất nhẹ.</p>
                <p>
                  Không vốn liếng.<br />
                  Không mối quan hệ.<br />
                  Chỉ có niềm tin rằng:
                </p>
                <blockquote class="quote-large text-green-800 my-6">
                  Tri thức là con đường duy nhất để đổi đời.
                </blockquote>
                <p>Những năm tháng học tập là giai đoạn gieo mầm.</p>
                <p>
                  Gieo mầm của ước mơ.<br />
                  Gieo mầm của khát vọng làm điều gì đó <strong>tốt hơn cho quê hương</strong>.
                </p>
              </div>
            </div>
            <div class="order-1 md:order-2">
              <div
                class="section-image"
                style="background-image: url('/static/images/hoc-tap-dai-hoc.jpg'); box-shadow: 0 10px 40px rgba(0,0,0,0.2);"
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Ra Trường & Bước Vào Đời */}
      <section class="section-padding beige-bg">
        <div class="container mx-auto px-4">
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div
                class="section-image"
                style="background-image: url('/static/images/do-thi-lon-lam-viec.jpg'); box-shadow: 0 10px 40px rgba(0,0,0,0.2);"
              ></div>
            </div>
            <div>
              <span class="badge-green mb-4 inline-block">🟩 TRƯỞNG THÀNH</span>
              <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4 text-gray-800">
                Ra Trường & Bước Vào Đời
              </h2>
              <h3 class="text-xl font-semibold text-gray-700 mb-4 italic">Va chạm để trưởng thành</h3>
              <div class="space-y-4 text-gray-700 leading-relaxed">
                <p>Ra trường, chúng tôi bước vào đời giữa những đô thị lớn.</p>
                <p>Nơi mọi thứ vận hành nhanh, mạnh và không chờ đợi ai.</p>
                <p>Ở đó, chúng tôi học:</p>
                <ul class="list-disc list-inside space-y-2 ml-4">
                  <li>Cách làm việc chuyên nghiệp</li>
                  <li>Cách chịu áp lực</li>
                  <li>Cách đứng dậy sau thất bại</li>
                </ul>
                <p class="font-semibold text-green-700 mt-6">
                  Mỗi va chạm là một bài học.<br />
                  Mỗi thử thách là một lần trưởng thành hơn.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Tích Lũy Tri Thức & Tư Duy */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4">
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div class="order-2 md:order-1">
              <span class="badge-green mb-4 inline-block">🟩 TƯ DUY</span>
              <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4 text-gray-800">
                Tích Lũy Tri Thức & Tư Duy
              </h2>
              <h3 class="text-xl font-semibold text-gray-700 mb-4 italic">
                Nền móng cho những quyết định sau này
              </h3>
              <div class="space-y-4 text-gray-700 leading-relaxed">
                <p>Những năm làm việc tại các thành phố lớn giúp chúng tôi hiểu rõ một điều:</p>
                <blockquote class="quote-large text-green-800 my-6">
                  Muốn tạo ra giá trị bền vững, phải có tư duy hệ thống và tầm nhìn dài hạn.
                </blockquote>
                <p>Chúng tôi bắt đầu quan sát:</p>
                <ul class="list-disc list-inside space-y-2 ml-4">
                  <li>Cách doanh nghiệp xây dựng thương hiệu</li>
                  <li>Cách sản phẩm tạo ra niềm tin</li>
                  <li>Cách con người tiêu dùng ngày càng quan tâm đến sức khỏe và môi trường</li>
                </ul>
                <p class="font-semibold text-green-700 mt-6">
                  Những hiểu biết đó trở thành nền móng tư duy cho HLA FreshFarm sau này.
                </p>
              </div>
            </div>
            <div class="order-1 md:order-2">
              <div
                class="section-image"
                style="background-image: url('/static/images/hla2.webp'); box-shadow: 0 10px 40px rgba(0,0,0,0.2);"
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Du Lịch & Học Hỏi Quốc Tế */}
      <section class="section-padding gradient-green text-white">
        <div class="container mx-auto px-4">
          <div class="max-w-4xl mx-auto text-center">
            <span class="bg-white text-green-700 px-4 py-2 rounded-full font-bold mb-6 inline-block">
              🟩 MỞ RỘNG TẦM NHÌN
            </span>
            <h2 class="text-3xl md:text-4xl font-bold heading-font mb-6">Du Lịch & Học Hỏi Quốc Tế</h2>
            <div class="space-y-4 leading-relaxed text-lg">
              <p class="font-semibold text-2xl">Hàn Quốc – Trung Quốc – Singapore – Thái Lan – Nhật Bản.</p>
              <p>Mỗi chuyến đi là một lần mở rộng thế giới quan.</p>
              <p>
                Chúng tôi không chỉ nhìn sản phẩm,<br />
                mà nhìn <strong>cách họ đối xử với đất, với nông dân, với môi trường</strong>.
              </p>
              <div class="bg-white text-gray-800 p-8 rounded-lg shadow-xl mt-8 text-left">
                <p class="font-semibold text-xl mb-4">Từ đó, chúng tôi học được rằng:</p>
                <ul class="space-y-2 text-gray-700">
                  <li class="flex items-start">
                    <i class="fas fa-check-circle text-green-600 mt-1 mr-3"></i>
                    <span>Nông nghiệp không chỉ là sản xuất</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check-circle text-green-600 mt-1 mr-3"></i>
                    <span>
                      Mà là <strong>văn hóa – trách nhiệm – sự tử tế với thiên nhiên</strong>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Trở Về Quê Hương Quảng Bình */}
      <section class="section-padding beige-bg">
        <div class="container mx-auto px-4">
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div
                class="section-image"
                style="background-image: url('/static/images/qb.webp'); box-shadow: 0 10px 40px rgba(0,0,0,0.2);"
              ></div>
            </div>
            <div>
              <span class="badge-green mb-4 inline-block">🟩 QUÊ HƯƠNG</span>
              <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4 text-gray-800">
                Trở Về Quê Hương Quảng Bình
              </h2>
              <h3 class="text-xl font-semibold text-gray-700 mb-4 italic">Đối diện với sự thật</h3>
              <div class="space-y-4 text-gray-700 leading-relaxed">
                <p>Quay trở về quê, mọi thứ hiện ra rất rõ ràng:</p>
                <ul class="list-disc list-inside space-y-2 ml-4">
                  <li>Đất cát nghèo dinh dưỡng</li>
                  <li>Gió Lào khắc nghiệt</li>
                  <li>Sạt lở – xói mòn – bỏ hoang</li>
                </ul>
                <p>
                  Không còn lý thuyết.<br />
                  Không còn ví dụ từ sách vở.
                </p>
                <blockquote class="quote-large text-green-800 my-6">
                  Nếu không bắt đầu từ đây, thì bắt đầu từ đâu?
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Cây Vetiver & Giải Pháp Cho Đất */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4">
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div class="order-2 md:order-1">
              <span class="badge-green mb-4 inline-block">🟩 HY VỌNG</span>
              <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4 text-gray-800">
                Cây Vetiver & Giải Pháp Cho Đất
              </h2>
              <h3 class="text-xl font-semibold text-gray-700 mb-4 italic">Hy vọng nảy mầm</h3>
              <div class="space-y-4 text-gray-700 leading-relaxed">
                <p>Vetiver xuất hiện như một cơ duyên.</p>
                <p>Một loài cỏ:</p>
                <ul class="list-disc list-inside space-y-2 ml-4 text-green-700 font-semibold">
                  <li>Rễ ăn sâu từ 3–5 mét</li>
                  <li>Giữ đất, giữ nước</li>
                  <li>Chống sạt lở, xói mòn</li>
                </ul>
                <p>
                  Vetiver không chỉ giúp <strong>đất sống lại</strong>,<br />
                  mà còn mở ra khả năng <strong>tạo sinh kế bền vững</strong>.
                </p>
                <p class="font-semibold text-green-700 mt-6">
                  Từ đó, chúng tôi bắt đầu những dự án trồng Vetiver với mục tiêu bảo vệ đất và phục hồi hệ sinh thái.
                </p>
              </div>
            </div>
            <div class="order-1 md:order-2">
              <div
                class="section-image"
                style="background-image: url('/static/images/Re-vetiver.webp'); box-shadow: 0 10px 40px rgba(0,0,0,0.2);"
              ></div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section: Hành Trình */}
      <section class="section-padding bg-gray-50">
        <div class="container mx-auto px-4">
          <div class="max-w-4xl mx-auto text-center mb-12">
            <span class="badge-green mb-4 inline-block">📹 HÀNH TRÌNH CỦA CHÚNG TÔI</span>
            <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4 text-gray-800">
              Khám Phá Vetiver Quảng Bình
            </h2>
            <p class="text-gray-600">Cùng xem video hành trình từ đất cát đến những giá trị bền vững</p>
          </div>
          <div class="max-w-4xl mx-auto">
            <div class="video-container">
              <iframe
                src="https://www.youtube.com/embed/fePUCnyli5Q"
                title="Hành trình HLA FreshFarm"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section class="section-padding beige-bg">
        <div class="container mx-auto px-4">
          <div class="max-w-3xl mx-auto">
            <div class="text-center mb-12">
              <span class="badge-green mb-4 inline-block">🟩 DÒNG THỜI GIAN</span>
              <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4 text-gray-800">Hành Trình Phát Triển</h2>
            </div>

            <div class="space-y-0">
              {TIMELINE.map((item) => (
                <div class="timeline-item">
                  <div class="timeline-dot"></div>
                  <h3 class="text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p class="text-gray-700 mb-2 italic">{item.subtitle}</p>
                  {item.special ? (
                    <div class="bg-white p-6 rounded-lg shadow mt-4">
                      <p class="font-bold text-green-700 mb-3">HLA FreshFarm theo đuổi triết lý 3 KHÔNG:</p>
                      <ul class="space-y-2 text-gray-700">
                        <li class="flex items-start">
                          <i class="fas fa-times-circle text-red-600 mt-1 mr-3"></i>
                          <span>
                            <strong>Không</strong> hóa chất độc hại
                          </span>
                        </li>
                        <li class="flex items-start">
                          <i class="fas fa-times-circle text-red-600 mt-1 mr-3"></i>
                          <span>
                            <strong>Không</strong> hương liệu tổng hợp
                          </span>
                        </li>
                        <li class="flex items-start">
                          <i class="fas fa-times-circle text-red-600 mt-1 mr-3"></i>
                          <span>
                            <strong>Không</strong> đánh đổi môi trường lấy lợi nhuận
                          </span>
                        </li>
                      </ul>
                    </div>
                  ) : (
                    <p class="text-gray-600">{item.body}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section class="section-padding gradient-bg text-white">
        <div class="container mx-auto px-4">
          <div class="max-w-4xl mx-auto text-center">
            <span class="bg-white text-gray-800 px-4 py-2 rounded-full font-bold mb-6 inline-block">
              🟩 TẦM NHÌN TƯƠNG LAI
            </span>
            <h2 class="text-3xl md:text-4xl font-bold heading-font mb-6">Cho Đất – Cho Người – Cho Thế Hệ Sau</h2>
            <div class="space-y-6 text-lg leading-relaxed">
              <p>HLA FreshFarm hướng tới:</p>
              <div class="grid md:grid-cols-3 gap-8 mt-8">
                <div class="bg-white bg-opacity-10 p-6 rounded-lg backdrop-blur">
                  <i class="fas fa-seedling text-4xl mb-4" style="color: #d1beaa;"></i>
                  <p class="font-semibold">Mở rộng vùng trồng Vetiver bền vững</p>
                </div>
                <div class="bg-white bg-opacity-10 p-6 rounded-lg backdrop-blur">
                  <i class="fas fa-users text-4xl mb-4" style="color: #d1beaa;"></i>
                  <p class="font-semibold">Tạo sinh kế cho người dân địa phương</p>
                </div>
                <div class="bg-white bg-opacity-10 p-6 rounded-lg backdrop-blur">
                  <i class="fas fa-globe-asia text-4xl mb-4" style="color: #d1beaa;"></i>
                  <p class="font-semibold">Đưa nông sản Việt đi xa, đúng giá trị</p>
                </div>
              </div>
              <blockquote class="text-2xl font-light italic mt-12 border-l-4 border-white pl-6 text-left max-w-2xl mx-auto">
                Làm nông nghiệp tử tế là cách tốt nhất để tri ân quê hương.
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Final Message Section */}
      <section class="section-padding bg-gradient-to-br from-green-50 to-amber-50">
        <div class="container mx-auto px-4">
          <div class="max-w-4xl mx-auto text-center">
            <div class="bg-white p-12 rounded-2xl shadow-2xl">
              <i class="fas fa-quote-left text-5xl text-green-600 mb-6 opacity-50"></i>
              <div class="space-y-6 text-gray-800 text-xl md:text-2xl leading-relaxed">
                <p>
                  Từ cát trắng cằn cỗi…<br />
                  <span class="font-semibold text-green-700">chúng tôi gieo mầm xanh.</span>
                </p>

                <p class="text-2xl md:text-3xl font-bold text-green-800">Từ cỏ Vetiver…</p>

                <p>
                  chúng tôi tạo nên <strong class="text-green-700">HLA FreshFarm</strong> –
                </p>

                <p class="italic text-green-600">
                  cho quê hương,<br />
                  cho con người,<br />
                  cho tương lai.
                </p>
              </div>
              <i class="fas fa-quote-right text-5xl text-green-600 mt-6 opacity-50"></i>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4">
          <div class="max-w-4xl mx-auto text-center">
            <h2 class="text-3xl md:text-4xl font-bold heading-font mb-6 text-gray-800">
              Cùng HLA FreshFarm Lan Tỏa Giá Trị Bền Vững
            </h2>
            <p class="text-gray-600 mb-8 text-lg">
              Mỗi sản phẩm bạn chọn là một phần góp sức cho quê hương và môi trường
            </p>
            <div class="flex flex-col md:flex-row gap-4 justify-center">
              <a
                href="/products"
                class="gradient-green text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition cta-pulse inline-block"
              >
                <i class="fas fa-shopping-cart mr-2"></i>
                Đặt Hàng Ngay
              </a>
              <a
                href="tel:0972726829"
                class="bg-white border-2 border-green-600 text-green-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-green-50 transition inline-block"
              >
                <i class="fas fa-phone-alt mr-2"></i>
                Gọi Tư Vấn: 0972 726 829
              </a>
            </div>

            <div class="mt-8 grid grid-cols-3 gap-4 text-sm text-gray-600">
              <div>
                <i class="fas fa-shipping-fast text-2xl mb-2" style="color: #66a530;"></i>
                <p class="font-semibold">Giao hàng toàn quốc</p>
              </div>
              <div>
                <i class="fas fa-undo-alt text-2xl mb-2" style="color: #66a530;"></i>
                <p class="font-semibold">Đổi trả dễ dàng</p>
              </div>
              <div>
                <i class="fas fa-certificate text-2xl mb-2" style="color: #66a530;"></i>
                <p class="font-semibold">Cam kết chất lượng</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
