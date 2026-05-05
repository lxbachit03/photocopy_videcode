import { createFileRoute } from '@tanstack/react-router'
import { buildMeta } from '../lib/seo'

export const Route = createFileRoute('/')({
  head: () =>
    buildMeta({
      title: 'Photocopy Hoàng Dung',
      description:
        'Photocopy Hoàng Dung nhận photocopy tài liệu, in name card, tờ rơi, menu, catalogue, decal tem nhãn và gia công sau in với hỗ trợ báo giá nhanh, giao hàng toàn quốc.',
      path: '/',
    }),
  component: HomePage,
})

const categoryLinks = [
  'Danh thiếp cao cấp',
  'Tờ rơi & Brochure',
  'Bao bì & Hộp giấy',
  'Sticker & Decal',
  'Túi giấy',
  'Catalogue & Sách',
]

const navLinks = [
  'Trang chủ',
  'Sản phẩm',
  'Bảng giá',
  'Liên hệ',
]

const filterTags = ['Tất cả sản phẩm', 'Cán mờ', 'Ép kim', 'Giấy mỹ thuật']

const products = [
  {
    title: 'Danh thiếp cán mờ 2 mặt',
    description: 'Giấy Couche 300gsm cao cấp, bề mặt mịn và phù hợp cho đội ngũ bán hàng, văn phòng, showroom.',
    badges: ['Couche 300', 'Cán mờ'],
    tag: 'Bán chạy',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCh-897rP3zIMB3bhJJHNsmbc7-fwRDBmtw-4aAPP4j7kjGv8xyQeP04RpDEoBY16CU6yHecikOSG8ltHAEd54dtDvlOHN2Ss2d1omoB8QE_60MT9a1F-OCKJmyZ6ZkVd0NnxTlFW1iB2TkLL3jcOh-YCyrC3vYHKIe3tLXABRxPEXrhXx-j66dhFj9b3CXArzzv1Ea9sq9BL88TifKGJujvtrEo7j7eSTfQs8Jwr5i2PRNOLhOuyXEBvonSrHczcYIpPdBGENpvxrv',
  },
  {
    title: 'Danh thiếp ép kim',
    description: 'Phù hợp cho thương hiệu cần cảm giác sang hơn với bề mặt mỹ thuật và chi tiết ép kim tinh xảo.',
    badges: ['Mỹ thuật', 'Ép kim'],
    tag: 'Cao cấp',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDP4lOxrHqg8jYaikiivojMfDiwkx359sPK9eKhyEsiFbW4QFOllbZEsWM1qmZR5kT8Gz1YyoacAMcW5tXCpYH1ieB8V1_Wa-wKHZEPLgTIGHaoCYkzou-UxAvLRPLr-7rlxD96yLK1viEmhorVMtNblrJiAlMVIjevVv2Y5oBdRfR3yYEbuvXodBhWgzqfT0T-O03-hpZMq9o6P9-Bom-Ec9NAg9f4OcGlMCO4WSJjIBHWcqMqNHAyu-X0Vp_xPzXK4gzb5A2H6Qp-',
  },
  {
    title: 'Danh thiếp phủ UV',
    description: 'Tạo điểm nhấn sáng bóng trên logo hoặc họa tiết để card visit nổi bật hơn khi trao tay.',
    badges: ['UV định hình', 'Mỹ thuật'],
    tag: 'Mới',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD1WMMQrRb8nLhbq6qNcvhWRbvHMbCv6yFe-Szh8wvKKRS48a-M3z7lhyC3dS5hEYpuh1p9nF1dJiYxLS-ui0rf9HfaqHY2IkEbjjGa6kO4a82aTPBdNUPCaGohTMtjqRo0Qwum7eIF7a8wRM6OnQV4tBANjcMc5lYaX_-7vyd7Sihg4Tl2rSXg9M-nZPWQ54yxh-b4r_fmkvLmNeP9zVFc9XuiioAv0VLzun7mmBhvpS6cR_AVwc2zPiXOEPg_ipKhg4LehhDgHsth',
  },
  {
    title: 'Danh thiếp giấy Kraft',
    description: 'Phong cách mộc, gần gũi, phù hợp cho cửa hàng thủ công, quán cafe hoặc sản phẩm handmade.',
    badges: ['Kraft', 'Eco-friendly'],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDnhrQHvWs9s84jZoRT3mZAGTxRFBT5iN9x_Pr4SiaXEYML489hU4eaf5vkb4Fd-ajOEhKP3HnP-uShYgo6m2yFBZN0jFEMWDA-XsJoyJbYz-mHPuhjEJBl2A6s_zoX2Hs0EcNOUR8pnHV6NMNYZVNECZ1sI8ErBTbf8is4tw5e0nxBXmAavfl5dcF5RL6BkPLQZjckteoGsV6R5MWPZrXj3t7Sx2Wh7emkD1LTYx6UTgqVrSwqCbi94NpQMi7jh4MhoHeLRR3_wpCA',
  },
  {
    title: 'Danh thiếp nhựa trong',
    description: 'Card PVC trong suốt, bền và chống nước, dành cho thương hiệu cần hình ảnh khác biệt.',
    badges: ['Nhựa PVC', 'Chống nước'],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCV6mnnwEsHXHGEhpCf9Q8K2Ej7V9-fPhPQG7iub3BqLOH04YtUT5kiK8I5pxyw2yumg7DVK_lpr8zwDHMIdkoOrHE_hW_ogYQwYh7o0bc9dH75pD4Mr5q-rF97SoMRMo3b0cMQaJLqoFphkjcaDseb2xcxSNudyadHHLdCUReqT1ditdoDMIv07QCQjnuWBpq9tzcham-ci_1LwI2Q-qlhnydZTtOgFUAkI8K8y5S1icIUNafntc5bfkyK3E8ycbr_zYiSm7jzRYce',
  },
  {
    title: 'Danh thiếp dập nổi',
    description: 'Hiệu ứng bề mặt nổi tạo cảm giác cao cấp hơn khi cầm thực tế và tăng độ nhận diện thương hiệu.',
    badges: ['Dập nổi', '3D Effect'],
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBk1lcN5F8PPQn-zCRX-YQuzbtNhxRk_3eNiE6I4F4g8MpbMf3qRLD_LCDbJiNcIMEigBxAdXrPkYP-aQeHW5BPO7-FFjtWpIco-NNaI59dibFO-_ziTZWNh7rsoWoabuV619WF0sZkqcD8KX7wBqxxej0zwCTBjFA218mdLF04hKXq1TvGZoVwxVNbwsvUCcpckpppTtZULhK_yqGR6UalK_OEDdPrSiOQoOVRNrIh-xPLL0mDsZCDSvGp2KSetVF-qtiwcetQdo6d',
  },
]

