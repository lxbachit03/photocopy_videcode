import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  buildMeta,
  buildOrganizationSchema,
  buildServiceSchema,
  buildWebsiteSchema,
  businessInfo,
} from '../lib/seo'

export const Route = createFileRoute('/')({
  head: () =>
    buildMeta({
      title: 'Photocopy tài liệu, in màu, menu, bao thư và decal tem nhãn toàn quốc',
      description:
        'Photocopy Hoàng Dung nhận photocopy tài liệu, in màu, in menu/thực đơn, bao thư, danh thiếp và decal tem nhãn. Hỗ trợ báo giá nhanh, nhận file online và giao hàng toàn quốc.',
      path: '/',
      keywords: [
        'photocopy tài liệu',
        'in màu',
        'in menu',
        'in thực đơn',
        'in bao thư',
        'in decal tem nhãn',
        'in danh thiếp',
        'in ấn toàn quốc',
      ],
      structuredData: [
        buildOrganizationSchema(),
        buildWebsiteSchema(),
        buildServiceSchema({
          name: 'Dịch vụ photocopy và in ấn theo yêu cầu',
          description:
            'Nhận photocopy tài liệu, in màu, menu/thực đơn, bao thư, danh thiếp và decal tem nhãn với hỗ trợ báo giá nhanh toàn quốc.',
          path: '/',
          serviceType: 'Photocopy tài liệu và in ấn theo yêu cầu',
        }),
      ],
    }),
  component: HomePage,
})

const categoryLinks = [
  'Photocopy tài liệu',
  'In màu',
  'Menu/Thực đơn',
  'Bao thư',
  'Danh thiếp',
  'Decal/Tem nhãn',
]

const navLinks = [
  { label: 'Trang chủ', href: '#' },
  { label: 'Sản phẩm', href: '#products' },
  { label: 'Dịch vụ', href: '#service-overview' },
  { label: 'Liên hệ', href: '#contact' },
]

