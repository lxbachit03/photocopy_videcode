import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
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
  'Menu/Thực đơn',
  'Bao thư',
  'Thiệp mời',
  'Nhãn dán',
  'Giấy khen',
  'Catalogue',
]

const navLinks = [
  'Trang chủ',
  'Sản phẩm',
  'Bảng giá',
  'Liên hệ',
]

const megaTabs = [
  {
    id: 'van-phong',
    label: 'VĂN PHÒNG',
    accent: 'text-[#4e937a]',
    heroTitle: 'Menu/Thực đơn',
    heroDescription: 'Mẫu menu chỉn chu, dễ đọc, phù hợp quán ăn, cafe và nhà hàng.',
    heroPrice: 'Từ 18.000đ / bộ',
    heroImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCh-897rP3zIMB3bhJJHNsmbc7-fwRDBmtw-4aAPP4j7kjGv8xyQeP04RpDEoBY16CU6yHecikOSG8ltHAEd54dtDvlOHN2Ss2d1omoB8QE_60MT9a1F-OCKJmyZ6ZkVd0NnxTlFW1iB2TkLL3jcOh-YCyrC3vYHKIe3tLXABRxPEXrhXx-j66dhFj9b3CXArzzv1Ea9sq9BL88TifKGJujvtrEo7j7eSTfQs8Jwr5i2PRNOLhOuyXEBvonSrHczcYIpPdBGENpvxrv',
    columns: [
      {
        title: 'Menu/Thực đơn',
        items: ['Menu nhựa', 'Menu bìa cứng', 'Menu gấp 3', 'Menu để bàn'],
      },
      {
        title: 'Bao thư',
        items: ['Bao thư A6', 'Bao thư A5', 'Bao thư A4', 'Bao thư cửa sổ'],
      },
      {
        title: 'Giấy khen',
        items: ['Giấy khen trường học', 'Giấy chứng nhận', 'Bằng vinh danh'],
      },
    ],
  },
  {
    id: 'su-kien',
    label: 'SỰ KIỆN',
    accent: 'text-[#ff6b4a]',
    heroTitle: 'Thiệp mời',
    heroDescription: 'Thiệp mời cho khai trương, sinh nhật, hội nghị và đám cưới.',
    heroPrice: 'Từ 12.000đ / bộ',
    heroImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDP4lOxrHqg8jYaikiivojMfDiwkx359sPK9eKhyEsiFbW4QFOllbZEsWM1qmZR5kT8Gz1YyoacAMcW5tXCpYH1ieB8V1_Wa-wKHZEPLgTIGHaoCYkzou-UxAvLRPLr-7rlxD96yLK1viEmhorVMtNblrJiAlMVIjevVv2Y5oBdRfR3yYEbuvXodBhWgzqfT0T-O03-hpZMq9o6P9-Bom-Ec9NAg9f4OcGlMCO4WSJjIBHWcqMqNHAyu-X0Vp_xPzXK4gzb5A2H6Qp-',
    columns: [
      {
        title: 'Thiệp mời',
        items: ['Thiệp cưới', 'Thiệp sự kiện', 'Thiệp khai trương', 'Thiệp VIP ép kim'],
      },
      {
        title: 'Menu/Thực đơn',
        items: ['Menu tiệc cưới', 'Menu bàn tiệc', 'Menu mini để bàn'],
      },
      {
        title: 'Giấy khen',
        items: ['Chứng nhận sự kiện', 'Bảng vinh danh', 'Giấy cảm ơn'],
      },
    ],
  },
  {
    id: 'bao-bi',
    label: 'BAO BÌ',
    accent: 'text-[#5a7be7]',
    heroTitle: 'Nhãn dán',
    heroDescription: 'Tem nhãn cho hộp, chai lọ, sản phẩm thủ công và ngành thực phẩm.',
    heroPrice: 'Từ 85đ / tem',
    heroImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD1WMMQrRb8nLhbq6qNcvhWRbvHMbCv6yFe-Szh8wvKKRS48a-M3z7lhyC3dS5hEYpuh1p9nF1dJiYxLS-ui0rf9HfaqHY2IkEbjjGa6kO4a82aTPBdNUPCaGohTMtjqRo0Qwum7eIF7a8wRM6OnQV4tBANjcMc5lYaX_-7vyd7Sihg4Tl2rSXg9M-nZPWQ54yxh-b4r_fmkvLmNeP9zVFc9XuiioAv0VLzun7mmBhvpS6cR_AVwc2zPiXOEPg_ipKhg4LehhDgHsth',
    columns: [
      {
        title: 'Nhãn dán',
        items: ['Decal giấy', 'Decal nhựa', 'Tem trong suốt', 'Tem bạc'],
      },
      {
        title: 'Catalogue',
        items: ['Catalogue khâu kim', 'Catalogue dán gáy', 'Brochure giới thiệu'],
      },
      {
        title: 'Bao thư',
        items: ['Bao thư thương hiệu', 'Bao thư kraft', 'Bao thư in logo'],
      },
    ],
  },
  {
    id: 'tai-lieu',
    label: 'TÀI LIỆU',
    accent: 'text-[#a25fd0]',
    heroTitle: 'Catalogue',
    heroDescription: 'Tài liệu giới thiệu sản phẩm, hồ sơ năng lực và ấn phẩm bán hàng.',
    heroPrice: 'Từ 25.000đ / cuốn',
    heroImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBk1lcN5F8PPQn-zCRX-YQuzbtNhxRk_3eNiE6I4F4g8MpbMf3qRLD_LCDbJiNcIMEigBxAdXrPkYP-aQeHW5BPO7-FFjtWpIco-NNaI59dibFO-_ziTZWNh7rsoWoabuV619WF0sZkqcD8KX7wBqxxej0zwCTBjFA218mdLF04hKXq1TvGZoVwxVNbwsvUCcpckpppTtZULhK_yqGR6UalK_OEDdPrSiOQoOVRNrIh-xPLL0mDsZCDSvGp2KSetVF-qtiwcetQdo6d',
    columns: [
      {
        title: 'Catalogue',
        items: ['Catalogue tiêu chuẩn', 'Catalogue cao cấp', 'Hồ sơ năng lực', 'Profile công ty'],
      },
      {
        title: 'Giấy khen',
        items: ['Bằng khen nội bộ', 'Chứng nhận đào tạo', 'Giấy xác nhận'],
      },
      {
        title: 'Menu/Thực đơn',
        items: ['Menu file rời', 'Menu đóng gáy xoắn', 'Menu cán mờ'],
      },
    ],
  },
  {
    id: 'in-nhanh',
    label: 'IN NHANH',
    accent: 'text-[#111827]',
    heroTitle: 'Dịch vụ lấy ngay',
    heroDescription: 'Nhận file, tư vấn quy cách và in nhanh trong ngày với số lượng linh hoạt.',
    heroPrice: 'Hỗ trợ báo giá trong 15 phút',
    heroImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDnhrQHvWs9s84jZoRT3mZAGTxRFBT5iN9x_Pr4SiaXEYML489hU4eaf5vkb4Fd-ajOEhKP3HnP-uShYgo6m2yFBZN0jFEMWDA-XsJoyJbYz-mHPuhjEJBl2A6s_zoX2Hs0EcNOUR8pnHV6NMNYZVNECZ1sI8ErBTbf8is4tw5e0nxBXmAavfl5dcF5RL6BkPLQZjckteoGsV6R5MWPZrXj3t7Sx2Wh7emkD1LTYx6UTgqVrSwqCbi94NpQMi7jh4MhoHeLRR3_wpCA',
    columns: [
      {
        title: 'Menu/Thực đơn',
        items: ['Menu lấy ngay', 'Menu quán cafe', 'Menu ép plastic'],
      },
      {
        title: 'Thiệp mời',
        items: ['Thiệp sinh nhật gấp', 'Thiệp hội nghị', 'Thiệp số lượng ít'],
      },
      {
        title: 'Nhãn dán',
        items: ['Tem logo lấy nhanh', 'Sticker cắt lẻ', 'Tem dán hộp'],
      },
    ],
  },
]

