import type { FC } from 'hono/jsx'
import { Layout } from '../components/Layout'
import type { NavProduct } from '../components/Layout'

const JOURNEY_STEPS = [
  {
    tag: 'KHỞI NGUỒN',
    title: 'Bắt Đầu Từ Việc Đi Học',
    body: (
      <>
        <p class="mb-4">Chúng tôi rời quê đi học khi hành trang còn rất nhẹ.</p>
        <p class="mb-4">Không vốn liếng. Không mối quan hệ. Chỉ có niềm tin rằng:</p>
        <p class="quote-large mb-4">Tri thức là con đường duy nhất để đổi đời.</p>
        <p>Những năm tháng học tập là giai đoạn gieo mầm. Gieo mầm của ước mơ. Gieo mầm của khát vọng làm điều gì đó tốt hơn cho quê hương.</p>
      </>
    )
  },
  {
    tag: 'TRƯỞNG THÀNH',
    title: 'Ra Trường & Bước Vào Đời',
    body: (
      <>
        <p class="mb-4 font-semibold">Va chạm để trưởng thành</p>
        <p class="mb-4">Ra trường, chúng tôi bước vào đời giữa những đô thị lớn. Nơi mọi thứ vận hành nhanh, mạnh và không chờ đợi ai.</p>
        <p class="mb-2">Ở đó, chúng tôi học:</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Cách làm việc chuyên nghiệp</li>
          <li>Cách chịu áp lực</li>
          <li>Cách đứng dậy sau thất bại</li>
        </ul>
        <p>Mỗi va chạm là một bài học. Mỗi thử thách là một lần trưởng thành hơn.</p>
      </>
    )
  },
  {
    tag: 'TƯ DUY',
    title: 'Tích Lũy Tri Thức & Tư Duy',
    body: (
      <>
        <p class="mb-4 font-semibold">Nền móng cho những quyết định sau này</p>
        <p class="mb-4">Những năm làm việc tại các thành phố lớn giúp chúng tôi hiểu rõ một điều:</p>
        <p class="quote-large mb-4">Muốn tạo ra giá trị bền vững, phải có tư duy hệ thống và tầm nhìn dài hạn.</p>
        <ul class="list-disc list-inside space-y-1">
          <li>Cách doanh nghiệp xây dựng thương hiệu</li>
          <li>Cách sản phẩm tạo ra niềm tin</li>
          <li>Cách con người tiêu dùng ngày càng quan tâm đến sức khỏe và môi trường</li>
        </ul>
      </>
    )
  },
  {
    tag: 'MỞ RỘNG TẦM NHÌN',
    title: 'Du Lịch & Học Hỏi Quốc Tế',
    body: (
      <>
        <p class="mb-4 font-semibold">Hàn Quốc – Trung Quốc – Singapore – Thái Lan – Nhật Bản</p>
        <p class="mb-4">Mỗi chuyến đi là một lần mở rộng thế giới quan. Chúng tôi không chỉ nhìn sản phẩm, mà nhìn cách họ đối xử với đất, với nông dân, với môi trường.</p>
        <p class="mb-2">Từ đó, chúng tôi học được rằng:</p>
        <ul class="list-disc list-inside space-y-1">
          <li>Nông nghiệp không chỉ là sản xuất</li>
          <li>Mà là văn hóa – trách nhiệm – sự tử tế với thiên nhiên</li>
        </ul>
      </>
    )
  },
  {
    tag: 'QUÊ HƯƠNG',
    title: 'Trở Về Quê Hương Quảng Bình',
    body: (
      <>
        <p class="mb-4 font-semibold">Đối diện với sự thật</p>
        <p class="mb-2">Quay trở về quê, mọi thứ hiện ra rất rõ ràng:</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Đất cát nghèo dinh dưỡng</li>
          <li>Gió Lào khắc nghiệt</li>
          <li>Sạt lở – xói mòn – bỏ hoang</li>
        </ul>
        <p class="mb-2">Không còn lý thuyết. Không còn ví dụ từ sách vở.</p>
        <p class="quote-large">Nếu không bắt đầu từ đây, thì bắt đầu từ đâu?</p>
      </>
    )
  },
  {
    tag: 'HY VỌNG',
    title: 'Cây Vetiver & Giải Pháp Cho Đất',
    body: (
      <>
        <p class="mb-4 font-semibold">Hy vọng nảy mầm</p>
        <p class="mb-2">Vetiver xuất hiện như một cơ duyên. Một loài cỏ:</p>
        <ul class="list-disc list-inside space-y-1 mb-4">
          <li>Rễ ăn sâu từ 3–5 mét</li>
          <li>Giữ đất, giữ nước</li>
          <li>Chống sạt lở, xói mòn</li>
        </ul>
        <p>Vetiver không chỉ giúp đất sống lại, mà còn mở ra khả năng tạo sinh kế bền vững. Từ đó, chúng tôi bắt đầu những dự án trồng Vetiver với mục tiêu bảo vệ đất và phục hồi hệ sinh thái.</p>
      </>
    )
  }
]