const megaTabs = [
  {
    id: 'van-phong',
    label: 'VĂN PHÒNG',
    accent: 'text-[#4e937a]',
    heroTitle: 'Photocopy tài liệu',
    heroDescription: 'Nhận in, photocopy tài liệu, giáo trình, hồ sơ và biểu mẫu với số lượng linh hoạt.',
    heroPrice: 'Báo giá nhanh theo file và số lượng',
    heroImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCh-897rP3zIMB3bhJJHNsmbc7-fwRDBmtw-4aAPP4j7kjGv8xyQeP04RpDEoBY16CU6yHecikOSG8ltHAEd54dtDvlOHN2Ss2d1omoB8QE_60MT9a1F-OCKJmyZ6ZkVd0NnxTlFW1iB2TkLL3jcOh-YCyrC3vYHKIe3tLXABRxPEXrhXx-j66dhFj9b3CXArzzv1Ea9sq9BL88TifKGJujvtrEo7j7eSTfQs8Jwr5i2PRNOLhOuyXEBvonSrHczcYIpPdBGENpvxrv',
    columns: [
      {
        title: 'Photocopy tài liệu',
        items: ['Hồ sơ thầu', 'Giáo trình', 'Biểu mẫu văn phòng', 'Tài liệu họp'],
      },
      {
        title: 'In màu',
        items: ['Tờ rơi', 'Hồ sơ giới thiệu', 'Poster mini', 'Tài liệu trình bày'],
      },
      {
        title: 'Bao thư',
        items: ['Bao thư A6', 'Bao thư A5', 'Bao thư A4', 'Bao thư cửa sổ'],
      },
    ],
  },
  {
    id: 'nha-hang',
    label: 'NHÀ HÀNG',
    accent: 'text-[#ff6b4a]',
    heroTitle: 'Menu/Thực đơn',
    heroDescription: 'In menu cho quán ăn, cafe và nhà hàng với chất liệu dễ lau chùi, trình bày rõ ràng.',
    heroPrice: 'Tối ưu theo quy cách và số lượng',
    heroImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDP4lOxrHqg8jYaikiivojMfDiwkx359sPK9eKhyEsiFbW4QFOllbZEsWM1qmZR5kT8Gz1YyoacAMcW5tXCpYH1ieB8V1_Wa-wKHZEPLgTIGHaoCYkzou-UxAvLRPLr-7rlxD96yLK1viEmhorVMtNblrJiAlMVIjevVv2Y5oBdRfR3yYEbuvXodBhWgzqfT0T-O03-hpZMq9o6P9-Bom-Ec9NAg9f4OcGlMCO4WSJjIBHWcqMqNHAyu-X0Vp_xPzXK4gzb5A2H6Qp-',
    columns: [
      {
        title: 'Menu/Thực đơn',
        items: ['Menu nhựa', 'Menu bìa cứng', 'Menu gấp 3', 'Menu để bàn'],
      },
      {
        title: 'Decal/Tem nhãn',
        items: ['Tem dán ly', 'Sticker hộp', 'Tem logo', 'Tem sản phẩm'],
      },
      {
        title: 'In màu',
        items: ['Poster bàn', 'Tờ rơi khai trương', 'Voucher', 'Thẻ tích điểm'],
      },
    ],
  },
  {
    id: 'thuong-hieu',
    label: 'THƯƠNG HIỆU',
    accent: 'text-[#5a7be7]',
    heroTitle: 'Danh thiếp và bao thư',
    heroDescription: 'Bộ ấn phẩm giao tiếp chuyên nghiệp cho doanh nghiệp, cửa hàng và đội ngũ bán hàng.',
    heroPrice: 'Hỗ trợ chỉnh file, báo giá trong ngày',
    heroImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD1WMMQrRb8nLhbq6qNcvhWRbvHMbCv6yFe-Szh8wvKKRS48a-M3z7lhyC3dS5hEYpuh1p9nF1dJiYxLS-ui0rf9HfaqHY2IkEbjjGa6kO4a82aTPBdNUPCaGohTMtjqRo0Qwum7eIF7a8wRM6OnQV4tBANjcMc5lYaX_-7vyd7Sihg4Tl2rSXg9M-nZPWQ54yxh-b4r_fmkvLmNeP9zVFc9XuiioAv0VLzun7mmBhvpS6cR_AVwc2zPiXOEPg_ipKhg4LehhDgHsth',
    columns: [
      {
        title: 'Danh thiếp',
        items: ['Name card tiêu chuẩn', 'Danh thiếp cán mờ', 'Danh thiếp ép kim', 'Danh thiếp bo góc'],
      },
      {
        title: 'Bao thư',
        items: ['Bao thư in logo', 'Bao thư kraft', 'Bao thư công ty', 'Bao thư thư mời'],
      },
      {
        title: 'Decal/Tem nhãn',
        items: ['Decal giấy', 'Decal nhựa', 'Tem trong suốt', 'Tem bạc'],
      },
    ],
  },
  {
    id: 'in-nhanh',
    label: 'IN NHANH',
    accent: 'text-[#111827]',
    heroTitle: 'Nhận file online',
    heroDescription: 'Tư vấn quy cách, nhận file và chốt đơn nhanh cho các nhu cầu in gấp, lấy nhanh.',
    heroPrice: 'Ưu tiên đơn cần báo giá gấp',
    heroImage:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDnhrQHvWs9s84jZoRT3mZAGTxRFBT5iN9x_Pr4SiaXEYML489hU4eaf5vkb4Fd-ajOEhKP3HnP-uShYgo6m2yFBZN0jFEMWDA-XsJoyJbYz-mHPuhjEJBl2A6s_zoX2Hs0EcNOUR8pnHV6NMNYZVNECZ1sI8ErBTbf8is4tw5e0nxBXmAavfl5dcF5RL6BkPLQZjckteoGsV6R5MWPZrXj3t7Sx2Wh7emkD1LTYx6UTgqVrSwqCbi94NpQMi7jh4MhoHeLRR3_wpCA',
    columns: [
      {
        title: 'In màu',
        items: ['Tài liệu lấy ngay', 'Bảng giá mini', 'Tờ rơi sự kiện', 'Poster nhanh'],
      },
      {
        title: 'Menu/Thực đơn',
        items: ['Menu gấp', 'Menu ép plastic', 'Menu để bàn', 'Menu cán mờ'],
      },
      {
        title: 'Photocopy tài liệu',
        items: ['Tài liệu hội thảo', 'Tập hồ sơ', 'Đề thi', 'Bộ biểu mẫu'],
      },
    ],
  },
]