const filterTags = ['Tất cả sản phẩm', 'In màu', 'Menu', 'Bao thư']

const products = [
  {
    title: 'In màu',
    description: 'Dịch vụ in màu cho tờ rơi, tài liệu giới thiệu và ấn phẩm cần màu sắc rõ nét, trình bày sạch và lấy nhanh.',
    badges: ['Lấy nhanh', 'Màu sắc rõ nét'],
    tag: 'Phổ biến',
    image: '/images/product-images/in-mau/sadec1.jpg',
  },
  {
    title: 'Menu/Thực đơn',
    description: 'Menu cho quán ăn, cafe và nhà hàng với bố cục dễ đọc, hình ảnh nổi bật và nhiều lựa chọn hoàn thiện bề mặt.',
    badges: ['Quán ăn', 'Dễ đọc'],
    tag: 'Nổi bật',
    image: '/images/product-images/menu/yagami1.jpg',
  },
  {
    title: 'Bao thư',
    description: 'Bao thư in logo và thông tin thương hiệu cho nhu cầu gửi hồ sơ, chứng từ hoặc bộ nhận diện văn phòng chuyên nghiệp.',
    badges: ['In logo', 'Nhiều kích thước'],
    tag: 'Doanh nghiệp',
    image: '/images/product-images/thiep/1.jpg',
  },
]

