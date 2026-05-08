import { Link, createFileRoute } from '@tanstack/react-router'
import {
  buildBreadcrumbSchema,
  buildMeta,
  buildOrganizationSchema,
  buildServiceSchema,
  businessInfo,
} from '../../lib/seo'

export const Route = createFileRoute('/san-pham/danh-thiep')({
  head: () =>
    buildMeta({
      title: 'In danh thiếp theo yêu cầu, báo giá nhanh và giao hàng toàn quốc',
      description:
        'Dịch vụ in danh thiếp tại Photocopy Hoàng Dung phù hợp cho doanh nghiệp, cửa hàng và cá nhân cần name card rõ nét, đúng quy cách, hỗ trợ chỉnh file và giao hàng toàn quốc.',
      path: '/san-pham/danh-thiep',
      ogType: 'product',
      keywords: [
        'in danh thiếp',
        'in name card',
        'dịch vụ in danh thiếp',
        'in danh thiếp toàn quốc',
        'in card visit',
      ],
      structuredData: [
        buildOrganizationSchema(),
        buildBreadcrumbSchema([
          { name: 'Trang chủ', path: '/' },
          { name: 'Danh thiếp', path: '/san-pham/danh-thiep' },
        ]),
        buildServiceSchema({
          name: 'Dịch vụ in danh thiếp',
          description:
            'In danh thiếp theo yêu cầu với nhiều lựa chọn giấy, kích thước và gia công sau in cho doanh nghiệp, cửa hàng và cá nhân.',
          path: '/san-pham/danh-thiep',
          serviceType: 'In danh thiếp và name card',
        }),
      ],
    }),
  component: ServiceDetailPage,
})

const galleryImages = [
  '/images/product-images/thiep/1.jpg',
  '/images/product-images/thiep/2.jpg',
  '/images/product-images/thiep/3.jpg',
]

const useCases = [
  'Danh thiếp cho chủ doanh nghiệp, nhân viên kinh doanh và tư vấn viên.',
  'Name card cho spa, quán cafe, cửa hàng, showroom và dịch vụ cá nhân.',
  'Danh thiếp dùng khi gặp khách hàng, hội chợ, giới thiệu thương hiệu hoặc gửi kèm đơn hàng.',
]

const relatedServices = [
  {
    title: 'In màu tài liệu',
    description: 'Hồ sơ giới thiệu, bảng báo giá, tài liệu bán hàng.',
    image: '/images/product-images/in-mau/sadec1.jpg',
  },
  {
    title: 'In menu/thực đơn',
    description: 'Menu quán cafe, quán ăn và nhà hàng.',
    image: '/images/product-images/menu/yagami1.jpg',
  },
  {
    title: 'In bao thư',
    description: 'Bao thư in logo cho hồ sơ, thư mời và giao dịch.',
    image: '/images/product-images/thiep/2.jpg',
  },
]