const filterTags = [
  'Tất cả dịch vụ',
  'Photocopy tài liệu',
  'In màu',
  'Menu/Thực đơn',
  'Bao thư',
]

const products = [
  {
    title: 'Photocopy tài liệu',
    description:
      'Photocopy hồ sơ, giáo trình, tài liệu họp và chứng từ với số lượng linh hoạt, canh lề sạch và dễ kiểm tra trước khi in.',
    badges: ['Nhận file online', 'Số lượng linh hoạt'],
    tag: 'Phổ biến',
    image: '/images/product-images/in-mau/sadec2.jpg',
    primaryHref: 'mailto:photohoangdung1974@gmail.com?subject=Bao%20gia%20photocopy%20tai%20lieu',
    primaryLabel: 'Nhận báo giá photocopy',
  },
  {
    title: 'In màu',
    description:
      'In màu cho tờ rơi, hồ sơ giới thiệu, tài liệu bán hàng và ấn phẩm cần màu sắc rõ nét, đồng đều, dễ trình bày.',
    badges: ['Màu sắc rõ nét', 'Tư vấn quy cách'],
    tag: 'Lấy nhanh',
    image: '/images/product-images/in-mau/sadec1.jpg',
    primaryHref: 'https://zalo.me/0983959195',
    primaryLabel: 'Tư vấn in màu qua Zalo',
  },
  {
    title: 'Menu/Thực đơn',
    description:
      'In menu quán ăn, cafe và nhà hàng với nhiều lựa chọn cán màng, ép plastic và chất liệu phù hợp tần suất sử dụng.',
    badges: ['Quán ăn', 'Dễ lau chùi'],
    tag: 'Nổi bật',
    image: '/images/product-images/menu/yagami1.jpg',
    primaryHref: 'mailto:photohoangdung1974@gmail.com?subject=Bao%20gia%20in%20menu',
    primaryLabel: 'Nhận báo giá in menu',
  },
  {
    title: 'Danh thiếp',
    description:
      'Dịch vụ in danh thiếp/name card cho doanh nghiệp và cá nhân với các lựa chọn giấy, cán mờ, bo góc và ép kim.',
    badges: ['Chuyên nghiệp', 'Có trang chi tiết'],
    tag: 'Chi tiết',
    image: '/images/product-images/thiep/1.jpg',
    primaryHref: '/san-pham/danh-thiep',
    primaryLabel: 'Xem dịch vụ in danh thiếp',
    internalHref: true,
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
              {navLinks.map((item, index) => (
                <a
                  className={`text-sm transition-colors hover:text-[#0f5fcc] ${index === 0 ? 'border-b-2 border-[#0f5fcc] pb-1 font-bold text-[#0f5fcc]' : 'font-medium'}`}
                  href={item.href}
                  key={item.label}
                >
                  {item.label}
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
                  aria-label="Tìm dịch vụ in ấn"
                  className="form-input w-full border-none bg-transparent text-sm text-text-main placeholder:text-text-muted focus:ring-0"
                  defaultValue=""
                  placeholder="Tìm dịch vụ in ấn..."
                />
              </div>
            </label>
            <a
              className="flex h-10 min-w-[120px] cursor-pointer items-center justify-center rounded-lg bg-[#0f5fcc] px-4 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#0c4faa]"
              href="mailto:photohoangdung1974@gmail.com?subject=Yeu%20cau%20bao%20gia"
            >
              <span>Nhận báo giá</span>
            </a>
            <Link
              className="hidden h-10 items-center justify-center rounded-lg border border-[#0f5fcc]/30 px-3 text-sm font-bold text-[#0f5fcc] transition-colors hover:border-[#0f5fcc] hover:bg-[#eef6ff] sm:flex"
              to="/admin/login"
            >
              Đăng nhập
            </Link>
            <a
              aria-label="Chat Zalo với Photocopy Hoàng Dung"
              className="flex size-10 items-center justify-center rounded-full border border-[var(--card-border)] bg-white text-text-main"
              href={businessInfo.zaloUrl}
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
                  onFocus={() => {
                    setActiveMegaTab(tab.id)
                    setIsMegaMenuOpen(true)
                  }}
                  onMouseEnter={() => {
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
                              <a className="transition-colors hover:text-[#0f5fcc]" href="#products">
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
              <h2 className="text-xl font-extrabold text-text-main">Nhóm dịch vụ chính</h2>
              <div className="mt-2 h-1 w-10 rounded-full bg-primary"></div>
            </div>
            <div className="flex flex-col gap-1.5">
              {categoryLinks.map((item, index) => (
                <a className={index === 0 ? 'sidebar-active' : 'sidebar-item'} href="#products" key={item}>
                  <span className="material-symbols-outlined text-[20px] text-text-muted">
                    {index === 0
                      ? 'description'
                      : index === 1
                        ? 'palette'
                        : index === 2
                          ? 'restaurant_menu'
                          : index === 3
                            ? 'mail'
                            : index === 4
                              ? 'credit_card'
                              : 'label'}
                  </span>
                  <p className="text-sm font-medium">{item}</p>
                </a>
              ))}
            </div>
          </div>

          <div
            className="group relative overflow-hidden rounded-2xl border border-white/20 bg-promo-tag p-6 text-text-main shadow-sm"
            id="service-overview"
          >
            <div className="relative z-10">
              <h2 className="mb-2 text-lg font-bold">Nhận file và báo giá nhanh</h2>
              <p className="mb-4 text-sm text-text-main/80">
                Gửi file qua email hoặc Zalo để được tư vấn quy cách, số lượng và thời gian giao hàng
                phù hợp trên toàn quốc.
              </p>
              <a
                className="inline-flex rounded-lg bg-white px-4 py-2 text-xs font-bold text-text-main transition-shadow hover:shadow-md"
                href={businessInfo.zaloUrl}
                rel="noreferrer"
                target="_blank"
              >
                Chat Zalo để nhận báo giá
              </a>
            </div>
            <div className="absolute -bottom-4 -right-4 opacity-20 transition-transform group-hover:scale-110">
              <span className="material-symbols-outlined text-[100px]">local_shipping</span>
            </div>
          </div>
        </aside>

        <div className="flex flex-1 flex-col" id="products">
          <div className="mb-4 flex flex-wrap items-center gap-2 px-2">
            <a className="text-sm font-medium text-text-muted hover:text-[#0f5fcc]" href="#">
              Trang chủ
            </a>
            <span className="material-symbols-outlined text-[16px] text-text-muted">chevron_right</span>
            <span className="text-sm font-bold text-text-main">Dịch vụ in ấn</span>
          </div>

          <div className="mb-8 rounded-[28px] border border-[var(--card-border)] bg-white px-6 py-8 shadow-sm md:px-8">
            <p className="text-sm font-extrabold uppercase tracking-[0.2em] text-[#0f5fcc]">
              Photocopy Hoàng Dung
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-text-main md:text-4xl">
              Photocopy tài liệu, in màu và in ấn theo yêu cầu giao toàn quốc
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-muted">
              Chúng tôi nhận photocopy tài liệu, in màu, in menu/thực đơn, bao thư, danh thiếp và
              decal tem nhãn cho nhu cầu cửa hàng, doanh nghiệp và cá nhân. Khách hàng có thể gửi
              file online để nhận báo giá nhanh, chốt quy cách rõ ràng và sắp xếp giao hàng toàn quốc.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                className="flex h-12 items-center justify-center rounded-lg bg-[#0f5fcc] px-5 text-sm font-extrabold text-white transition-all hover:bg-[#0c4faa]"
                href="mailto:photohoangdung1974@gmail.com?subject=Yeu%20cau%20bao%20gia%20in%20an"
              >
                Nhận báo giá in ấn
              </a>
              <Link
                className="flex h-12 items-center justify-center rounded-lg border-2 border-[#0f5fcc]/25 px-5 text-sm font-bold text-text-main transition-colors hover:bg-[#0f5fcc]/8"
                to="/san-pham/danh-thiep"
              >
                Xem dịch vụ in danh thiếp
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-3">
              <div className="rounded-2xl bg-sidebar-bg p-4">
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-text-main">Liên hệ nhanh</h2>
                <p className="mt-2 text-sm text-text-muted">
                  Điện thoại {businessInfo.displayPhone} và email {businessInfo.email}.
                </p>
              </div>
              <div className="rounded-2xl bg-sidebar-bg p-4">
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-text-main">Phạm vi phục vụ</h2>
                <p className="mt-2 text-sm text-text-muted">
                  Nhận file từ xa, xác nhận quy cách và giao hàng {businessInfo.serviceArea.toLowerCase()}.
                </p>
              </div>
              <div className="rounded-2xl bg-sidebar-bg p-4">
                <h2 className="text-sm font-extrabold uppercase tracking-wide text-text-main">Thời gian hỗ trợ</h2>
                <p className="mt-2 text-sm text-text-muted">
                  Tư vấn và phản hồi báo giá trong khung giờ {businessInfo.openingHours}.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 px-2 pb-6">
            {filterTags.map((item, index) => (
              <button
                aria-label={index === 0 ? 'Lọc tất cả dịch vụ' : `Lọc theo ${item}`}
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

          <div className="grid grid-cols-1 gap-6 px-2 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product) => (
              <div className="product-card overflow-hidden rounded-xl" key={product.title}>
                <div className="relative aspect-[4/3] bg-gray-100">
                  <img
                    alt={product.title}
                    className="h-full w-full object-cover"
                    src={product.image}
                  />
                  <div className="absolute right-3 top-3">
                    <span className="rounded-lg bg-promo-tag px-2.5 py-1.5 text-[10px] font-bold uppercase text-[#3a2b16] shadow-sm">
                      {product.tag}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col gap-3 p-5">
                  <h2 className="text-lg font-bold text-text-main">{product.title}</h2>
                  <p className="line-clamp-3 text-sm text-text-muted">{product.description}</p>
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
                  <div className="mt-4">
                    {product.internalHref ? (
                      <Link
                        className="flex h-11 w-full items-center justify-center rounded-lg bg-[#0f5fcc] text-sm font-extrabold text-white transition-all hover:bg-[#0c4faa]"
                        to="/san-pham/danh-thiep"
                      >
                        {product.primaryLabel}
                      </Link>
                    ) : (
                      <a
                        className="flex h-11 w-full items-center justify-center rounded-lg bg-[#0f5fcc] text-sm font-extrabold text-white transition-all hover:bg-[#0c4faa]"
                        href={product.primaryHref}
                        rel={product.primaryHref.startsWith('http') ? 'noreferrer' : undefined}
                        target={product.primaryHref.startsWith('http') ? '_blank' : undefined}
                      >
                        {product.primaryLabel}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <section className="mt-12 grid gap-6 rounded-[28px] border border-[var(--card-border)] bg-white px-6 py-8 shadow-sm md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-extrabold text-text-main">Dịch vụ phù hợp cho nhu cầu đặt hàng thực tế</h2>
              <p className="mt-3 text-sm leading-7 text-text-muted">
                Website hiện tập trung vào các nhóm nhu cầu có khả năng chốt đơn cao: photocopy tài
                liệu, in màu, menu/thực đơn, bao thư, danh thiếp và decal tem nhãn. Mỗi hạng mục đều
                có thể tư vấn theo file sẵn có, số lượng, giấy in và hình thức giao hàng.
              </p>
            </div>
            <div>
              <h2 className="text-2xl font-extrabold text-text-main">Liên kết nội bộ rõ ràng cho trang dịch vụ chi tiết</h2>
              <p className="mt-3 text-sm leading-7 text-text-muted">
                Nếu bạn cần in name card chuyên nghiệp, trang{' '}
                <Link className="font-bold text-[#0f5fcc] hover:underline" to="/san-pham/danh-thiep">
                  dịch vụ in danh thiếp
                </Link>{' '}
                cung cấp thông tin chi tiết hơn về chất liệu giấy, quy cách, gia công và quy trình đặt
                hàng.
              </p>
            </div>
          </section>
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
              Dịch vụ photocopy và in ấn theo yêu cầu cho tài liệu văn phòng, ấn phẩm bán hàng và bộ
              nhận diện in cơ bản, hỗ trợ báo giá nhanh trên toàn quốc.
            </p>
          </div>

          <div>
            <h2 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-text-main">
              Dịch vụ chính
            </h2>
            <ul className="flex flex-col gap-3 text-sm text-text-muted">
              <li><span>Photocopy tài liệu</span></li>
              <li><span>In màu tài liệu</span></li>
              <li><span>In menu/thực đơn</span></li>
              <li><span>In bao thư</span></li>
              <li><span>In decal/tem nhãn</span></li>
              <li><Link className="hover:text-[#0f5fcc]" to="/san-pham/danh-thiep">In danh thiếp</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-text-main">
              Quy trình hỗ trợ
            </h2>
            <ul className="flex flex-col gap-3 text-sm text-text-muted">
              <li><span>Nhận file và kiểm tra nội dung in</span></li>
              <li><span>Tư vấn quy cách phù hợp ngân sách</span></li>
              <li><span>Báo giá nhanh theo số lượng</span></li>
              <li><span>Giao hàng toàn quốc</span></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-6 text-sm font-extrabold uppercase tracking-widest text-text-main">
              Liên hệ ngay
            </h2>
            <ul className="flex flex-col gap-4 text-sm text-text-muted">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[20px] text-[#0f5fcc]">local_shipping</span>
                <span>Nhận in và giao hàng {businessInfo.serviceArea.toLowerCase()}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-[#0f5fcc]">call</span>
                <span className="font-bold text-text-main">{businessInfo.displayPhone}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-[#0f5fcc]">mail</span>
                <span>{businessInfo.email}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-[20px] text-[#0f5fcc]">schedule</span>
                <span>{businessInfo.openingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-16 flex max-w-[1440px] flex-col items-center justify-between gap-4 border-t border-[var(--card-border)] pt-8 text-xs text-text-muted md:flex-row">
          <p>© 2026 Photocopy Hoàng Dung. Dịch vụ photocopy và in ấn theo yêu cầu.</p>
          <div className="flex gap-6">
            <a className="hover:text-[#0f5fcc]" href={businessInfo.zaloUrl}>Zalo</a>
            <a className="hover:text-[#0f5fcc]" href={`tel:${businessInfo.phone}`}>Điện thoại</a>
            <a className="hover:text-[#0f5fcc]" href={`mailto:${businessInfo.email}`}>Email</a>
          </div>
        </div>
      </footer>
    </>
  )
}