function HomePage() {
  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-[var(--card-border)] bg-white/90 px-4 py-3 backdrop-blur-md md:px-10 lg:px-20">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-4 text-text-main">
              <img
                alt="Logo Photocopy Hoàng Dung"
                className="h-12 w-auto object-contain"
                src="/images/logo.svg"
              />
            </div>
            <nav className="hidden items-center gap-8 lg:flex">
              {navLinks.map((item) => (
                <a
                  className={`text-sm transition-colors hover:text-primary ${item === 'Sản phẩm' ? 'border-b-2 border-primary pb-1 font-bold text-primary' : 'font-medium'}`}
                  href={item === 'Liên hệ' ? '#contact' : '#'}
                  key={item}
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>
          <div className="flex flex-1 items-center justify-end gap-4">
            <label className="hidden h-10 min-w-40 max-w-64 flex-col md:flex">
              <div className="flex h-full w-full flex-1 items-stretch rounded-lg border border-[var(--card-border)] bg-white">
                <div className="flex items-center justify-center pl-4 text-text-muted">
                  <span className="material-symbols-outlined text-[20px]">search</span>
                </div>
                <input
                  className="form-input w-full border-none bg-transparent text-sm text-text-main placeholder:text-text-muted focus:ring-0"
                  placeholder="Tìm sản phẩm in ấn..."
                  value=""
                />
              </div>
            </label>
            <button className="flex h-10 min-w-[120px] cursor-pointer items-center justify-center rounded-lg bg-primary px-4 text-sm font-bold text-text-main shadow-sm transition-all hover:brightness-105">
              <span>Nhận báo giá</span>
            </button>
            <a
              className="flex size-10 items-center justify-center rounded-full border border-[var(--card-border)] bg-white text-text-main"
              href="https://zalo.me/0983959195"
              rel="noreferrer"
              target="_blank"
            >
              <span className="material-symbols-outlined text-[20px]">chat</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-[1440px] flex-col gap-6 p-4 md:p-8 lg:flex-row lg:p-10">
        <aside className="w-full shrink-0 flex-col gap-6 lg:flex lg:w-72">
          <div className="rounded-2xl border border-white/50 bg-sidebar-bg p-6 shadow-sm">
            <div className="mb-6 flex flex-col">
              <h1 className="text-xl font-extrabold text-text-main">Danh Mục Sản Phẩm</h1>
              <div className="mt-2 h-1 w-10 rounded-full bg-primary"></div>
            </div>
            <div className="flex flex-col gap-1.5">
              {categoryLinks.map((item, index) => (
                <a className={index === 0 ? 'sidebar-active' : 'sidebar-item'} href="#products" key={item}>
                  <span className="material-symbols-outlined text-[20px] text-text-muted">
                    {index === 0
                      ? 'credit_card'
                      : index === 1
                        ? 'description'
                        : index === 2
                          ? 'inventory_2'
                          : index === 3
                            ? 'label'
                            : index === 4
                              ? 'shopping_bag'
                              : 'menu_book'}
                  </span>
                  <p className="text-sm font-medium">{item}</p>
                </a>
              ))}
            </div>
          </div>

          <div className="group relative overflow-hidden rounded-2xl border border-white/20 bg-promo-tag p-6 text-text-main shadow-sm">
            <div className="relative z-10">
              <h3 className="mb-2 text-lg font-bold">Ưu đãi hôm nay</h3>
              <p className="mb-4 text-sm text-text-main/80">
                Giảm ngay 15% cho khách hàng mới đặt in lần đầu và hỗ trợ tư vấn nhanh qua Zalo.
              </p>
              <button className="rounded-lg bg-white px-4 py-2 text-xs font-bold text-text-main transition-shadow hover:shadow-md">
                Khám phá ngay
              </button>
            </div>
            <div className="absolute -bottom-4 -right-4 opacity-20 transition-transform group-hover:scale-110">
              <span className="material-symbols-outlined text-[100px]">auto_awesome</span>
            </div>
          </div>
        </aside>

        <div className="flex flex-1 flex-col" id="products">
          <div className="mb-4 flex flex-wrap items-center gap-2 px-2">
            <a className="text-sm font-medium text-text-muted hover:text-primary" href="#">
              Trang chủ
            </a>
            <span className="material-symbols-outlined text-[16px] text-text-muted">chevron_right</span>
            <a className="text-sm font-medium text-text-muted hover:text-primary" href="#">
              Sản phẩm
            </a>
            <span className="material-symbols-outlined text-[16px] text-text-muted">chevron_right</span>
            <span className="text-sm font-bold text-text-main">Danh thiếp</span>
          </div>

          <div className="mb-8 flex flex-col justify-between px-2 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-extrabold leading-tight text-text-main">
                Danh thiếp & Card Visit
              </h1>
              <p className="mt-2 max-w-2xl text-text-muted">
                Dịch vụ in danh thiếp chuyên nghiệp cho doanh nghiệp, cửa hàng và cá nhân cần sản
                phẩm đẹp, rõ thông tin và dễ tạo ấn tượng khi gặp khách hàng.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 px-2 pb-6">
            {filterTags.map((item, index) => (
              <button
                className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg px-4 ${
                  index === 0
                    ? 'bg-primary px-6 font-bold text-text-main shadow-sm transition-all hover:brightness-105'
                    : 'border border-[var(--card-border)] bg-white hover:border-primary'
                }`}
                key={item}
              >
                <p className={`text-sm ${index === 0 ? '' : 'font-medium text-text-main'}`}>{item}</p>
                {index !== 0 ? (
                  <span className="material-symbols-outlined text-[20px] text-text-muted">expand_more</span>
                ) : null}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 px-2 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <div className="product-card overflow-hidden rounded-xl" key={product.title}>
                <div className="relative aspect-[4/3] bg-gray-100">
                  <img
                    alt={product.title}
                    className="h-full w-full object-cover"
                    src={product.image}
                  />
                  {product.tag ? (
                    <div className="absolute right-3 top-3">
                      <span className="rounded-lg bg-promo-tag px-2.5 py-1.5 text-[10px] font-bold uppercase text-text-main shadow-sm">
                        {product.tag}
                      </span>
                    </div>
                  ) : null}
                </div>
                <div className="flex flex-col gap-3 p-5">
                  <h3 className="text-lg font-bold text-text-main">{product.title}</h3>
                  <p className="line-clamp-2 text-sm text-text-muted">{product.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {product.badges.map((badge) => (
                      <span
                        className="rounded-md bg-sidebar-bg px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-text-main"
                        key={badge}
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-col gap-2">
                    <a
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-extrabold text-text-main transition-all hover:brightness-105"
                      href="https://zalo.me/0983959195"
                      rel="noreferrer"
                      target="_blank"
                    >
                      <span className="material-symbols-outlined text-[18px]">chat</span>
                      Tư vấn qua Zalo
                    </a>
                    <button className="h-11 w-full rounded-lg border-2 border-primary/40 text-sm font-bold text-text-main transition-colors hover:bg-primary/10">
                      Xem chi tiết
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex items-center justify-center gap-2 px-2 py-6">
            <button className="flex size-10 items-center justify-center rounded-lg border border-[var(--card-border)] bg-white transition-colors hover:border-primary">
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <button className="flex size-10 items-center justify-center rounded-lg bg-primary font-extrabold text-text-main shadow-sm">
              1
            </button>
            <button className="flex size-10 items-center justify-center rounded-lg border border-[var(--card-border)] bg-white transition-colors hover:border-primary">
              2
            </button>
            <button className="flex size-10 items-center justify-center rounded-lg border border-[var(--card-border)] bg-white transition-colors hover:border-primary">
              3
            </button>
            <span className="px-2">...</span>
            <button className="flex size-10 items-center justify-center rounded-lg border border-[var(--card-border)] bg-white transition-colors hover:border-primary">
              12
            </button>
            <button className="flex size-10 items-center justify-center rounded-lg border border-[var(--card-border)] bg-white transition-colors hover:border-primary">
              <span className="material-symbols-outlined text-[20px]">chevron_right</span>
            </button>
          </div>
        </div>
      </main>

      <footer
        className="footer-section mt-20 border-t border-[var(--card-border)] bg-white px-4 py-16 md:px-10 lg:px-20"
        id="contact"
      >
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <div className="mb-6 flex items-center gap-3">
              <img
                alt="Logo Photocopy Hoàng Dung"
                className="h-12 w-auto object-contain"
                draggable={false}
                src="/images/logo.svg"
              />
            </div>
            <p className="text-sm leading-relaxed text-text-muted">
              Dịch vụ in ấn cho nhu cầu thực tế: danh thiếp, tờ rơi, catalogue, decal tem nhãn và
              nhiều hạng mục khác, hỗ trợ tư vấn nhanh trên toàn quốc.
            </p>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-text-main">
              Sản phẩm chính
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-text-muted">
              <li><span>In Danh Thiếp</span></li>
              <li><span>In Bao Bì & Hộp</span></li>
              <li><span>In Tờ Rơi, Voucher</span></li>
              <li><span>In Catalogue & Sách</span></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-text-main">
              Khách hàng
            </h4>
            <ul className="flex flex-col gap-3 text-sm text-text-muted">
              <li><span>Chính sách vận chuyển</span></li>
              <li><span>Hướng dẫn file thiết kế</span></li>
              <li><span>Thanh toán linh hoạt</span></li>
              <li><span>Giải đáp thắc mắc</span></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-text-main">
              Liên hệ ngay
            </h4>
            <ul className="flex flex-col gap-4 text-sm text-text-muted">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[20px] text-primary">local_shipping</span>
                <span>Nhận in và giao hàng toàn quốc</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-primary">call</span>
                <span className="font-bold text-text-main">0983 959 195</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-primary">mail</span>
                <span>photocopyhoangdung1974@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-primary">schedule</span>
                <span>7:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-[1440px] flex-col items-center justify-between gap-4 border-t border-[var(--card-border)] pt-8 text-xs text-text-muted md:flex-row">
          <p>© 2024 Photocopy Hoàng Dung. Thiết kế giao diện catalog cho dịch vụ in ấn.</p>
          <div className="flex gap-6">
            <a className="hover:text-primary" href="https://zalo.me/0983959195">Zalo</a>
            <a className="hover:text-primary" href="tel:0983959195">Điện thoại</a>
            <a className="hover:text-primary" href="mailto:photocopyhoangdung1974@gmail.com">Email</a>
          </div>
        </div>
      </footer>
    </>
  )
}
