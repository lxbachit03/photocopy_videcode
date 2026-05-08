import { Link, Outlet, createFileRoute, useRouterState } from '@tanstack/react-router'

import { AdminAuthGate } from '../../lib/AdminAuthGate'

export const Route = createFileRoute('/admin/categories')({
  head: () => ({
    meta: [{ title: 'Photocopy Hoàng Dung - Quản lý danh mục' }],
    links: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap',
      },
    ],
  }),
  component: AdminCategoriesRoutePage,
})

const adminNavItems = [
  { icon: 'dashboard', label: 'Tổng quan', active: false, to: '/admin/dashboard' },
  { icon: 'inventory_2', label: 'Sản phẩm', active: false, to: '/admin/products' },
  { icon: 'category', label: 'Danh mục', active: true, to: '/admin/categories' },
  { icon: 'settings', label: 'Cài đặt', active: false },
] as const

const categories = [
  {
    icon: 'badge',
    name: 'Danh thiếp',
    description: 'In danh thiếp giấy mỹ thuật, ép kim, dập nổi, bế hình theo yêu cầu.',
    count: '145 sản phẩm',
    status: 'Hoạt động',
  },
  {
    icon: 'menu_book',
    name: 'Tờ rơi & Brochure',
    description: 'In tờ rơi quảng cáo A4, A5, gấp 2, gấp 3 chất lượng cao.',
    count: '82 sản phẩm',
    status: 'Hoạt động',
  },
  {
    icon: 'auto_stories',
    name: 'Catalogue',
    description: 'In catalogue giới thiệu sản phẩm, đóng kim, dán gáy keo chuyên nghiệp.',
    count: '34 sản phẩm',
    status: 'Hoạt động',
  },
] as const

function AdminCategoriesRoutePage() {
  return (
    <AdminAuthGate>
      <AdminCategoriesPage />
    </AdminAuthGate>
  )
}

