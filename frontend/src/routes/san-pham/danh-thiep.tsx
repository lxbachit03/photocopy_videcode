import { Link, createFileRoute } from '@tanstack/react-router'
import { buildMeta } from '../../lib/seo'

export const Route = createFileRoute('/san-pham/danh-thiep')({
  head: () =>
    buildMeta({
      title: 'Chi tiết dịch vụ danh thiếp',
      description:
        'Chi tiết dịch vụ in danh thiếp tại Photocopy Hoàng Dung với chất liệu giấy, kích thước, gia công sau in và hỗ trợ báo giá nhanh toàn quốc.',
      path: '/san-pham/danh-thiep',
    }),
  component: ServiceDetailPage,
})

const galleryImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDGqQfQhG2oUhp7V9G5R32KfTgaBmCX3Bzj6KcbyDCIxO_ewt-ENpw5C4E4-2MWf9c3dXprvxhW2Cjv1W43EvlgGcwloajj0JNzRHPomkx9pXaXfrhNlZCDo5PFpq36bF4_En57orz6Gnzi83dF3DqeWO1KdTFSM0VjClCGd6NnVl85EGKCz66xtN_YRvbf8II66XkgDFabdNJxmzPXNGoKwlL4BX0triqeW-vJRNwWrNoGGp5sAwFj3CXdwMW8DU_oC6IkeE2nexY',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAiPvl1BLwrPGc-aqJSgS6lJtnxs60bAIopMQVbvEAdb7pUvEFlwx5md1NacxlJWUHXRDP6BgDgZXqBmIFzVVivF9MZ-I6u66x7Udf5eVyUrhU9U5Wyc7u2m7bt99o-nwVMd7h3RjjivDcBS97R40U7lUkjgTpNQvV_K4VkwJXmEI7ekoul2Fbj3LCel00h4EonIbvV05PWrfHrHX-WuL5G4Sd9rZif5dEVqBMBC0-M0I3hQSTWD3bCHnMVHYedd1eC74Prr08-mRs',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDl5to2tKWV6pWF_u2vPY4uU0AM8J88pvDd0YH30zCyUKaebt1hIMotl5XuIxgFmGouxf8e34IJMx-T2jVkf9JYvEzr5CncHhuaWtHPyKMzs-U3w0__VJTEDlYnZdr2MHXgWF3TW-dFS9Z6Kalc36TLh_TB6ZNyrk00k9JZoTbY4AGCu8Rqr23DWDov7HNEK0udOI4J6CTPQr-mkRYkpurNMWX1G134lLOW91N_gP9NkN_LNBj_Ueog6daWtozJWPyNWdCX7FFzFH8',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBOVYWsN9GhY0gCXtoUjR9J1CmZJPosSSkbEgkFh8Iz31PXc8fJu-S4VTyAAcKJwZt1ZX8Coxw3kwkDBiQvnc2o9SNuik5Ik_Ff-OJazkm-73U-hBzp_vL_3jK71HTKZXPXtOPXK0WkRhBT_mqj4rfPlleEjjhKrlXld10DwlZeYEreQasCMlkso_PxlcHy7EtkBfgw9X0XcxpWN7Hy9cO3sj2O1Vr6xQXOXVL8gYMO1moI8VumI14wwHou8rGjsoFoDQ8A8Vipqfg',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD4dFeLpmnMBANBt5MGk4kHYfos9Z3hkOhhE8-P758Xr-QZ6QzkqKQeXQFnhVe8CIk1HAIPyQBpJvjhoK8so4-_0PJBoXPQDpdve9ZjD_sAlyhf30fr9F_rBPM1Icd08VP5U9LqTE_b4sAQjfsmVW5o_0AsNWZR5Z71Rm5O89geJvSW1hbgoBDZJtH2tdFUeZ9K663EHSjQMQNyqW3boBGXQQYL1lV_Gf7AGajugbpXeU-sz-vSAoUamu5Sfv4YG79pvt7CUCx6PjE',
]

