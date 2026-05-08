import { Link, createFileRoute } from '@tanstack/react-router'

import { AdminAuthGate } from '../../../lib/AdminAuthGate'

export const Route = createFileRoute('/admin/categories/edit')({
  head: () => ({
    meta: [{ title: 'Chỉnh sửa danh mục - Photocopy Hoàng Dung' }],
    links: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap',
      },
    ],
  }),
  component: AdminCategoryEditRoutePage,
})

const adminNavItems = [
  { icon: 'dashboard', label: 'Tổng quan', active: false, to: '/admin/dashboard' },
  { icon: 'inventory_2', label: 'Sản phẩm', active: false, to: '/admin/products' },
  { icon: 'category', label: 'Danh mục', active: true, to: '/admin/categories' },
  { icon: 'settings', label: 'Cài đặt', active: false },
] as const

function AdminCategoryEditRoutePage() {
  return (
    <AdminAuthGate>
      <AdminCategoryEditPage />
    </AdminAuthGate>
  )
}

function AdminCategoryEditPage() {
  return (
    <div
      className="min-h-screen bg-[#f6f7f8] text-slate-900"
      style={{ fontFamily: 'Inter, Manrope, sans-serif' }}
    >
      <aside className="fixed left-0 top-0 z-50 h-screen w-64 border-r border-slate-200 bg-white text-sm font-medium shadow-sm">
        <div className="flex h-full flex-col px-4 py-6">
          <div className="mb-8 px-2">
            <span className="text-3xl font-black text-[#137fec]">Photocopy Hoàng Dung</span>
            <p className="mt-1 text-sm font-medium text-slate-500">Admin Dashboard</p>
          </div>

          <nav className="flex-1 space-y-1">
            {adminNavItems.map((item) =>
              'to' in item ? (
                <Link
                  className={
                    item.active
                      ? 'flex translate-x-1 items-center gap-3 rounded-l-md border-r-4 border-[#137fec] bg-[#f6f7f8] px-3 py-2 font-bold text-[#137fec] transition-transform duration-200'
                      : 'flex items-center gap-3 rounded-md px-3 py-2 text-slate-500 transition-colors hover:bg-[#f6f7f8] hover:text-[#137fec]'
                  }
                  key={item.label}
                  to={item.to}
                >
                  <span className="material-symbols-outlined">{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ) : (
                <div
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-slate-500 transition-colors hover:bg-[#f6f7f8] hover:text-[#137fec]"
                  key={item.label}
                >
                  <span className="material-symbols-outlined">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              ),
            )}
          </nav>

          <div className="mt-auto border-t border-slate-100 pt-6">
            <button className="flex w-full items-center justify-center gap-2 rounded-md bg-[#137fec] py-2.5 font-bold text-white shadow-md transition-all hover:-translate-y-px">
              <span className="material-symbols-outlined text-[20px]">support_agent</span>
              <span>Hỗ trợ kỹ thuật</span>
            </button>
            <div className="mt-6 flex items-center gap-3 px-2">
              <img
                alt="Admin Avatar"
                className="h-10 w-10 rounded-full border-2 border-white shadow-sm"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB_clTlUgG9cRiyOgFnKezFeFha_iamcD8mz6fkoT_L7DNtijWfyr7QCqIpAIX97c4vM54MJ1OXx57keOAWRIYkBZmQGvgqJDbkn2k4M14OcGi-YgPztfZmzR39GcsFmui_eJgffuDS_RHOZdmKC6mQarTTQ7PJUTfLcm1fd1cnweouYFdW11wi-Iu1q6W0R_tb9J-FlIqtdUulXPUsT0qw6LKn8ix990akXS9IKC0iX9-5hZR9jYamYiYYu0yqupuE0OD3rBgpuc"
              />
              <div className="flex flex-col">
                <span className="text-sm font-bold text-slate-900">Admin</span>
                <span className="text-xs text-slate-500">Quản trị viên</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <header className="fixed right-0 top-0 z-40 ml-64 h-16 w-[calc(100%-16rem)] border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur-md">
        <div className="flex h-full items-center justify-between px-6">
          <div className="max-w-md flex-1">
            <div className="group relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#137fec]">
                search
              </span>
              <input
                className="w-full rounded-md border-none bg-slate-100 py-2 pl-10 pr-4 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#137fec]/20"
                placeholder="Tìm kiếm hệ thống..."
                type="text"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-slate-600 transition-all hover:scale-95 hover:text-[#137fec]">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full border-2 border-white bg-red-500" />
            </button>
            <button className="p-2 text-slate-600 transition-all hover:scale-95 hover:text-[#137fec]">
              <span className="material-symbols-outlined">account_circle</span>
            </button>
          </div>
        </div>
      </header>

      <main className="ml-64 min-h-screen px-6 pb-12 pt-24">
        <div className="mx-auto max-w-[1000px]">
          <Link
            className="group mb-6 inline-flex items-center text-sm font-medium text-[#137fec] hover:underline"
            to="/admin/categories"
          >
            <span className="material-symbols-outlined mr-1 text-[18px] transition-transform group-hover:-translate-x-1">
              arrow_back
            </span>
            Quay lại danh mục
          </Link>

          <div className="mb-10 flex flex-col gap-2">
            <h1 className="text-3xl font-bold text-slate-900">Chỉnh sửa danh mục: Danh thiếp</h1>
            <p className="text-base text-slate-500">
              Cập nhật thông tin chi tiết và cấu hình hiển thị cho danh mục in ấn.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <section className="rounded-lg border border-slate-200/60 bg-white p-8 shadow-sm">
                <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
                  <span className="material-symbols-outlined text-[#137fec]">edit_note</span>
                  Thông tin chung
                </h2>
                <div className="space-y-6">
                  <label className="block space-y-2">
                    <span className="block text-sm font-bold text-slate-700">
                      Tên danh mục <span className="text-red-500">*</span>
                    </span>
                    <input
                      className="w-full rounded-md border border-slate-200 bg-slate-100 p-3 text-base transition-all focus:border-[#137fec] focus:outline-none focus:ring-2 focus:ring-[#137fec]/20"
                      defaultValue="Danh thiếp"
                      type="text"
                    />
                  </label>

                  <label className="block space-y-2">
                    <span className="block text-sm font-bold text-slate-700">Mô tả chi tiết</span>
                    <textarea
                      className="w-full rounded-md border border-slate-200 bg-slate-100 p-3 text-base transition-all focus:border-[#137fec] focus:outline-none focus:ring-2 focus:ring-[#137fec]/20"
                      defaultValue="In danh thiếp chuyên nghiệp với nhiều chất liệu giấy cao cấp, đa dạng hiệu ứng như ép kim, phủ UV, cán mờ. Giải pháp tối ưu cho cá nhân và doanh nghiệp."
                      placeholder="Nhập mô tả ngắn về danh mục này để hiển thị cho khách hàng..."
                      rows={5}
                    />
                  </label>
                </div>
              </section>

              <section className="rounded-lg border border-slate-200/60 bg-white p-8 shadow-sm">
                <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
                  <span className="material-symbols-outlined text-[#137fec]">palette</span>
                  Hình ảnh & Biểu tượng
                </h2>
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <div className="space-y-4">
                    <span className="block text-sm font-bold text-slate-700">
                      Biểu tượng Material
                    </span>
                    <div className="flex items-center gap-4">
                      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-[#137fec]/10 text-[#137fec]">
                        <span className="material-symbols-outlined text-[32px]">contact_page</span>
                      </div>
                      <button className="rounded-md border border-slate-200 px-4 py-2 text-sm transition-all hover:bg-slate-50">
                        Thay đổi icon
                      </button>
                    </div>
                    <p className="text-xs text-slate-500">
                      Biểu tượng hiển thị trên menu và các danh sách rút gọn.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <span className="block text-sm font-bold text-slate-700">Hình ảnh thu nhỏ</span>
                    <button className="group relative flex aspect-video w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 transition-all hover:bg-slate-100/50">
                      <img
                        alt="Business cards category thumbnail"
                        className="absolute inset-0 h-full w-full object-cover opacity-20"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJorNl5VAaU0i7bDaOCho_1NTUcOBvgcAoa_JikNDRYx6fs4IgnNF1NEEN3Mrkr48W7iUwD8TLO1yE2HHPCUdD2BQRKPWphQjPliUTh2lMZfnmfLPhLneCB1dPOUo5B-JdPVrE7qZ_D33U8PjzSWHVhNg064lYr8QhWOLVToOUHGP0lyWW70Wds7QVrkKJq1V0rxo_mXgyQPOJMW33pc76thH4fMiiskX7kzJneSksAKCvEhhNu3_acxdYooitTsrCcUzbW7mWtnE"
                      />
                      <span className="material-symbols-outlined z-10 mb-2 text-[40px] text-slate-400">
                        cloud_upload
                      </span>
                      <span className="z-10 text-sm font-medium text-slate-600">Tải ảnh lên</span>
                      <span className="z-10 mt-1 text-xs text-slate-400">PNG, JPG tối đa 5MB</span>
                    </button>
                  </div>
                </div>
              </section>
            </div>

            <div className="space-y-6">
              <section className="sticky top-24 rounded-lg border border-slate-200/60 bg-white p-6 shadow-sm">
                <h2 className="mb-6 text-xl font-bold">Trạng thái</h2>
                <div className="space-y-6">
                  <div className="flex items-center justify-between rounded-md bg-[#f6f7f8] p-3">
                    <span className="text-sm font-bold text-slate-700">Đang hoạt động</span>
                    <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-green-500">
                      <span className="sr-only">Bật trạng thái</span>
                      <span className="inline-block h-4 w-4 translate-x-6 rounded-full bg-white transition" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Cập nhật lần cuối:</span>
                      <span className="font-medium text-slate-900">15/10/2023</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Bởi:</span>
                      <span className="font-medium text-slate-900">Quản trị viên</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t border-slate-100 pt-6">
                    <button className="w-full rounded-md bg-[#137fec] py-3 font-bold text-white shadow-md transition-all hover:-translate-y-px">
                      Lưu thay đổi
                    </button>
                    <Link
                      className="w-full rounded-md border border-slate-200 bg-white py-3 text-center font-bold text-slate-600 transition-all hover:bg-slate-50"
                      to="/admin/categories"
                    >
                      Hủy bỏ
                    </Link>
                  </div>

                  <div className="pt-4">
                    <button className="flex w-full items-center justify-center gap-2 text-sm text-red-500 transition-colors hover:text-red-600">
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                      Xóa danh mục này
                    </button>
                  </div>
                </div>
              </section>

              <div className="rounded-lg border border-[#137fec]/20 bg-[#137fec]/10 p-6">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.08em] text-[#137fec]">
                  Xem trước hiển thị
                </p>
                <div className="rounded-md bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-[#137fec]/10 text-[#137fec]">
                      <span className="material-symbols-outlined">contact_page</span>
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Danh thiếp</h4>
                      <p className="text-xs text-slate-500">24 mẫu thiết kế</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