const TIMELINE = [
  { title: 'Quyết Tâm Khởi Nghiệp Tại Quê Nhà', subtitle: 'Bắt đầu lại từ con số 0', body: 'Khởi nghiệp ở quê không dễ. Khởi nghiệp nông nghiệp lại càng khó. Nhưng chúng tôi có đôi tay – sự kiên trì – và niềm tin vào đất.' },
  { title: 'Hình Thành HLA FreshFarm', subtitle: 'Từ ý tưởng đến thương hiệu', body: 'HLA FreshFarm ra đời với định hướng: Phát triển nông nghiệp bền vững, tạo sản phẩm tự nhiên, an lành, gắn thương hiệu với trách nhiệm môi trường.' },
  { title: 'Triết Lý Cốt Lõi', subtitle: 'Thổi hồn vào từng sản phẩm', body: 'HLA FreshFarm theo đuổi triết lý 3 KHÔNG: Không hóa chất độc hại – Không hương liệu tổng hợp – Không đánh đổi môi trường lấy lợi nhuận.' },
  { title: 'Vươn Ra Thị Trường', subtitle: 'Lan tỏa giá trị Việt', body: 'Từ vùng đất cát nghèo, HLA FreshFarm từng bước đưa sản phẩm ra thị trường. Con đường: Chậm nhưng chắc – Nhỏ nhưng sâu – Bền nhưng thật.' }
]

