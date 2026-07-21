import type { FC } from 'hono/jsx'
import { Layout, SITE_PHONE_LINK, SITE_PHONE, SITE_EMAIL } from '../components/Layout'
import type { NavProduct } from '../components/Layout'

export const Contact: FC<{ navProducts?: NavProduct[] }> = ({ navProducts = [] }) => {
  return (
    <Layout
      title="Liên Hệ - Kết Nối Từ Đất | HLA FreshFarm"
      description="Liên hệ với HLA FreshFarm - Hợp tác nông nghiệp bền vững, sản phẩm Vetiver nguyên chất. Chúng tôi luôn sẵn sàng lắng nghe và đồng hành cùng bạn."
      activePath="/contact"
      navProducts={navProducts}
    >
      {/* Breadcrumb */}
      <nav class="bg-gray-100 py-3" aria-label="Breadcrumb">
        <div class="container mx-auto px-4">
          <ul class="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <a href="/" class="hover:text-green-600">
                <i class="fas fa-home mr-1"></i>Trang chủ
              </a>
            </li>
            <li><i class="fas fa-chevron-right text-xs"></i></li>
            <li class="text-green-600 font-semibold">Liên hệ</li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section class="gradient-bg text-white section-padding">
        <div class="container mx-auto px-4">
          <div class="max-w-4xl mx-auto text-center">
            <span class="badge-green mb-4">
              <i class="fas fa-handshake mr-2"></i>Kết nối từ đất
            </span>
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold heading-font mb-6 leading-tight">
              Bắt Đầu Từ Sự Chân Thành
            </h1>
            <p class="text-xl md:text-2xl text-gray-200 leading-relaxed mb-6">
              Ở HLA FreshFarm, chúng tôi tin rằng mọi mối quan hệ bền vững<br />
              đều bắt đầu từ <strong class="text-yellow-300">một cuộc trò chuyện tử tế</strong>.
            </p>
            <div class="mt-8 text-lg text-gray-200 leading-relaxed">
              <p class="mb-4">Nếu bạn đang tìm:</p>
              <div class="flex flex-wrap justify-center gap-4 text-sm md:text-base">
                <span class="bg-white/20 px-4 py-2 rounded-full">✓ Sản phẩm tự nhiên, an lành</span>
                <span class="bg-white/20 px-4 py-2 rounded-full">✓ Đối tác nông nghiệp bền vững</span>
                <span class="bg-white/20 px-4 py-2 rounded-full">✓ Hiểu thêm về Vetiver & Quảng Bình</span>
              </div>
            </div>
            <p class="mt-8 text-2xl font-light italic">
              👉 <strong>Chúng tôi luôn sẵn sàng lắng nghe.</strong>
            </p>
          </div>
        </div>
      </section>

      {/* Opening Quote */}
      <section class="section-padding bg-gradient-to-br from-green-50 to-yellow-50">
        <div class="container mx-auto px-4">
          <div class="max-w-4xl mx-auto">
            <p class="quote-large text-gray-700">
              Không phải mọi liên hệ đều bắt đầu bằng mua bán.<br />
              Có những cuộc trò chuyện bắt đầu từ sự quan tâm.<br />
              Có những mối hợp tác bắt đầu từ một câu hỏi rất nhỏ.
            </p>
            <p class="text-xl text-gray-600 mt-8 italic">
              Hãy để chúng tôi biết bạn đang nghĩ gì, đang tìm kiếm điều gì.
            </p>
          </div>
        </div>
      </section>

      {/* Bạn muốn liên hệ về điều gì? */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4">
          <div class="max-w-6xl mx-auto">
            <div class="text-center mb-12">
              <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4 text-gray-800">
                Bạn Muốn Liên Hệ Về Điều Gì?
              </h2>
              <p class="text-gray-600 text-lg">
                Chúng tôi xem mỗi liên hệ là <strong class="text-green-600">một cơ hội để cùng nhau làm điều đúng</strong>
              </p>
            </div>

            <div class="grid md:grid-cols-3 gap-8">
              <div class="contact-card bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl border-2 border-green-100">
                <div class="text-5xl mb-4">🤝</div>
                <h3 class="text-2xl font-bold heading-font mb-4 text-gray-800">Hợp tác & Đối tác</h3>
                <ul class="space-y-3 text-gray-600">
                  <li class="flex items-start">
                    <i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i>
                    <span>Phân phối sản phẩm HLA FreshFarm</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i>
                    <span>Dự án nông nghiệp bền vững</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i>
                    <span>Quà biếu doanh nghiệp – quà Tết</span>
                  </li>
                </ul>
              </div>

              <div class="contact-card bg-gradient-to-br from-yellow-50 to-white p-8 rounded-2xl border-2 border-yellow-100">
                <div class="text-5xl mb-4">🌿</div>
                <h3 class="text-2xl font-bold heading-font mb-4 text-gray-800">Sản phẩm & Trải nghiệm</h3>
                <ul class="space-y-3 text-gray-600">
                  <li class="flex items-start">
                    <i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i>
                    <span>Tư vấn nhang Vetiver</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i>
                    <span>Đặt hàng số lượng lớn</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i>
                    <span>Tham quan vùng trồng / trải nghiệm nông trại</span>
                  </li>
                </ul>
              </div>

              <div class="contact-card bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl border-2 border-blue-100">
                <div class="text-5xl mb-4">🧑‍🌾</div>
                <h3 class="text-2xl font-bold heading-font mb-4 text-gray-800">Dự án địa phương</h3>
                <ul class="space-y-3 text-gray-600">
                  <li class="flex items-start">
                    <i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i>
                    <span>Phát triển vùng trồng Vetiver</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i>
                    <span>Dự án chống sạt lở – xói mòn</span>
                  </li>
                  <li class="flex items-start">
                    <i class="fas fa-check-circle text-green-600 mr-2 mt-1"></i>
                    <span>Hợp tác cộng đồng – sinh kế bền vững</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Liên Hệ - Layout 2 Cột */}
      <section id="contact-form" class="section-padding bg-gradient-to-br from-gray-50 to-green-50">
        <div class="container mx-auto px-4">
          <div class="max-w-7xl mx-auto">
            <div class="text-center mb-12">
              <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4 text-gray-800">
                Hãy Để Lại Lời Nhắn Cho Chúng Tôi
              </h2>
              <p class="text-gray-600 text-lg italic">
                Mỗi tin nhắn đều được chúng tôi trân trọng và phản hồi trong 24-48 giờ làm việc
              </p>
            </div>

            <div class="grid md:grid-cols-2 gap-12 items-start">
              <div class="bg-white p-8 md:p-10 rounded-2xl shadow-xl">
                <form id="contactForm" class="space-y-6">
                  <input type="text" id="contactWebsiteField" style="position:absolute;left:-9999px;" tabindex="-1" autocomplete="off" />

                  <div>
                    <label for="contactName" class="block text-gray-700 font-semibold mb-2">
                      <i class="fas fa-user text-green-600 mr-2"></i>Họ và tên *
                    </label>
                    <input
                      type="text"
                      id="contactName"
                      required
                      class="form-input w-full px-4 py-3 rounded-lg"
                      placeholder="Nhập họ và tên của bạn"
                    />
                  </div>

                  <div>
                    <label for="contactEmail" class="block text-gray-700 font-semibold mb-2">
                      <i class="fas fa-envelope text-green-600 mr-2"></i>Email *
                    </label>
                    <input
                      type="email"
                      id="contactEmail"
                      required
                      class="form-input w-full px-4 py-3 rounded-lg"
                      placeholder="example@email.com"
                    />
                  </div>

                  <div>
                    <label for="contactPhone" class="block text-gray-700 font-semibold mb-2">
                      <i class="fas fa-phone text-green-600 mr-2"></i>Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      id="contactPhone"
                      required
                      class="form-input w-full px-4 py-3 rounded-lg"
                      placeholder="0972 726 829"
                    />
                  </div>

                  <div>
                    <label for="contactMessage" class="block text-gray-700 font-semibold mb-2">
                      <i class="fas fa-comment-dots text-green-600 mr-2"></i>Nội dung bạn muốn trao đổi *
                    </label>
                    <textarea
                      id="contactMessage"
                      rows={6}
                      required
                      class="form-input w-full px-4 py-3 rounded-lg resize-none"
                      placeholder="Bạn đang quan tâm điều gì? Chúng tôi rất muốn lắng nghe…"
                    ></textarea>
                  </div>

                  <button type="submit" class="w-full gradient-green text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition cta-pulse">
                    <i class="fas fa-paper-plane mr-2"></i>
                    GỬI LỜI NHẮN
                  </button>
                </form>
              </div>

              <div class="space-y-6">
                <div
                  class="section-image rounded-2xl shadow-xl"
                  style="background-image: url('/static/images/Vetiver-nang-luong.jpg'); min-height: 500px;"
                ></div>

                <div class="bg-white p-8 rounded-2xl shadow-lg">
                  <p class="text-xl font-light italic text-gray-700 leading-relaxed">
                    "Một cuộc gọi ngắn<br />
                    có thể mở ra<br />
                    <strong class="text-green-600 text-2xl">một hành trình dài</strong>."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Liên hệ trực tiếp */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4">
          <div class="max-w-6xl mx-auto">
            <div class="text-center mb-12">
              <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4 text-gray-800">
                Liên Hệ Trực Tiếp
              </h2>
              <p class="text-gray-600 text-lg">
                Nếu bạn cần trao đổi nhanh, đừng ngần ngại liên hệ trực tiếp với chúng tôi
              </p>
            </div>

            <div class="grid md:grid-cols-3 gap-8">
              <a href={SITE_PHONE_LINK} class="contact-card bg-gradient-to-br from-green-50 to-white p-8 rounded-2xl text-center border-2 border-green-200 hover:border-green-400">
                <div class="text-5xl mb-4">📞</div>
                <h3 class="text-xl font-bold mb-2 text-gray-800">Hotline</h3>
                <p class="text-2xl font-bold text-green-600">{SITE_PHONE}</p>
                <p class="text-sm text-gray-500 mt-2">7:00 - 20:00 (Thứ 2 - Chủ nhật)</p>
              </a>

              <a href={`mailto:${SITE_EMAIL}`} class="contact-card bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl text-center border-2 border-blue-200 hover:border-blue-400">
                <div class="text-5xl mb-4">📧</div>
                <h3 class="text-xl font-bold mb-2 text-gray-800">Email</h3>
                <p class="text-lg font-semibold text-blue-600 break-all">{SITE_EMAIL}</p>
                <p class="text-sm text-gray-500 mt-2">Phản hồi trong 24-48h</p>
              </a>

              <a href="https://hlafreshfarm.com" target="_blank" rel="noopener" class="contact-card bg-gradient-to-br from-yellow-50 to-white p-8 rounded-2xl text-center border-2 border-yellow-200 hover:border-yellow-400">
                <div class="text-5xl mb-4">🌐</div>
                <h3 class="text-xl font-bold mb-2 text-gray-800">Website</h3>
                <p class="text-lg font-semibold text-yellow-700">hlafreshfarm.com</p>
                <p class="text-sm text-gray-500 mt-2">Khám phá thêm về chúng tôi</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Đến với HLA FreshFarm */}
      <section class="section-padding bg-gradient-to-br from-green-50 to-yellow-50">
        <div class="container mx-auto px-4">
          <div class="max-w-6xl mx-auto">
            <div class="text-center mb-12">
              <h2 class="text-3xl md:text-4xl font-bold heading-font mb-4 text-gray-800">
                Đến Với HLA FreshFarm
              </h2>
              <p class="text-xl text-gray-600 italic">
                Nơi câu chuyện bắt đầu từ đất
              </p>
            </div>

            <div class="grid md:grid-cols-2 gap-12 items-center">
              <div class="bg-white p-10 rounded-2xl shadow-xl">
                <div class="mb-6">
                  <div class="flex items-start mb-4">
                    <i class="fas fa-map-marker-alt text-3xl text-green-600 mr-4 mt-1"></i>
                    <div>
                      <h3 class="text-xl font-bold mb-2 text-gray-800">Địa chỉ</h3>
                      <p class="text-gray-600 leading-relaxed">
                        Xóm 02, Hà Thiệp,<br />
                        Xã Quảng Ninh, Quảng Trị
                      </p>
                    </div>
                  </div>
                </div>

                <div class="border-t border-gray-200 pt-6 mt-6">
                  <p class="text-gray-600 leading-relaxed mb-4">
                    Nếu có dịp về miền Trung, chúng tôi rất sẵn lòng đón bạn ghé thăm vùng đất Vetiver – nơi mọi ý tưởng của HLA FreshFarm bắt đầu.
                  </p>
                  <a
                    href="https://maps.app.goo.gl/zm7u5MB7YXy3ViVg6"
                    target="_blank"
                    rel="noopener"
                    class="inline-block gradient-green text-white px-6 py-3 rounded-full font-bold hover:shadow-lg transition"
                  >
                    <i class="fas fa-map-marked-alt mr-2"></i>
                    Xem bản đồ
                  </a>
                </div>
              </div>

              <div class="rounded-2xl overflow-hidden shadow-xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.1158445741856!2d107.05!3d16.82!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDQ5JzEyLjAiTiAxMDfCsDAzJzAwLjAiRQ!5e0!3m2!1svi!2s!4v1620000000000!5m2!1svi!2s"
                  width="100%"
                  height="400"
                  style="border:0;"
                  allowfullscreen
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chúng tôi là ai? */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4">
          <div class="max-w-4xl mx-auto text-center">
            <h2 class="text-3xl md:text-4xl font-bold heading-font mb-6 text-gray-800">
              Chúng Tôi Là Ai?
            </h2>
            <p class="text-xl text-gray-700 leading-relaxed mb-6">
              HLA FreshFarm là một thương hiệu phát triển nông nghiệp bền vững từ cỏ Vetiver.
            </p>
            <div class="grid md:grid-cols-3 gap-8 mt-12">
              <div>
                <div class="text-4xl mb-4">🌱</div>
                <h3 class="text-lg font-bold mb-2 text-gray-800">Trân trọng đất</h3>
                <p class="text-gray-600 text-sm">Bảo vệ và làm giàu đất đai</p>
              </div>
              <div>
                <div class="text-4xl mb-4">❤️</div>
                <h3 class="text-lg font-bold mb-2 text-gray-800">Tôn trọng con người</h3>
                <p class="text-gray-600 text-sm">Phát triển cộng đồng bền vững</p>
              </div>
              <div>
                <div class="text-4xl mb-4">🌍</div>
                <h3 class="text-lg font-bold mb-2 text-gray-800">Tin vào giá trị dài hạn</h3>
                <p class="text-gray-600 text-sm">Xây dựng tương lai xanh</p>
              </div>
            </div>

            <div class="mt-12 p-8 bg-gradient-to-r from-green-50 to-yellow-50 rounded-2xl">
              <p class="text-2xl font-light italic text-gray-700 leading-relaxed">
                "Vì mọi kết nối bền vững<br />
                <strong class="text-green-600 text-3xl">đều cần bắt đầu từ sự tin cậy</strong>."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Lời mời đồng hành */}
      <section class="section-padding gradient-green text-white">
        <div class="container mx-auto px-4">
          <div class="max-w-4xl mx-auto text-center">
            <h2 class="text-3xl md:text-4xl font-bold heading-font mb-8">
              Lời Mời Đồng Hành
            </h2>
            <div class="text-xl leading-relaxed mb-8 space-y-4">
              <p>Nếu bạn:</p>
              <div class="flex flex-wrap justify-center gap-4 text-base">
                <span class="bg-white/20 px-6 py-3 rounded-full">✓ Tin vào sản phẩm tự nhiên</span>
                <span class="bg-white/20 px-6 py-3 rounded-full">✓ Quan tâm đến môi trường</span>
                <span class="bg-white/20 px-6 py-3 rounded-full">✓ Mong muốn tạo ra giá trị bền vững</span>
              </div>
            </div>

            <p class="text-2xl font-bold mb-8">
              👉 Chúng tôi rất mong được kết nối cùng bạn.
            </p>

            <div class="flex flex-col md:flex-row gap-4 justify-center">
              <a href="#contact-form" class="bg-white text-green-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition inline-block">
                <i class="fas fa-envelope mr-2"></i>
                Gửi lời nhắn ngay
              </a>
              <a href={SITE_PHONE_LINK} class="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition inline-block">
                <i class="fas fa-phone-alt mr-2"></i>
                Gọi tư vấn: {SITE_PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Toast messages (shared component markup) */}
      <div id="successMessage" class="success-message">
        <i class="fas fa-check-circle" style="font-size:1.5rem;"></i>
        <div>
          <strong>Thành công!</strong>
          <p data-msg style="font-size:0.875rem;margin-top:0.25rem;">Chúng tôi sẽ liên hệ với bạn sớm nhất.</p>
        </div>
      </div>
      <div id="errorMessage" class="error-message">
        <i class="fas fa-exclamation-circle" style="font-size:1.5rem;"></i>
        <div>
          <strong>Có lỗi xảy ra!</strong>
          <p id="errorText" data-msg style="font-size:0.875rem;margin-top:0.25rem;">Vui lòng thử lại sau.</p>
        </div>
      </div>
    </Layout>
  )
}
