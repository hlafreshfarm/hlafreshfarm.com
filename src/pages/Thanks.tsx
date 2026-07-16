import type { FC } from 'hono/jsx'
import { Layout, SITE_PHONE_LINK, SITE_PHONE } from '../components/Layout'

export const Thanks: FC<{ orderId?: string }> = ({ orderId }) => {
  return (
    <Layout
      title="Đặt Hàng Thành Công | HLA FreshFarm"
      description="Cảm ơn bạn đã đặt hàng tại HLA FreshFarm. Chúng tôi sẽ liên hệ xác nhận đơn hàng sớm nhất."
      activePath="/thanks"
    >
      <section class="section-padding bg-white min-h-[60vh] flex items-center">
        <div class="container mx-auto px-4 max-w-2xl text-center">
          <div class="w-24 h-24 mx-auto mb-6 rounded-full gradient-green flex items-center justify-center">
            <i class="fas fa-check text-5xl text-white"></i>
          </div>
          <h1 class="text-3xl md:text-4xl font-black heading-font mb-4" style="color:#5a4a3a;">Đặt Hàng Thành Công!</h1>
          <p class="text-gray-600 mb-2">Cảm ơn bạn đã tin tưởng và lựa chọn sản phẩm của HLA FreshFarm.</p>
          {orderId ? (
            <p class="text-gray-700 mb-6">
              Mã đơn hàng của bạn: <strong style="color:#66a530;">{orderId}</strong>
            </p>
          ) : null}
          <p class="text-gray-600 mb-8">
            Chúng tôi sẽ liên hệ với bạn trong thời gian sớm nhất để xác nhận đơn hàng. Nếu cần hỗ trợ gấp, vui lòng gọi hotline.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/products" class="gradient-green text-white px-8 py-4 rounded-full font-bold hover:opacity-90 transition">
              <i class="fas fa-shopping-bag mr-2"></i>Tiếp Tục Mua Sắm
            </a>
            <a href={SITE_PHONE_LINK} class="border-2 border-green-600 text-green-600 px-8 py-4 rounded-full font-bold hover:bg-green-600 hover:text-white transition">
              <i class="fas fa-phone-alt mr-2"></i>{SITE_PHONE}
            </a>
          </div>
        </div>
      </section>
    </Layout>
  )
}