const relatedProducts = [
  {
    title: 'Tờ rơi (Flyers)',
    description: 'In màu 2 mặt, giấy C150',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAOEPm_nS52POsPklpC5_a8ZJVi7e_QHIGnlf18Vimiw_ZXBygfZKUhH3MNq8DjOnYSxI7VzEqnNH48_QSEtVLAA2LmDI01GjHrdysGvRGl473ZYAy7-Q9TgrdUY0Y-fdMySQVVruZ0PZc0CnZtFX65DqIgfXa62kG9m0G_s_RJBJrOTstrLN3N3OOexKaNXvo5m-xsU9Ae5YPamT5DATsosPEpciq07iECakIzjkotRXM6Td3_797NVghhCkoMVa4watEe2ZOC-H8',
  },
  {
    title: 'Phong bì thư',
    description: 'Nhiều kích cỡ 12x22, A5, A4',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBf2OGTmkyijzt_wJYuN-uIuSSqlW3xau8VRSqkgCodpcZ0WqoRSwnxai-_llD7Ot_lFez8y_M7gzV8oaR6YysMb5tY0Fx_CmSjjIdGhTEEz0k3MW-F7RolFysjVYht9iyPVQxK2ZyW1lYxP4NwICHAQDx-dConEReAbuBF4Mwq9rhVlxeBt78cU4JycqPCE8kmXjZQAsEyuyXKTKlIDPe_yNxk3ixeS6r9gCwYXsmc4mggxRh7cH4rJM_kaVOsqMBuCe0oEUwlMtQ',
  },
  {
    title: 'Tiêu đề thư',
    description: 'Giấy Ford 100gsm cao cấp',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAN_8bXMLflbsEsu9b_uR8LjCvv2YeDz9WKigA1vdGWQTi_JR7YnnGq4pB8ADkdWQ63_obR_O8eRoBZRiJbW1wRDwKHm97HPAu4KEZekOzgMghrprfO7jNd_6SydMwhsQfSCNtSN6hUtVTw4PYnKhkdh3MuWP2xmPj-CI__kw4ZFKh4YxJcdTzOHRH27fioVog79WGao283gxWEKSBYrP8KOyr8LEltzaz8emy36zFA7DLXZcLvExAN089iqishjDxJ96P1XmO13eE',
  },
  {
    title: 'Kẹp file (Folder)',
    description: 'Đựng tài liệu, có tai cài card',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCxSAl3gJvKfJzy1uqWHLw8vV7uU0WMboVtgnh8aczz1G5BvKcZh-qAUpxXITMgCa-r3rK9d-P5TlpB1r-Ma2H_gRSZx5r4rFiPzorH1OqM-jwOFgTKtIgVo91jYb8trBJ-3b3FBZfz_z48wthkHxxc-u_qt9nq3ahpEY2Mb8EyG3zvq4EMD7zOhgdughoeOEHAv72r_Kv3yovLM--eMbzDFfQ4DLI4l1Q-ErriiOkcunThdmUq6ndM7z9wvZot2p9lVUjlOXLoS4s',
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
              <Link className="text-sm font-medium leading-normal text-[#0f5fcc]" to="/">
                Sản phẩm
              </Link>
              <a className="text-sm font-medium leading-normal transition-colors hover:text-[#0f5fcc]" href="#chi-tiet">
                Dịch vụ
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
                  aria-label="Tìm kiếm sản phẩm"
                  className="form-input h-full w-full flex-1 rounded-lg rounded-l-none border-none bg-transparent px-4 pl-2 text-sm font-normal leading-normal text-slate-900 placeholder:text-slate-500 focus:border-none focus:outline-0 focus:ring-0"
                  defaultValue=""
                  placeholder="Tìm kiếm sản phẩm..."
                />
              </div>
            </label>
            <a
              className="flex h-10 min-w-[140px] items-center justify-center rounded-lg bg-[#0f5fcc] px-4 text-sm font-bold leading-normal tracking-[0.015em] text-white transition-colors hover:bg-[#0c4faa]"
              href="mailto:photohoangdung1974@gmail.com?subject=Yeu%20cau%20bao%20gia%20danh%20thiep"
            >
              Nhận báo giá
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1280px] px-4 py-5 lg:px-10">
        <div className="mb-4 flex flex-wrap gap-2 py-4">
          <Link className="text-sm font-medium leading-normal text-slate-500 hover:text-[#0f5fcc]" to="/">
            Trang chủ
          </Link>
          <span className="text-sm font-medium leading-normal text-slate-400">/</span>
          <Link className="text-sm font-medium leading-normal text-slate-500 hover:text-[#0f5fcc]" to="/">
            Sản phẩm
          </Link>
          <span className="text-sm font-medium leading-normal text-slate-400">/</span>
          <span className="text-sm font-medium leading-normal text-slate-900">Danh thiếp</span>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <div
                className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url('${galleryImages[0]}')` }}
              />
              <div className="absolute left-4 top-4 rounded-full bg-[#0f5fcc] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Bestseller
              </div>
            </div>

            <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
              {galleryImages.slice(1).map((image, index) => (
                <button
                  aria-label={`Xem ảnh mẫu danh thiếp ${index + 2}`}
                  className={`relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg ${
                    index === 0 ? 'border-2 border-[#0f5fcc]' : 'border border-transparent opacity-70 transition-all hover:border-slate-300 hover:opacity-100'
                  }`}
                  key={image}
                  type="button"
                >
                  <div
                    className="h-full w-full bg-cover bg-center"
                    style={{ backgroundImage: `url('${image}')` }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex h-full flex-col lg:col-span-5">
            <div className="mb-6 border-b border-slate-200 pb-6">
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded bg-green-100 px-2 py-0.5 text-xs font-bold text-green-700">
                  In nhanh 24h
                </span>
                <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                  <span
                    className="material-symbols-outlined -mt-0.5 text-[16px]"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    star
                  </span>
                  4.9 (128 đánh giá)
                </span>
              </div>
              <h1 className="mb-3 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                Danh thiếp cao cấp
              </h1>
              <p className="text-base leading-relaxed text-slate-500">
                Tạo ấn tượng chuyên nghiệp ngay từ lần gặp đầu tiên. Danh thiếp được in trên giấy
                chất lượng cao, màu sắc sắc nét với nhiều tùy chọn gia công sang trọng.
              </p>
            </div>

            <div className="mb-8 flex flex-1 flex-col gap-6">
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-900">Chất liệu giấy</span>
                  <a className="text-xs font-medium text-[#0f5fcc] hover:underline" href="#thong-so">
                    Hướng dẫn chọn giấy?
                  </a>
                </div>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  <button className="relative flex flex-col items-center justify-center rounded-lg border-2 border-[#0f5fcc] bg-white p-3 text-sm font-medium text-[#0f5fcc] transition-all" type="button">
                    <span>Couche 300gsm</span>
                    <span
                      className="material-symbols-outlined absolute right-1 top-1 text-[16px]"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check_circle
                    </span>
                  </button>
                  <button className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-3 text-sm font-medium text-slate-700 transition-all hover:border-[#0f5fcc]/50" type="button">
                    <span>Giấy mỹ thuật</span>
                  </button>
                  <button className="flex flex-col items-center justify-center rounded-lg border border-slate-200 bg-white p-3 text-sm font-medium text-slate-700 transition-all hover:border-[#0f5fcc]/50" type="button">
                    <span>Giấy Kraft</span>
                  </button>
                </div>
              </div>

              <div>
                <span className="mb-3 block text-sm font-semibold text-slate-900">Kích thước</span>
                <div className="flex flex-wrap gap-3">
                  <button className="rounded-lg border-2 border-[#0f5fcc] bg-white px-4 py-2 text-sm font-medium text-[#0f5fcc] transition-all" type="button">
                    9 x 5.5 cm (Chuẩn)
                  </button>
                  <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:border-[#0f5fcc]/50" type="button">
                    9 x 5 cm
                  </button>
                  <button className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-all hover:border-[#0f5fcc]/50" type="button">
                    8.5 x 5.5 cm
                  </button>
                </div>
              </div>

              <div>
                <span className="mb-3 block text-sm font-semibold text-slate-900">Gia công sau in</span>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {['Cán mờ 2 mặt', 'Bo 4 góc', 'Ép kim logo', 'Phủ UV định hình'].map(
                    (option, index) => (
                      <label
                        className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 p-3 transition-colors hover:bg-slate-50"
                        key={option}
                      >
                        <input
                          checked={index === 0}
                          className="h-5 w-5 rounded border-slate-300 text-[#0f5fcc] focus:ring-[#0f5fcc]"
                          readOnly
                          type="checkbox"
                        />
                        <span className="text-sm text-slate-700">{option}</span>
                      </label>
                    ),
                  )}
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
                    Nhận báo giá ngay
                  </a>
                  <a
                    className="flex h-14 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 text-slate-700 transition-colors hover:border-[#0f5fcc] sm:w-16"
                    href="https://zalo.me/0983959195"
                    aria-label="Chat Zalo với Photocopy Hoàng Dung"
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
                    ['verified_user', 'Bảo hành màu'],
                    ['design_services', 'Hỗ trợ thiết kế'],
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

        <div className="mt-20" id="chi-tiet">
          <div className="mb-8 border-b border-slate-200">
            <nav aria-label="Tabs" className="flex gap-8">
              <a
                aria-current="page"
                className="border-b-2 border-[#0f5fcc] px-1 py-4 text-sm font-bold text-[#0f5fcc]"
                href="#chi-tiet"
              >
                Mô tả chi tiết
              </a>
              <a
                className="border-b-2 border-transparent px-1 py-4 text-sm font-medium text-slate-500 hover:border-slate-300 hover:text-slate-700"
                href="#thong-so"
              >
                Thông số kỹ thuật
              </a>
              <a
                className="border-b-2 border-transparent px-1 py-4 text-sm font-medium text-slate-500 hover:border-slate-300 hover:text-slate-700"
                href="#huong-dan"
              >
                Hướng dẫn thiết kế
              </a>
            </nav>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <div className="space-y-4 leading-relaxed text-slate-700 lg:col-span-2">
              <h2 className="mb-2 text-xl font-bold text-slate-900">Chất lượng tạo nên đẳng cấp</h2>
              <p>
                Danh thiếp không chỉ là mảnh giấy ghi thông tin liên lạc mà còn là bộ mặt đại diện
                cho thương hiệu của bạn. Photocopy Hoàng Dung sử dụng công nghệ in phù hợp từng
                đơn hàng để đảm bảo màu sắc rõ, sạch và sát với file thiết kế.
              </p>
              <p>
                Với chất liệu giấy Couche 300gsm phổ biến, danh thiếp có độ cứng vừa phải, cầm chắc
                tay. Lớp cán màng mờ 2 mặt giúp tăng cảm giác chuyên nghiệp, đồng thời hỗ trợ chống
                bám bẩn và giữ bề mặt bền hơn trong quá trình sử dụng.
              </p>
              <h2 className="mb-2 mt-6 text-xl font-bold text-slate-900" id="huong-dan">
                Quy trình đặt hàng đơn giản
              </h2>
              <ul className="list-disc space-y-1 pl-5">
                <li>Bước 1: Chọn quy cách sản phẩm như kích thước, chất liệu và số lượng.</li>
                <li>Bước 2: Gửi file thiết kế hoặc yêu cầu hỗ trợ chỉnh file trước khi in.</li>
                <li>Bước 3: Nhận báo giá, xác nhận quy cách và chốt đơn hàng.</li>
                <li>Bước 4: In ấn, kiểm tra thành phẩm và giao hàng tận nơi trên toàn quốc.</li>
              </ul>
            </div>

            <div
              className="rounded-xl border border-slate-100 bg-slate-50 p-6"
              id="thong-so"
            >
              <h2 className="mb-4 font-bold text-slate-900">Thông số cơ bản</h2>
              <dl className="space-y-4 text-sm">
                {[
                  ['Công nghệ in', 'Offset 4 màu / Kỹ thuật số'],
                  ['Chất liệu', 'C300, Ford, Bristol, Kraft'],
                  ['Kích thước chuẩn', '9 x 5.5 cm'],
                  ['Số lượng tối thiểu', '05 hộp (500 cái)'],
                  ['Thời gian có hàng', '2 - 3 ngày'],
                ].map(([label, value]) => (
                  <div
                    className="flex justify-between border-b border-slate-200 pb-4 last:border-0 last:pb-0"
                    key={label}
                  >
                    <dt className="text-slate-500">{label}</dt>
                    <dd className="font-medium text-slate-900">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <div className="mb-10 mt-24">
          <div className="mb-8 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-slate-900">Sản phẩm thường mua cùng</h2>
            <Link className="flex items-center gap-1 font-medium text-[#0f5fcc] hover:underline" to="/">
              Xem tất cả
              <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {relatedProducts.map((product) => (
              <Link className="group flex flex-col gap-3" key={product.title} to="/">
                <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-slate-100">
                  <div
                    className="h-full w-full bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{ backgroundImage: `url('${product.image}')` }}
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
        </div>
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
              Đối tác in ấn tin cậy cho nhu cầu danh thiếp, tài liệu và nhiều hạng mục in nhanh với
              hỗ trợ báo giá rõ ràng.
            </p>
          </div>
          <div>
            <h3 className="mb-4 font-bold text-slate-900">Sản phẩm</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><Link className="hover:text-[#0f5fcc]" to="/san-pham/danh-thiep">Danh thiếp</Link></li>
              <li><span>Tờ rơi & Flyer</span></li>
              <li><span>Catalogue</span></li>
              <li><span>Tem nhãn decal</span></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-bold text-slate-900">Hỗ trợ</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li><span>Hướng dẫn đặt hàng</span></li>
              <li><span>Chính sách giao hàng</span></li>
              <li><span>Quy định đổi trả</span></li>
              <li><span>Câu hỏi thường gặp</span></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 font-bold text-slate-900">Liên hệ</h3>
            <ul className="space-y-2 text-sm text-slate-500">
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">call</span>
                0983 959 195
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">mail</span>
                photohoangdung1974@gmail.com
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">schedule</span>
                7:00 - 18:00
              </li>
              <li className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">local_shipping</span>
                Nhận in và giao hàng toàn quốc
              </li>
            </ul>
          </div>
        </div>
        <div className="mx-auto max-w-[1280px] border-t border-slate-200 pt-6 text-center text-sm text-slate-400">
          © 2026 Photocopy Hoàng Dung. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