function ServiceDetailPage() {
  return (
    <div
      className="min-h-screen bg-[#f6f7f8] text-slate-900 antialiased"
      style={{ fontFamily: 'Inter, Manrope, sans-serif' }}
    >
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white px-4 py-3 lg:px-10">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <Link className="flex items-center gap-4 text-slate-900" to="/">
              <img
                alt="Logo Photocopy Hoàng Dung"
                className="h-10 w-auto object-contain"
                src="/images/logo.svg"
              />
            </Link>
            <nav className="hidden items-center gap-9 md:flex">
              <Link className="text-sm font-medium leading-normal transition-colors hover:text-[#0f5fcc]" to="/">
                Trang chủ
              </Link>
              <Link className="text-sm font-medium leading-normal text-[#0f5fcc]" to="/san-pham/danh-thiep">
                Danh thiếp
              </Link>
              <a className="text-sm font-medium leading-normal transition-colors hover:text-[#0f5fcc]" href="#quy-trinh">
                Quy trình
              </a>
              <a className="text-sm font-medium leading-normal transition-colors hover:text-[#0f5fcc]" href="#lien-he">
                Liên hệ
              </a>
            </nav>
          </div>

          <div className="flex flex-1 justify-end gap-4 md:gap-8">
            <label className="hidden h-10 min-w-40 max-w-64 flex-col md:flex">
              <div className="flex h-full w-full flex-1 items-stretch rounded-lg bg-slate-100">
                <div className="flex items-center justify-center pl-4 text-slate-500">
                  <span className="material-symbols-outlined text-[20px]">search</span>
                </div>
                <input
                  aria-label="Tìm dịch vụ in danh thiếp"
                  className="form-input h-full w-full flex-1 rounded-lg rounded-l-none border-none bg-transparent px-4 pl-2 text-sm font-normal leading-normal text-slate-900 placeholder:text-slate-500 focus:border-none focus:outline-0 focus:ring-0"
                  defaultValue=""
                  placeholder="Tìm dịch vụ in danh thiếp..."
                />
              </div>
            </label>
            <a
              className="flex h-10 min-w-[140px] items-center justify-center rounded-lg bg-[#0f5fcc] px-4 text-sm font-bold leading-normal tracking-[0.015em] text-white transition-colors hover:bg-[#0c4faa]"
              href="mailto:photohoangdung1974@gmail.com?subject=Yeu%20cau%20bao%20gia%20danh%20thiep"
            >
              Nhận báo giá
            </a>
            <Link
              className="hidden h-10 items-center justify-center rounded-lg border border-[#0f5fcc]/30 px-3 text-sm font-bold leading-normal text-[#0f5fcc] transition-colors hover:border-[#0f5fcc] hover:bg-[#eef6ff] sm:flex"
              to="/admin/login"
            >
              Đăng nhập
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1280px] px-4 py-5 lg:px-10">
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap gap-2 py-4">
          <Link className="text-sm font-medium leading-normal text-slate-500 hover:text-[#0f5fcc]" to="/">
            Trang chủ
          </Link>
          <span className="text-sm font-medium leading-normal text-slate-400">/</span>
          <span className="text-sm font-medium leading-normal text-slate-900">Dịch vụ in danh thiếp</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <img
                alt="Mẫu in danh thiếp Photocopy Hoàng Dung"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                src={galleryImages[0]}
              />
              <div className="absolute left-4 top-4 rounded-full bg-[#0f5fcc] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Dịch vụ nổi bật
              </div>
            </div>

            <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
              {galleryImages.map((image, index) => (
                <div
                  className={`relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg ${
                    index === 0 ? 'border-2 border-[#0f5fcc]' : 'border border-slate-200'
                  }`}
                  key={image}
                >
                  <img
                    alt={`Mẫu danh thiếp ${index + 1}`}
                    className="h-full w-full object-cover"
                    src={image}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex h-full flex-col lg:col-span-5">
            <div className="mb-6 border-b border-slate-200 pb-6">
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded bg-green-100 px-2 py-0.5 text-xs font-bold text-green-700">
                  Nhận file online
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                  <span
                    className="material-symbols-outlined -mt-0.5 text-[16px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  Tư vấn quy cách rõ ràng
                </span>
              </div>
              <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                In danh thiếp theo yêu cầu cho doanh nghiệp, cửa hàng và cá nhân
              </h1>
              <p className="text-base leading-relaxed text-slate-500">
                Photocopy Hoàng Dung nhận in danh thiếp và name card với nhiều lựa chọn giấy, kích
                thước và gia công sau in. Phù hợp cho nhu cầu gặp khách hàng, giới thiệu dịch vụ,
                xây dựng hình ảnh chuyên nghiệp và giao tiếp thương hiệu mỗi ngày.
              </p>
            </div>

            <div className="mb-8 flex flex-1 flex-col gap-6">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900">Chất liệu giấy phổ biến</span>
                  <a className="text-xs font-medium text-[#0f5fcc] hover:underline" href="#thong-so">
                    Xem thông số
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  <div className="relative flex flex-col items-center justify-center rounded-lg border-2 border-[#0f5fcc] bg-white p-3 text-sm font-medium text-[#0f5fcc]">
                    <span>Couche 300gsm</span>
                    <span
                      className="material-symbols-outlined absolute right-1 top-1 text-[16px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-3 text-sm font-medium text-slate-700">
                    <span>Bristol cứng</span>
                  </div>
                  <div className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-3 text-sm font-medium text-slate-700">
                    <span>Giấy mỹ thuật</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <span className="mb-3 block text-sm font-semibold text-slate-900">Kích thước thường dùng</span>
                <div className="flex flex-wrap gap-3">
                  <div className="rounded-lg border-2 border-[#0f5fcc] bg-white px-4 py-2 text-sm font-medium text-[#0f5fcc]">
                    9 x 5.5 cm
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                    9 x 5 cm
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700">
                    8.5 x 5.5 cm
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <span className="mb-3 block text-sm font-semibold text-slate-900">Gia công sau in</span>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {['Cán mờ 2 mặt', 'Bo 4 góc', 'Ép kim logo', 'Phủ UV định hình'].map((option) => (
                    <div
                      className="flex items-center gap-3 rounded-lg border border-slate-200 p-3"
                      key={option}
                    >
                      <span className="material-symbols-outlined text-[#0f5fcc]">check_circle</span>
                      <span className="text-sm text-slate-700">{option}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-auto border-t border-slate-200 pt-6">
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-4 sm:flex-row">
                  <a
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#0f5fcc] px-6 py-4 font-bold text-white shadow-lg shadow-[#0f5fcc]/30 transition-all active:scale-[0.98] hover:bg-[#0c4faa]"
                    href="mailto:photohoangdung1974@gmail.com?subject=Yeu%20cau%20bao%20gia%20danh%20thiep"
                  >
                    <span className="material-symbols-outlined">request_quote</span>
                    Nhận báo giá in danh thiếp
                  </a>
                  <a
                    aria-label="Chat Zalo với Photocopy Hoàng Dung"
                    className="flex h-14 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 text-slate-700 transition-colors hover:border-[#0f5fcc] sm:w-16"
                    href={businessInfo.zaloUrl}
                    rel="noreferrer"
                    target="_blank"
                    title="Chat Zalo"
                  >
                    <span className="material-symbols-outlined text-blue-500">chat</span>
                  </a>
                </div>

                <div className="mt-2 grid grid-cols-3 gap-2">
                  {[
                    ['local_shipping', 'Giao toàn quốc'],
                    ['verified_user', 'Kiểm tra quy cách'],
                    ['design_services', 'Hỗ trợ chỉnh file'],
                  ].map(([icon, label]) => (
                    <div className="flex flex-col items-center gap-1 text-center" key={label}>
                      <span className="material-symbols-outlined text-[24px] text-[#0f5fcc]">
                        {icon}
                      </span>
                      <span className="text-[10px] font-bold uppercase text-slate-500">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="space-y-6 leading-relaxed text-slate-700 lg:col-span-2">
            <section>
              <h2 className="text-2xl font-bold text-slate-900">Dịch vụ in name card rõ ràng về quy cách và mục đích sử dụng</h2>
              <p className="mt-3">
                Danh thiếp không chỉ là thông tin liên hệ mà còn là ấn phẩm giúp khách hàng ghi nhớ
                thương hiệu của bạn. Vì vậy, việc chọn giấy, độ cứng, màu sắc và gia công cần phù hợp
                với tần suất sử dụng và hình ảnh bạn muốn thể hiện.
              </p>
              <p>
                Photocopy Hoàng Dung hỗ trợ tiếp nhận file, kiểm tra bố cục, rà soát thông tin cơ bản
                trước khi in và đề xuất quy cách phù hợp ngân sách. Cách làm này giúp hạn chế lỗi file
                và rút ngắn thời gian chốt đơn cho khách hàng đặt từ xa.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900">Các trường hợp nên đặt in danh thiếp</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                {useCases.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="quy-trinh">
              <h2 className="text-2xl font-bold text-slate-900">Quy trình đặt hàng đơn giản</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5">
                <li>Gửi file thiết kế hoặc nội dung cần in qua email hoặc Zalo.</li>
                <li>Chọn kích thước, loại giấy, số lượng và hình thức gia công phù hợp.</li>
                <li>Nhận báo giá, xác nhận quy cách và thời gian hoàn thành.</li>
                <li>Tiến hành in, kiểm tra thành phẩm và giao hàng tận nơi trên toàn quốc.</li>
              </ol>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-900">Liên kết với các dịch vụ in ấn khác</h2>
              <p className="mt-3">
                Nhiều khách hàng đặt in danh thiếp cùng lúc với{' '}
                <Link className="font-bold text-[#0f5fcc] hover:underline" to="/">
                  photocopy tài liệu, in màu, menu hoặc bao thư
                </Link>{' '}
                để đồng bộ bộ ấn phẩm giao tiếp. Nếu cần triển khai nhiều hạng mục, bạn có thể gửi
                danh sách nhu cầu để được tư vấn chung trong một lần báo giá.
              </p>
            </section>
          </div>

          <div className="space-y-6">
            <section className="rounded-xl border border-slate-100 bg-white p-6" id="thong-so">
              <h2 className="mb-4 text-lg font-bold text-slate-900">Thông số cơ bản</h2>
              <dl className="space-y-4 text-sm">
                {[
                  ['Công nghệ in', 'Offset 4 màu hoặc kỹ thuật số'],
                  ['Chất liệu phổ biến', 'Couche 300gsm, Bristol, giấy mỹ thuật'],
                  ['Kích thước chuẩn', '9 x 5.5 cm'],
                  ['Số lượng tham khảo', 'Từ 1 hộp trở lên'],
                  ['Thời gian hoàn thành', 'Theo số lượng và quy cách đã chốt'],
                ].map(([label, value]) => (
                  <div
                    className="flex justify-between gap-4 border-b border-slate-200 pb-4 last:border-0 last:pb-0"
                    key={label}
                  >
                    <dt className="text-slate-500">{label}</dt>
                    <dd className="text-right font-medium text-slate-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="rounded-xl border border-slate-100 bg-white p-6">
              <h2 className="mb-4 text-lg font-bold text-slate-900">Thông tin hỗ trợ</h2>
              <ul className="space-y-3 text-sm text-slate-600">
                <li>Điện thoại: <span className="font-medium text-slate-900">{businessInfo.displayPhone}</span></li>
                <li>Email: <span className="font-medium text-slate-900">{businessInfo.email}</span></li>
                <li>Khung giờ hỗ trợ: <span className="font-medium text-slate-900">{businessInfo.openingHours}</span></li>
                <li>Phạm vi phục vụ: <span className="font-medium text-slate-900">Nhận in và giao hàng toàn quốc</span></li>
              </ul>
            </section>
          </div>
        </div>

        <section className="mb-10 mt-24">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">Dịch vụ thường được hỏi cùng</h2>
            <Link className="flex items-center gap-1 font-medium text-[#0f5fcc] hover:underline" to="/">
              Xem trang chủ dịch vụ
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((product) => (
              <Link className="group flex flex-col gap-3" key={product.title} to="/">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-100">
                  <img
                    alt={product.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={product.image}
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-[#0f5fcc]">
                    {product.title}
                  </h3>
                  <p className="text-sm text-slate-500">{product.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 pb-8 pt-12 lg:px-10" id="lien-he">
        <div className="mx-auto mb-8 grid max-w-[1280px] grid-cols-1 gap-8 md:grid-cols-4">
          <div className="col-span-1 md:col-span-1">
            <div className="mb-4 flex items-center gap-3 text-slate-900">
              <img
                alt="Logo Photocopy Hoàng Dung"
                className="h-10 w-auto object-contain"
                draggable={false}
                src="/images/logo.svg"
              />
            </div>
            <p className="text-sm text-slate-500">
              Đối tác in ấn cho nhu cầu danh thiếp, tài liệu và ấn phẩm giao tiếp thương hiệu với
              hỗ trợ báo giá rõ ràng.
            </p>
          </div>
          <div>
            <h2 className="mb-4 font-bold text-slate-900">Dịch vụ liên quan</h2>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link className="hover:text-[#0f5fcc]" to="/">Photocopy tài liệu</Link></li>
              <li><Link className="hover:text-[#0f5fcc]" to="/">In màu</Link></li>
              <li><Link className="hover:text-[#0f5fcc]" to="/">In menu/thực đơn</Link></li>
              <li><Link className="hover:text-[#0f5fcc]" to="/">In bao thư</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-bold text-slate-900">Cam kết hỗ trợ</h2>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><span>Kiểm tra lại thông tin trước khi in</span></li>
              <li><span>Tư vấn theo số lượng và mục đích dùng</span></li>
              <li><span>Nhận file và phản hồi nhanh</span></li>
              <li><span>Giao hàng toàn quốc</span></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-bold text-slate-900">Liên hệ</h2>
            <ul className="space-y-2 text-sm text-slate-500">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">call</span>
                {businessInfo.displayPhone}
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">mail</span>
                {businessInfo.email}
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">schedule</span>
                {businessInfo.openingHours}
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">local_shipping</span>
                Nhận in và giao hàng toàn quốc
              </li>
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-[1280px] border-t border-slate-200 pt-6 text-center text-sm text-slate-400">
          © 2026 Photocopy Hoàng Dung. Dịch vụ in danh thiếp và in ấn theo yêu cầu.
        </div>
      </footer>
    </div>
  )
}
