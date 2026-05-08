import { Link, createFileRoute } from '@tanstack/react-router'

import { AdminAuthGate } from '../../../lib/AdminAuthGate'
import { AdminLogoutButton } from '../../../lib/AdminLogoutButton'

export const Route = createFileRoute('/admin/products/edit')({
  head: () => ({
    meta: [{ title: 'Chỉnh sửa sản phẩm - Photocopy Hoàng Dung' }],
    links: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap',
      },
    ],
  }),
  component: AdminProductEditRoutePage,
})

const adminNavItems = [
  { icon: 'dashboard', label: 'Tổng quan', active: false, to: '/admin/dashboard' },
  { icon: 'inventory_2', label: 'Sản phẩm', active: true, to: '/admin/products' },
  { icon: 'category', label: 'Danh mục', active: false, to: '/admin/categories' },
  { icon: 'settings', label: 'Cài đặt', active: false },
] as const

const printFinishes = ['Cán màng mờ', 'Cán màng bóng', 'Ép kim logo', 'Phủ UV định vị'] as const

function AdminProductEditRoutePage() {
  return (
    <AdminAuthGate>
      <AdminProductEditPage />
    </AdminAuthGate>
  )
}

function AdminProductEditPage() {
  return (
    <div
      className="flex min-h-screen bg-[#f6f7f8] text-slate-900 antialiased"
      style={{ fontFamily: 'Inter, Manrope, sans-serif' }}
    >
      <nav className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white px-4 py-6 shadow-sm">
        <div className="mb-8 mt-4 flex flex-col items-center">
          <h1 className="text-3xl font-black text-[#137fec]">Photocopy Hoàng Dung</h1>
          <p className="mt-1 text-sm font-medium text-slate-500">Admin Dashboard</p>
        </div>

        <div className="flex flex-grow flex-col gap-2">
          {adminNavItems.map((item) =>
            'to' in item ? (
              <Link
                className={
                  item.active
                    ? 'flex items-center gap-3 rounded-md border-r-4 border-[#137fec] bg-[#f6f7f8] px-4 py-3 text-sm font-bold text-[#137fec]'
                    : 'flex items-center gap-3 rounded-md px-4 py-3 text-sm font-medium text-slate-500 transition-colors hover:bg-[#f6f7f8] hover:text-[#137fec]'
                }
                key={item.label}
                to={item.to}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                {item.label}
              </Link>
            ) : (
              <div
                className="flex items-center gap-3 rounded-md px-4 py-3 text-sm font-medium text-slate-500 transition-colors hover:bg-[#f6f7f8] hover:text-[#137fec]"
                key={item.label}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                {item.label}
              </div>
            ),
          )}
        </div>

        <div className="mt-auto border-t border-slate-200 pt-4">
          <AdminLogoutButton className="flex w-full items-center justify-center gap-2 rounded-md bg-[#137fec] px-4 py-2 text-sm font-bold text-white transition-transform hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-60" />
        </div>
      </nav>

      <div className="ml-64 flex min-h-screen flex-1 flex-col">
        <header className="fixed right-0 top-0 z-40 flex h-16 w-[calc(100%-16rem)] items-center justify-between border-b border-slate-200 bg-white/90 px-6 shadow-sm backdrop-blur-md">
          <div className="flex items-center">
            <div className="relative w-64">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                search
              </span>
              <input
                className="w-full rounded-full border-none bg-slate-100 py-2 pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#137fec]"
                placeholder="Tìm kiếm..."
                type="text"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 text-[#137fec]">
            <button className="rounded-full p-2 transition-colors hover:bg-[#f6f7f8]">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="flex items-center gap-2 rounded-full p-2 transition-colors hover:bg-[#f6f7f8]">
              <img
                alt="Admin Avatar"
                className="h-8 w-8 rounded-full border border-slate-200"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjHD1KwHJSSPyFzTMUJi3G5rZE-NR6Ppl5s5BJq_v1teLCu65XoavF1r7_l8IfARXDOTb6Y1T_LOQJYS-QT8PjT6uklqYBgIhEOdsonKkpl2J9ToblDd-pNXlR_-NoyrNqZTddThRee3i7w9FFlkRWAH9G9AyPcb9d_NlWD3wXJueH6OvLVt67cWfkA83Jufj03ZNUdPa4_-jePunVc9NXvtc7DfPZxPajZPwCF2htvafrN5H7bKTLDAbKCRIh4pcloh1SGjqe8fw"
              />
            </button>
          </div>
        </header>

        <main className="flex-1 px-6 pb-6 pt-24">
          <div className="mx-auto max-w-5xl">
            <div className="mb-8 flex items-center justify-between">
              <div>
                <Link
                  className="mb-2 flex items-center gap-1 text-sm font-medium text-[#137fec] hover:underline"
                  to="/admin/products"
                >
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  Quay lại danh sách
                </Link>
                <h2 className="text-3xl font-bold text-slate-900">Chỉnh sửa: Danh thiếp Cao cấp</h2>
              </div>
              <div className="flex gap-3">
                <Link
                  className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-600 transition-colors hover:bg-slate-50"
                  to="/admin/products"
                >
                  Hủy
                </Link>
                <button className="rounded-md bg-[#137fec] px-6 py-2 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-px">
                  Lưu thay đổi
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              <div className="space-y-8 lg:col-span-2">
                <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-6 border-b border-slate-100 pb-2 text-xl font-bold text-slate-900">
                    Thông tin chung
                  </h3>
                  <div className="space-y-4">
                    <label className="block">
                      <span className="mb-1 block text-sm font-medium text-slate-600">Tên sản phẩm</span>
                      <input
                        className="w-full rounded-md border border-slate-200 bg-slate-100 px-4 py-2 text-base focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#137fec]"
                        defaultValue="Danh thiếp Cao cấp"
                        type="text"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-sm font-medium text-slate-600">Danh mục</span>
                      <select
                        className="w-full rounded-md border border-slate-200 bg-slate-100 px-4 py-2 text-base text-slate-900 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#137fec]"
                        defaultValue="Danh thiếp"
                      >
                        <option>Danh thiếp</option>
                        <option>Tờ rơi</option>
                        <option>Catalogue</option>
                      </select>
                    </label>

                    <label className="block">
                      <span className="mb-1 block text-sm font-medium text-slate-600">Mô tả chi tiết</span>
                      <textarea
                        className="w-full rounded-md border border-slate-200 bg-slate-100 px-4 py-2 text-base focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#137fec]"
                        defaultValue="Danh thiếp cao cấp in trên giấy mỹ thuật, thể hiện sự sang trọng và chuyên nghiệp cho doanh nghiệp của bạn. Thích hợp cho các giám đốc, nhà quản lý."
                        rows={4}
                      />
                    </label>
                  </div>
                </section>

                <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-6 border-b border-slate-100 pb-2 text-xl font-bold text-slate-900">
                    Thông số kỹ thuật
                  </h3>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-sm font-medium text-slate-600">Kích thước chuẩn</span>
                      <input
                        className="w-full rounded-md border border-slate-200 bg-slate-100 px-4 py-2 text-base focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#137fec]"
                        defaultValue="90 x 50 mm"
                        type="text"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-sm font-medium text-slate-600">Định lượng giấy</span>
                      <input
                        className="w-full rounded-md border border-slate-200 bg-slate-100 px-4 py-2 text-base focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#137fec]"
                        defaultValue="300gsm"
                        type="text"
                      />
                    </label>
                  </div>

                  <div className="mt-4">
                    <span className="mb-2 block text-sm font-medium text-slate-600">
                      Loại giấy (Chọn nhiều)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#137fec] bg-blue-50 px-3 py-2 text-[#137fec]">
                        <input
                          className="text-[#137fec] focus:ring-[#137fec]"
                          defaultChecked
                          type="checkbox"
                        />
                        <span className="text-sm font-medium">Couche</span>
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-2 hover:bg-slate-50">
                        <input className="text-[#137fec] focus:ring-[#137fec]" type="checkbox" />
                        <span className="text-sm font-medium">Bristol</span>
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#137fec] bg-blue-50 px-3 py-2 text-[#137fec]">
                        <input
                          className="text-[#137fec] focus:ring-[#137fec]"
                          defaultChecked
                          type="checkbox"
                        />
                        <span className="text-sm font-medium">Giấy Mỹ Thuật</span>
                      </label>
                    </div>
                  </div>

                  <div className="mt-4">
                    <span className="mb-2 block text-sm font-medium text-slate-600">Gia công sau in</span>
                    <div className="grid grid-cols-2 gap-2">
                      {printFinishes.map((finish) => (
                        <label className="inline-flex items-center gap-2" key={finish}>
                          <input
                            className="rounded text-[#137fec] focus:ring-[#137fec]"
                            defaultChecked={finish === 'Cán màng mờ' || finish === 'Ép kim logo'}
                            type="checkbox"
                          />
                          <span className="text-base text-slate-700">{finish}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </section>
              </div>

              <div className="space-y-8">
                <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 border-b border-slate-100 pb-2 text-xl font-bold text-slate-900">
                    Quản lý Giá
                  </h3>
                  <div className="space-y-4">
                    <label className="block">
                      <span className="mb-1 block text-sm font-medium text-slate-600">
                        Giá cơ bản (VND/Hộp)
                      </span>
                      <div className="relative">
                        <input
                          className="w-full rounded-md border border-slate-200 bg-slate-100 px-4 py-2 text-right text-xl font-bold text-[#137fec] focus:border-transparent focus:outline-none focus:ring-2 focus:ring-[#137fec]"
                          defaultValue="150,000"
                          type="text"
                        />
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base text-slate-500">
                          ₫
                        </span>
                      </div>
                    </label>

                    <div className="rounded-md border border-slate-100 bg-slate-50 p-3">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-600">Trạng thái</span>
                        <span className="rounded-full bg-green-500/10 px-2 py-1 text-xs font-bold uppercase tracking-[0.08em] text-green-600">
                          Đang bán
                        </span>
                      </div>
                      <label className="flex cursor-pointer items-center">
                        <span className="relative">
                          <input className="sr-only" defaultChecked type="checkbox" />
                          <span className="block h-6 w-10 rounded-full bg-[#137fec]" />
                          <span className="absolute left-1 top-1 h-4 w-4 translate-x-4 rounded-full bg-white transition" />
                        </span>
                        <span className="ml-3 text-base text-slate-700">Hiển thị trên web</span>
                      </label>
                    </div>
                  </div>
                </section>

                <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between border-b border-slate-100 pb-2">
                    <h3 className="text-xl font-bold text-slate-900">Thư viện ảnh</h3>
                    <button className="flex items-center gap-1 text-xs font-bold uppercase tracking-[0.08em] text-[#137fec] hover:underline">
                      <span className="material-symbols-outlined text-sm">add_photo_alternate</span>
                      Thêm
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="group relative col-span-2 aspect-video overflow-hidden rounded-md border border-slate-200">
                      <img
                        alt="Premium Business Card"
                        className="h-full w-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdpEvX3apv3DsIzRFvBufvQ_I9DfxqT07dssAEBmDtokMo_gJAOuw6IzIvN6QUUI3FYf2d9Zx5If1pWU_CrRyOxt1Hsv6YrMgQqEJdjWIycARy0HsiF6vYIGZZn3VRoI94tRpeeF7pa4g8cC_i1Z9DXBkQRIXZdcgZVW2_ZcPMmhVJlm1SFHImtILcCHFXJRul5-o0u-iwZPhTlO_mXgOmnnx9iHxLlQCbYln_qpL6DG2YbFNbRLWOkKDcje5WJJmmdY2IavUzy-I"
                      />
                      <div className="absolute inset-0 flex items-center justify-center gap-2 bg-slate-900/50 opacity-0 transition-opacity group-hover:opacity-100">
                        <button className="rounded-full bg-white p-2 text-slate-700 shadow-sm hover:text-[#137fec]">
                          <span className="material-symbols-outlined text-sm">edit</span>
                        </button>
                        <button className="rounded-full bg-white p-2 text-slate-700 shadow-sm hover:text-red-500">
                          <span className="material-symbols-outlined text-sm">delete</span>
                        </button>
                      </div>
                      <span className="absolute left-2 top-2 rounded bg-slate-900/80 px-2 py-1 text-xs font-bold uppercase tracking-[0.08em] text-white">
                        Ảnh đại diện
                      </span>
                    </div>

                    <div className="group relative aspect-square overflow-hidden rounded-md border border-slate-200">
                      <img
                        alt="Stack of Business Cards"
                        className="h-full w-full object-cover"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAyPr6drY_-tmBbT6sl5gevZ85tJ5VvOcepdyLa_hrTBWyZI3xRFglb7327NXkavJeIIu8pXg10ll5yrMzP6gB6tvRvOSM4MSfVkfez-n2KN2Y1Ks65zBm3hosVJv17tbSd0Orjl0krgwMbcP44oRqXhieVwiKGX-pEGJSxQSHLx4VZLUjkqhTTbXIBHtWX7pye0JMPXHdgvmlJ4HcMDkwmGQ-oeCuiwz8sc66Sla1wt96c33dZdtRm8lB76ZO8ETaXrldoI3jJaaU"
                      />
                      <div className="absolute inset-0 flex items-center justify-center gap-2 bg-slate-900/50 opacity-0 transition-opacity group-hover:opacity-100">
                        <button className="rounded-full bg-white p-1.5 text-slate-700 shadow-sm hover:text-red-500">
                          <span className="material-symbols-outlined text-xs">delete</span>
                        </button>
                      </div>
                    </div>

                    <button className="flex aspect-square flex-col items-center justify-center rounded-md border-2 border-dashed border-slate-300 text-slate-500 transition-colors hover:border-[#137fec] hover:bg-slate-50 hover:text-[#137fec]">
                      <span className="material-symbols-outlined mb-1">cloud_upload</span>
                      <span className="text-xs font-bold uppercase tracking-[0.08em]">Tải lên</span>
                    </button>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