export const About: FC<{ navProducts?: NavProduct[] }> = ({ navProducts = [] }) => {
  return (
    <Layout
      title="Về Chúng Tôi - Hành Trình Thương Hiệu | HLA FreshFarm"
      description="Hành trình HLA FreshFarm từ đất cát quê hương Quảng Bình đến những giá trị bền vững. Câu chuyện về Vetiver và trách nhiệm với thiên nhiên."
      activePath="/about"
      navProducts={navProducts}
    >
      {/* Hero */}
      <section class="gradient-bg text-white py-20">
        <div class="container mx-auto px-4 text-center max-w-3xl">
          <div class="badge-green mb-6"><i class="fas fa-book-open mr-2"></i>Hành Trình Thương Hiệu</div>
          <h1 class="text-4xl md:text-5xl font-black heading-font mb-6">HLA FreshFarm</h1>
          <p class="text-xl text-gray-200">Từ đất cát quê hương đến những giá trị bền vững cho con người</p>
        </div>
      </section>

      {/* Intro */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <p class="text-lg text-gray-700 mb-4">Quê hương chúng tôi là một vùng đất nhiều nắng gió.</p>
          <p class="quote-large text-left mx-auto max-w-xl mb-4">
            Nơi cát trắng trải dài, mùa nắng khắc nghiệt, mùa mưa khắc khoải.
          </p>
          <p class="text-lg text-gray-700 mb-2">Ở đó, không phải ai sinh ra cũng có sẵn cơ hội.</p>
          <p class="text-lg text-gray-700 mb-6">Nhưng ai cũng có một gốc rễ để quay về.</p>
          <p class="text-lg font-semibold" style="color:#5a4a3a;">HLA FreshFarm bắt đầu từ chính nơi như thế.</p>
        </div>
      </section>

      {/* Journey steps */}
      {JOURNEY_STEPS.map((step, idx) => (
        <section class={`section-padding ${idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
          <div class="container mx-auto px-4 max-w-3xl">
            <div class="badge-green mb-4">🟩 {step.tag}</div>
            <h2 class="text-3xl font-bold heading-font mb-6" style="color:#5a4a3a;">{step.title}</h2>
            <div class="text-gray-700 leading-relaxed">{step.body}</div>
          </div>
        </section>
      ))}

      {/* Video */}
      <section class="section-padding bg-gray-900">
        <div class="container mx-auto px-4 max-w-4xl text-center">
          <div class="badge-green mb-4">📹 HÀNH TRÌNH CỦA CHÚNG TÔI</div>
          <h2 class="text-3xl font-bold heading-font text-white mb-6">Khám Phá Vetiver Quảng Bình</h2>
          <p class="text-gray-300 mb-8">Cùng xem video hành trình từ đất cát đến những giá trị bền vững</p>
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
      </section>

      {/* Timeline */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-3xl">
          <div class="text-center mb-12">
            <div class="badge-green mb-4">🟩 DÒNG THỜI GIAN</div>
            <h2 class="text-3xl font-bold heading-font" style="color:#5a4a3a;">Hành Trình Phát Triển</h2>
          </div>
          {TIMELINE.map((item) => (
            <div class="timeline-item">
              <div class="timeline-dot"></div>
              <h3 class="text-xl font-bold mb-1" style="color:#5a4a3a;">{item.title}</h3>
              <p class="text-green-600 font-semibold mb-2">{item.subtitle}</p>
              <p class="text-gray-700">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Vision */}
      <section class="gradient-bg text-white section-padding">
        <div class="container mx-auto px-4 max-w-3xl text-center">
          <div class="badge-green mb-4">🟩 TẦM NHÌN TƯƠNG LAI</div>
          <h2 class="text-3xl font-bold heading-font mb-8">Cho Đất – Cho Người – Cho Thế Hệ Sau</h2>
          <div class="space-y-3 text-lg text-gray-200 mb-8">
            <p>Mở rộng vùng trồng Vetiver bền vững</p>
            <p>Tạo sinh kế cho người dân địa phương</p>
            <p>Đưa nông sản Việt đi xa, đúng giá trị</p>
          </div>
          <p class="quote-large text-left mx-auto max-w-xl mb-8" style="border-color:#d1beaa;">
            Làm nông nghiệp tử tế là cách tốt nhất để tri ân quê hương.
          </p>
          <p class="text-gray-300 mb-2">Từ cát trắng cằn cỗi… chúng tôi gieo mầm xanh.</p>
          <p class="text-gray-300 mb-2">Từ cỏ Vetiver…</p>
          <p class="text-xl font-bold heading-font">
            chúng tôi tạo nên <span class="text-green-400">HLA FreshFarm</span> – cho quê hương, cho con người, cho tương lai.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section class="gradient-green py-16 text-white">
        <div class="container mx-auto px-4 text-center">
          <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4">Cùng HLA FreshFarm Lan Tỏa Giá Trị Bền Vững</h2>
          <p class="text-lg mb-8 opacity-90">Mỗi sản phẩm bạn chọn là một phần góp sức cho quê hương và môi trường</p>
          <div class="flex flex-wrap justify-center gap-8 text-sm font-semibold">
            <div><i class="fas fa-truck mr-2"></i>Giao hàng toàn quốc</div>
            <div><i class="fas fa-undo mr-2"></i>Đổi trả dễ dàng</div>
            <div><i class="fas fa-award mr-2"></i>Cam kết chất lượng</div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
