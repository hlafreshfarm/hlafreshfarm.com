import type { FC } from 'hono/jsx'
import { Layout, SITE_PHONE_LINK, SITE_PHONE, SITE_EMAIL, SITE_ADDRESS } from '../components/Layout'
import type { NavProduct } from '../components/Layout'

export const Contact: FC<{ navProducts?: NavProduct[] }> = ({ navProducts = [] }) => {
  return (
    <Layout
      title="Liên Hệ - Kết Nối Từ Đất | HLA FreshFarm"
      description="Liên hệ với HLA FreshFarm - Hợp tác nông nghiệp bền vững, sản phẩm Vetiver nguyên chất. Chúng tôi luôn sẵn sàng lắng nghe và đồng hành cùng bạn."
      activePath="/contact"
      navProducts={navProducts}
    >
      {/* Hero */}
      <section class="gradient-bg text-white py-20">
        <div class="container mx-auto px-4 text-center max-w-3xl">
          <div class="badge-green mb-6"><i class="fas fa-handshake mr-2"></i>Kết nối từ đất</div>
          <h1 class="text-4xl md:text-5xl font-black heading-font mb-6">Bắt Đầu Từ Sự Chân Thành</h1>
          <p class="text-xl text-gray-200">
            Ở HLA FreshFarm, chúng tôi tin rằng mọi mối quan hệ bền vững đều bắt đầu từ một cuộc trò chuyện tử tế.
          </p>
        </div>
      </section>

      {/* Intro + form */}
      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-6xl">
          <div class="grid md:grid-cols-2 gap-12">
            <div>
              <h2 class="text-2xl font-bold heading-font mb-6" style="color:#5a4a3a;">Nếu bạn đang tìm:</h2>
              <ul class="space-y-3 mb-8 text-gray-700">
                <li><i class="fas fa-check text-green-600 mr-2"></i>Sản phẩm tự nhiên, an lành</li>
                <li><i class="fas fa-check text-green-600 mr-2"></i>Đối tác nông nghiệp bền vững</li>
                <li><i class="fas fa-check text-green-600 mr-2"></i>Hiểu thêm về Vetiver & Quảng Bình</li>
              </ul>
              <p class="text-lg font-semibold mb-10" style="color:#5a4a3a;">
                👉 Chúng tôi luôn sẵn sàng lắng nghe.
              </p>

              <h2 class="text-2xl font-bold heading-font mb-6" style="color:#5a4a3a;">Lời Mời Đồng Hành</h2>
              <p class="mb-2 text-gray-700">Nếu bạn:</p>
              <ul class="space-y-3 mb-8 text-gray-700">
                <li><i class="fas fa-check text-green-600 mr-2"></i>Tin vào sản phẩm tự nhiên</li>
                <li><i class="fas fa-check text-green-600 mr-2"></i>Quan tâm đến môi trường</li>
                <li><i class="fas fa-check text-green-600 mr-2"></i>Mong muốn tạo ra giá trị bền vững</li>
              </ul>
              <p class="text-lg font-semibold" style="color:#5a4a3a;">👉 Chúng tôi rất mong được kết nối cùng bạn.</p>

              <div class="mt-10 space-y-4">
                <div class="contact-card flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <i class="fas fa-map-marker-alt text-2xl text-green-600"></i>
                  <span>{SITE_ADDRESS}</span>
                </div>
                <div class="contact-card flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <i class="fas fa-phone text-2xl text-green-600"></i>
                  <a href={SITE_PHONE_LINK} class="font-semibold">{SITE_PHONE}</a>
                </div>
                <div class="contact-card flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <i class="fas fa-envelope text-2xl text-green-600"></i>
                  <a href={`mailto:${SITE_EMAIL}`} class="font-semibold">{SITE_EMAIL}</a>
                </div>
                <div class="contact-card flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                  <i class="fas fa-clock text-2xl text-green-600"></i>
                  <span>7:00 - 20:00 (Thứ 2 - Chủ nhật)</span>
                </div>
              </div>
            </div>

            <div class="bg-gray-50 rounded-2xl p-8">
              <h2 class="text-2xl font-bold heading-font mb-6" style="color:#5a4a3a;">Gửi Lời Nhắn Cho Chúng Tôi</h2>
              <form id="contactForm">
                <input type="text" id="contactWebsiteField" style="position:absolute;left:-9999px;" tabindex="-1" autocomplete="off" />
                <div class="form-group">
                  <label for="contactName">Họ và tên *</label>
                  <input type="text" id="contactName" class="form-input" required />
                </div>
                <div class="form-group">
                  <label for="contactPhone">Số điện thoại</label>
                  <input type="tel" id="contactPhone" class="form-input" />
                </div>
                <div class="form-group">
                  <label for="contactEmail">Email</label>
                  <input type="email" id="contactEmail" class="form-input" />
                </div>
                <div class="form-group">
                  <label for="contactSubject">Chủ đề</label>
                  <input type="text" id="contactSubject" class="form-input" placeholder="Hợp tác, đặt hàng, góp ý..." />
                </div>
                <div class="form-group">
                  <label for="contactMessage">Lời nhắn *</label>
                  <textarea id="contactMessage" class="form-input" rows={5} required></textarea>
                </div>
                <button type="submit" class="btn-submit w-full">
                  <i class="fas fa-paper-plane mr-2"></i>Gửi Liên Hệ
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Toast messages (shared component markup, minimal) */}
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
