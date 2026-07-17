import type { FC } from 'hono/jsx'
import { Layout } from '../components/Layout'
import type { NavProduct } from '../components/Layout'

export const Privacy: FC<{ navProducts?: NavProduct[] }> = ({ navProducts = [] }) => {
  return (
    <Layout
      title="Chính Sách Bảo Mật | HLA FreshFarm"
      description="Chính sách bảo mật thông tin khách hàng của HLA FreshFarm - Cam kết bảo vệ quyền riêng tư và dữ liệu cá nhân."
      activePath="/chinh-sach-bao-mat"
      navProducts={navProducts}
    >
      <section class="gradient-bg text-white py-16">
        <div class="container mx-auto px-4 text-center max-w-3xl">
          <div class="badge-green mb-6"><i class="fas fa-shield-alt mr-2"></i>Chính Sách</div>
          <h1 class="text-4xl font-black heading-font mb-4">Chính Sách Bảo Mật</h1>
        </div>
      </section>

      <section class="section-padding bg-white">
        <div class="container mx-auto px-4 max-w-3xl text-gray-700 leading-relaxed space-y-6">
          <p>
            Chào mừng bạn đến với <strong>HLA FreshFarm</strong> (hlafreshfarm.com). Chúng tôi hiểu rằng quyền riêng tư và bảo mật
            thông tin cá nhân của bạn là vô cùng quan trọng. Chính sách bảo mật này giải thích cách chúng tôi thu thập, sử dụng,
            lưu trữ và bảo vệ thông tin của bạn khi sử dụng website và dịch vụ của chúng tôi.
          </p>

          <h2 class="text-2xl font-bold heading-font mt-8" style="color:#5a4a3a;">1. Thông Tin Chúng Tôi Thu Thập</h2>
          <p>Khi bạn đặt hàng hoặc liên hệ với chúng tôi, chúng tôi có thể thu thập các thông tin sau:</p>
          <ul class="list-disc list-inside space-y-2">
            <li>Họ và tên</li>
            <li>Số điện thoại</li>
            <li>Địa chỉ email (nếu có)</li>
            <li>Địa chỉ giao hàng</li>
            <li>Nội dung ghi chú / lời nhắn bạn gửi cho chúng tôi</li>
          </ul>

          <h2 class="text-2xl font-bold heading-font mt-8" style="color:#5a4a3a;">2. Mục Đích Sử Dụng Thông Tin</h2>
          <ul class="list-disc list-inside space-y-2">
            <li>Xử lý và giao đơn hàng của bạn</li>
            <li>Liên hệ tư vấn, xác nhận đơn hàng</li>
            <li>Cải thiện chất lượng sản phẩm và dịch vụ</li>
            <li>Gửi thông tin ưu đãi (nếu bạn đồng ý)</li>
          </ul>

          <h2 class="text-2xl font-bold heading-font mt-8" style="color:#5a4a3a;">3. Bảo Vệ Thông Tin</h2>
          <p>
            Thông tin của bạn được lưu trữ an toàn trên hệ thống của chúng tôi và chỉ được truy cập bởi những người có quyền hạn
            liên quan đến việc xử lý đơn hàng. Chúng tôi không bán, cho thuê hoặc chia sẻ thông tin cá nhân của bạn cho bên thứ ba
            vì mục đích thương mại.
          </p>

          <h2 class="text-2xl font-bold heading-font mt-8" style="color:#5a4a3a;">4. Quyền Của Bạn</h2>
          <p>
            Bạn có quyền yêu cầu chúng tôi cung cấp, chỉnh sửa hoặc xóa thông tin cá nhân của mình bất cứ lúc nào bằng cách liên hệ
            qua email <a href="mailto:info@hlafreshfarm.com" class="text-green-600 font-semibold">info@hlafreshfarm.com</a>.
          </p>

          <h2 class="text-2xl font-bold heading-font mt-8" style="color:#5a4a3a;">5. Cam Kết Của Chúng Tôi</h2>
          <p>
            HLA FreshFarm cam kết luôn đặt quyền riêng tư và bảo mật thông tin của khách hàng lên hàng đầu. Chúng tôi không ngừng
            cải thiện các biện pháp bảo mật để bảo vệ thông tin của bạn một cách tốt nhất.
          </p>
          <p class="quote-large">"Sự tin tưởng của bạn là tài sản quý giá nhất của chúng tôi"</p>
        </div>
      </section>
    </Layout>
  )
}