function AdminCategoriesPage() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  if (pathname.startsWith('/admin/categories/')) {
    return <Outlet />
  }

  return (
    <div
      className="min-h-screen bg-[#f6f7f8] text-[#0f172a]"
      style={{ fontFamily: 'Inter, Manrope, sans-serif' }}
    >
      <nav className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white px-4 py-6 shadow-sm">
        <div className="mb-8 flex items-center gap-3">
          <span
            className="material-symbols-outlined text-3xl text-[#137fec]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            print
          </span>
          <div>
            <h1 className="text-2xl font-black leading-none tracking-normal text-[#137fec]">
              Photocopy Hoàng Dung
            </h1>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
              Admin Dashboard
            </p>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-2">
          {adminNavItems.map((item) =>
            'to' in item ? (
              <Link
                className={
                  item.active
                    ? 'flex translate-x-1 items-center gap-3 rounded-md border-r-4 border-[#137fec] bg-[#f6f7f8] px-4 py-3 text-sm font-bold text-[#137fec] transition-transform duration-200'
                    : 'flex items-center gap-3 rounded-md px-4 py-3 text-sm font-medium text-slate-500 transition-colors hover:bg-[#f6f7f8] hover:text-[#137fec]'
                }
                key={item.label}
                to={item.to}
              >
                <span
                  className="material-symbols-outlined"
                  style={item.active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            ) : (
              <div
                className="flex items-center gap-3 rounded-md px-4 py-3 text-sm font-medium text-slate-500 transition-colors hover:bg-[#f6f7f8] hover:text-[#137fec]"
                key={item.label}
              >
                <span className="material-symbols-outlined">{item.icon}</span>
                <span>{item.label}</span>
              </div>
            ),
          )}
        </div>

        <div className="mt-auto border-t border-slate-200 pt-6">
          <button className="flex w-full items-center justify-center gap-2 rounded-md bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200">
            <span className="material-symbols-outlined text-sm">help</span>
            Hỗ trợ kỹ thuật
          </button>
          <div className="mt-4 flex items-center gap-3 px-2">
            <img
              alt="Admin Avatar"
              className="h-10 w-10 rounded-full bg-slate-200 object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwyoe3BaY05B5B0Epmie11rGEi_VNgBgky0pfuWhBdo1tz2T8X9dbdsmaNT1-zH9_QNa4u8BO0dQYoFio3p-Xlu366da19MZ7Ebf4s2MOV_p5gu6GJAM7AO03NLvT-lmRIOrxiLB7Vj61u3KjHb1uND0Dw7-I5QeIMv5yMg_TvgOZwDtNKBLLmleCHdMDSdb3H3mbCpz3qjQgTBI3RdnK8almNQ9bh6anM5aw7EdtnFlpTelqxM1hyEUQ15_akfy8WcIE7VDxd7EI"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-slate-900">Admin User</p>
              <p className="truncate text-xs uppercase tracking-[0.08em] text-slate-500">
                admin@photocopyhoangdung.vn
              </p>
            </div>
          </div>
        </div>
      </nav>

      <header className="fixed right-0 top-0 z-40 flex h-16 w-[calc(100%-16rem)] items-center justify-between border-b border-slate-200 bg-white/90 px-6 shadow-sm backdrop-blur-md">
        <div className="flex flex-1 items-center">
          <div className="relative w-96 max-w-full">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-lg text-slate-500">
              search
            </span>
            <input
              className="w-full rounded-md border-none bg-slate-100 py-2 pl-10 pr-4 text-base text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#137fec]"
              placeholder="Tìm kiếm danh mục..."
              type="text"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative p-2 text-slate-600 transition-all duration-150 hover:scale-95 hover:text-[#137fec]">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#137fec]" />
          </button>
          <button className="p-2 text-slate-600 transition-all duration-150 hover:scale-95 hover:text-[#137fec]">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </header>

      <main className="mx-auto ml-64 max-w-7xl px-6 pb-12 pt-24">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="mb-2 text-3xl font-bold text-slate-900">Quản lý danh mục</h2>
            <p className="text-base text-slate-500">
              Xem và quản lý tất cả các danh mục sản phẩm in ấn.
            </p>
          </div>

          <button className="flex items-center gap-2 rounded-md bg-[#137fec] px-6 py-2.5 text-sm font-bold text-white shadow-md transition-colors hover:-translate-y-px hover:bg-blue-600">
            <span className="material-symbols-outlined text-sm">add</span>
            Thêm danh mục mới
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <div
              className="group flex h-full flex-col rounded-lg border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              key={category.name}
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-md bg-blue-50 text-[#137fec]">
                  <span className="material-symbols-outlined text-2xl">{category.icon}</span>
                </div>
                <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <Link
                    className="rounded p-1 text-slate-500 transition-colors hover:bg-blue-50 hover:text-[#137fec]"
                    to="/admin/categories/edit"
                  >
                    <span className="material-symbols-outlined text-sm">edit</span>
                  </Link>
                  <button className="rounded p-1 text-slate-500 transition-colors hover:bg-red-50 hover:text-red-500">
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              </div>

              <h3 className="mb-1 text-xl font-bold text-slate-900">{category.name}</h3>
              <p className="mb-6 flex-grow text-base text-slate-500">{category.description}</p>

              <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm text-slate-400">
                    inventory_2
                  </span>
                  <span className="text-sm font-medium text-slate-600">{category.count}</span>
                </div>
                <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-green-600">
                  {category.status}
                </span>
              </div>
            </div>
          ))}

          <button className="group flex min-h-60 h-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-slate-200 bg-white p-6 text-center shadow-sm transition-all hover:border-[#137fec] hover:bg-blue-50/50">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400 transition-colors group-hover:bg-[#137fec] group-hover:text-white">
              <span className="material-symbols-outlined text-2xl">add</span>
            </div>
            <h3 className="mb-1 text-xl font-bold text-slate-900 transition-colors group-hover:text-[#137fec]">
              Thêm danh mục
            </h3>
            <p className="text-base text-slate-500">Tạo danh mục sản phẩm mới</p>
          </button>
        </div>
      </main>
    </div>
  )
}