function HomePage() {
  const [activeMegaTab, setActiveMegaTab] = useState(megaTabs[0].id)
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false)
  const currentMegaTab = megaTabs.find((tab) => tab.id === activeMegaTab) ?? megaTabs[0]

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
                  className={`text-sm transition-colors hover:text-[#0f5fcc] ${item === 'Sản phẩm' ? 'border-b-2 border-[#0f5fcc] pb-1 font-bold text-[#0f5fcc]' : 'font-medium'}`}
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
                  aria-label="Tìm sản phẩm in ấn"
                  className="form-input w-full border-none bg-transparent text-sm text-text-main placeholder:text-text-muted focus:ring-0"
                  defaultValue=""
                  placeholder="Tìm sản phẩm in ấn..."
                />
              </div>
            </label>
            <a
              className="flex h-10 min-w-[120px] cursor-pointer items-center justify-center rounded-lg bg-[#0f5fcc] px-4 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#0c4faa]"
              href="mailto:photohoangdung1974@gmail.com?subject=Yeu%20cau%20bao%20gia"
            >
              <span>Nhận báo giá</span>
            </a>
            <a
              aria-label="Chat Zalo với Photocopy Hoàng Dung"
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

      <section
        className="relative hidden border-b border-[var(--card-border)] bg-white lg:block"
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setIsMegaMenuOpen(false)
          }
        }}
        onFocusCapture={() => setIsMegaMenuOpen(true)}
        onMouseEnter={() => setIsMegaMenuOpen(true)}
        onMouseLeave={() => setIsMegaMenuOpen(false)}
      >
        <div className="mx-auto w-full max-w-[1880px] px-8 2xl:px-12">
          <div className="flex items-center">
            <div className="flex flex-1 items-center justify-start gap-6 px-10 xl:gap-10 2xl:justify-center">
              {megaTabs.map((tab) => (
                <button
                  aria-pressed={tab.id === currentMegaTab.id}
                  className={`cursor-pointer px-4 py-6 text-[15px] font-extrabold tracking-wide transition-colors ${
                    tab.id === currentMegaTab.id
                      ? tab.accent
                      : 'text-text-main hover:text-[#0f5fcc]'
                  }`}
                  key={tab.id}
                  onMouseEnter={() => {
                    setActiveMegaTab(tab.id)
                    setIsMegaMenuOpen(true)
                  }}
                  onFocus={() => {
                    setActiveMegaTab(tab.id)
                    setIsMegaMenuOpen(true)
                  }}
                  type="button"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`absolute left-0 right-0 top-full z-40 border-t border-[var(--card-border)] bg-white transition-all duration-200 ${
              isMegaMenuOpen
                ? 'visible translate-y-0 opacity-100'
                : 'invisible pointer-events-none -translate-y-2 opacity-0'
            }`}
          >
            <div className="mx-auto w-full max-w-[1880px] px-8 2xl:px-12">
              <div className="mx-auto bg-white px-8 py-5 shadow-[0_16px_36px_rgba(45,52,54,0.08)] xl:px-10 2xl:max-w-[1820px] 2xl:px-12">
                <div className="grid grid-cols-[260px_1fr] gap-8 xl:grid-cols-[300px_1fr] xl:gap-10 2xl:grid-cols-[340px_1fr]">
                  <div className="flex flex-col">
                    <img
                      alt={currentMegaTab.heroTitle}
                      className="aspect-square w-full rounded-[20px] object-cover"
                      src={currentMegaTab.heroImage}
                    />
                    <div className="px-3 pb-1 pt-4 text-center xl:px-4">
                      <h2 className="text-[14px] font-extrabold uppercase tracking-tight text-[#4e937a] xl:text-[16px]">
                        {currentMegaTab.heroTitle}
                      </h2>
                      <p className="mt-2 text-[13px] italic text-[#87919c] xl:text-[14px]">
                        {currentMegaTab.heroDescription}
                      </p>
                      <p className="mt-2 text-[14px] italic text-[#4e937a] xl:text-[16px]">
                        {currentMegaTab.heroPrice}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-6 pt-4 xl:gap-8 xl:pt-6 2xl:gap-10">
                    {currentMegaTab.columns.map((column) => (
                      <div key={column.title}>
                        <h3 className="mb-3 text-[14px] font-extrabold text-[#4e937a] xl:text-[15px]">
                          {column.title}
                        </h3>
                        <ul className="space-y-3 text-[13px] leading-tight text-[#4b5563] xl:text-[14px]">
                          {column.items.map((item) => (
                            <li key={item}>
                              <a
                                className="transition-colors hover:text-[#0f5fcc]"
                                href="#products"
                              >
                                {item}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto flex max-w-[1440px] flex-col gap-6 p-4 md:p-8 lg:flex-row lg:p-10">
        <aside className="w-full shrink-0 flex-col gap-6 lg:flex lg:w-72">
          <div className="rounded-2xl border border-white/50 bg-sidebar-bg p-6 shadow-sm">
            <div className="mb-6 flex flex-col">
              <h2 className="text-xl font-extrabold text-text-main">Danh Mục Sản Phẩm</h2>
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
              <h2 className="mb-2 text-lg font-bold">Ưu đãi hôm nay</h2>
              <p className="mb-4 text-sm text-text-main/80">
                Giảm ngay 15% cho khách hàng mới đặt in lần đầu và hỗ trợ tư vấn nhanh qua Zalo.
              </p>
              <a
                className="inline-flex rounded-lg bg-white px-4 py-2 text-xs font-bold text-text-main transition-shadow hover:shadow-md"
                href="https://zalo.me/0983959195"
                rel="noreferrer"
                target="_blank"
              >
                Khám phá ngay
              </a>
            </div>
            <div className="absolute -bottom-4 -right-4 opacity-20 transition-transform group-hover:scale-110">
              <span className="material-symbols-outlined text-[100px]">auto_awesome</span>
            </div>
          </div>
        </aside>

        <div className="flex flex-1 flex-col" id="products">
          <div className="mb-4 flex flex-wrap items-center gap-2 px-2">
            <a className="text-sm font-medium text-text-muted hover:text-[#0f5fcc]" href="#">
              Trang chủ
            </a>
            <span className="material-symbols-outlined text-[16px] text-text-muted">chevron_right</span>
            <a className="text-sm font-medium text-text-muted hover:text-[#0f5fcc]" href="#">
              Sản phẩm
            </a>
            <span className="material-symbols-outlined text-[16px] text-text-muted">chevron_right</span>
            <span className="text-sm font-bold text-text-main">Sản phẩm nổi bật</span>
          </div>

          <div className="mb-8 flex flex-col justify-between px-2 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-extrabold leading-tight text-text-main">
                Ấn phẩm nổi bật
              </h1>
              <p className="mt-2 max-w-2xl text-text-muted">
                Chọn nhanh các mẫu in màu, menu và bao thư đang được khách hàng đặt nhiều để tham
                khảo chất liệu, phong cách trình bày và nhu cầu sử dụng thực tế.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 px-2 pb-6">
            {filterTags.map((item, index) => (
              <button
                aria-label={index === 0 ? 'Lọc tất cả sản phẩm' : `Lọc theo ${item}`}
                className={`flex h-10 shrink-0 items-center justify-center gap-x-2 rounded-lg px-4 ${
                  index === 0
                    ? 'bg-[#0f5fcc] px-6 font-bold text-white shadow-sm transition-all hover:bg-[#0c4faa]'
                    : 'border border-[var(--card-border)] bg-white hover:border-primary'
                }`}
                key={item}
                type="button"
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
                      <span className="rounded-lg bg-promo-tag px-2.5 py-1.5 text-[10px] font-bold uppercase text-[#3a2b16] shadow-sm">
                        {product.tag}
                      </span>
                    </div>
                  ) : null}
                </div>
                <div className="flex flex-col gap-3 p-5">
                  <h2 className="text-lg font-bold text-text-main">{product.title}</h2>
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
                      className="flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0f5fcc] text-sm font-extrabold text-white transition-all hover:bg-[#0c4faa]"
                      href="https://zalo.me/0983959195"
                      rel="noreferrer"
                      target="_blank"
                    >
                      <span className="material-symbols-outlined text-[18px]">chat</span>
                      Tư vấn qua Zalo
                    </a>
                    <Link
                      className="flex h-11 w-full items-center justify-center rounded-lg border-2 border-[#0f5fcc]/30 text-sm font-bold text-text-main transition-colors hover:bg-[#0f5fcc]/8"
                      to="/san-pham/danh-thiep"
                    >
                      Xem chi tiết
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 flex items-center justify-center gap-2 px-2 py-6">
            <button
              aria-label="Trang trước"
              className="flex size-10 items-center justify-center rounded-lg border border-[var(--card-border)] bg-white transition-colors hover:border-primary"
              type="button"
            >
              <span className="material-symbols-outlined text-[20px]">chevron_left</span>
            </button>
            <button
              aria-label="Trang 1"
              className="flex size-10 items-center justify-center rounded-lg bg-[#0f5fcc] font-extrabold text-white shadow-sm"
              type="button"
            >
              1
            </button>
            <button
              aria-label="Trang 2"
              className="flex size-10 items-center justify-center rounded-lg border border-[var(--card-border)] bg-white transition-colors hover:border-primary"
              type="button"
            >
              2
            </button>
            <button
              aria-label="Trang 3"
              className="flex size-10 items-center justify-center rounded-lg border border-[var(--card-border)] bg-white transition-colors hover:border-primary"
              type="button"
            >
              3
            </button>
            <span className="px-2">...</span>
            <button
              aria-label="Trang 12"
              className="flex size-10 items-center justify-center rounded-lg border border-[var(--card-border)] bg-white transition-colors hover:border-primary"
              type="button"
            >
              12
            </button>
            <button
              aria-label="Trang sau"
              className="flex size-10 items-center justify-center rounded-lg border border-[var(--card-border)] bg-white transition-colors hover:border-primary"
              type="button"
            >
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
            <h3 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-text-main">
              Sản phẩm chính
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-text-muted">
              <li><span>In menu/thực đơn</span></li>
              <li><span>In bao thư</span></li>
              <li><span>In thiệp mời</span></li>
              <li><span>In nhãn dán</span></li>
              <li><span>In giấy khen</span></li>
              <li><span>In catalogue</span></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-text-main">
              Khách hàng
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-text-muted">
              <li><span>Chính sách vận chuyển</span></li>
              <li><span>Hướng dẫn file thiết kế</span></li>
              <li><span>Thanh toán linh hoạt</span></li>
              <li><span>Giải đáp thắc mắc</span></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-text-main">
              Liên hệ ngay
            </h3>
            <ul className="flex flex-col gap-4 text-sm text-text-muted">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[20px] text-[#0f5fcc]">local_shipping</span>
                <span>Nhận in và giao hàng toàn quốc</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-[#0f5fcc]">call</span>
                <span className="font-bold text-text-main">0983 959 195</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-[#0f5fcc]">mail</span>
                <span>photohoangdung1974@gmail.com</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-[#0f5fcc]">schedule</span>
                <span>7:00 - 18:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-[1440px] flex-col items-center justify-between gap-4 border-t border-[var(--card-border)] pt-8 text-xs text-text-muted md:flex-row">
          <p>© 2024 Photocopy Hoàng Dung. Thiết kế giao diện catalog cho dịch vụ in ấn.</p>
          <div className="flex gap-6">
            <a className="hover:text-[#0f5fcc]" href="https://zalo.me/0983959195">Zalo</a>
            <a className="hover:text-[#0f5fcc]" href="tel:0983959195">Điện thoại</a>
            <a className="hover:text-[#0f5fcc]" href="mailto:photohoangdung1974@gmail.com">Email</a>
          </div>
        </div>
      </footer>
    </>
  )
}
