import { Link, Outlet, createFileRoute, useRouterState } from '@tanstack/react-router'

import { AdminAuthGate } from '../../lib/AdminAuthGate'

export const Route = createFileRoute('/admin/products')({
  head: () => ({
    meta: [{ title: 'Photocopy Hoàng Dung - Quản lý sản phẩm' }],
    links: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap',
      },
    ],
  }),
  component: AdminProductsRoutePage,
})

const adminNavItems = [
  { icon: 'dashboard', label: 'Tổng quan', active: false, to: '/admin/dashboard' },
  { icon: 'inventory_2', label: 'Sản phẩm', active: true, to: '/admin/products' },
  { icon: 'category', label: 'Danh mục', active: false, to: '/admin/categories' },
  { icon: 'settings', label: 'Cài đặt', active: false },
] as const

type Product = {
  name: string
  details: string
  category: string
  price: string
  unit: string
  status: string
  statusTone: 'active' | 'inactive'
  image?: string
}

const products: readonly Product[] = [
  {
    name: 'Danh thiếp tiêu chuẩn',
    details: 'Giấy Couche 300gsm, Cán mờ',
    category: 'In ấn văn phòng',
    price: '120.000 ₫',
    unit: '/ hộp',
    status: 'Đang bán',
    statusTone: 'active',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB6wnBwLJSc6jM6705d7cB-V_XAUl_8DVP3qEaqk1JAmRFooUJk1SeysrbcR2K3WBO7lX7OL6xkTUIdwj6jVH6XLbIpTrAklV_R3m3ynIQxCZU4SGN33F54ZrZeVxm5hcI6cAPjj7bFatQdyp7jwJLhpEw9gs7xT8BE8xWQDg0LnSXxIV2aALVyW5nOqM29BVn_8gMnmOr0rfzFojRDEPZybHOMppVDFzLfpPeXrEtoVA4-7GvmEl46q-TTj-h3yRu-H6yOFvoWcx8',
  },
  {
    name: 'Tờ rơi A4 / A5',
    details: 'In Offset 4 màu, Giấy C150',
    category: 'Ấn phẩm quảng cáo',
    price: '850 ₫',
    unit: '/ tờ',
    status: 'Đang bán',
    statusTone: 'active',
    image:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB6EIDQSo3Pr_6Y4RneGO32yxyFa1CKo6K_2PBQJVY7hA3UGdcYufHlt2GXVHVJb-RZfpyLHjEngRAaGB0Z5iKPPFC4w-Q63vrHzRWNlFNgS-yM-tlq6fToLwytgleZfYzWgabLiZSh3uXLb6bw3yUPiyOUFg9FI4R883IG7rpF5nVgN2veRFUSDO1DR3pBBUqMEZmfLq50iuj8230OwrbbrU5HLNhJwzAdWWQ3bddm_MRbjmXvejJfQpOcll5mMWSN2OHaCf3y8lM',
  },
  {
    name: 'Catalogue Doanh Nghiệp',
    details: 'Bìa C250, Ruột C150, Đóng kim',
    category: 'Ấn phẩm quảng cáo',
    price: '35.000 ₫',
    unit: '/ cuốn',
    status: 'Tạm ngưng',
    statusTone: 'inactive',
  },
] as const

function AdminProductsRoutePage() {
  return (
    <AdminAuthGate>
      <AdminProductsPage />
    </AdminAuthGate>
  )
}

function AdminProductsPage() {
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  if (pathname.startsWith('/admin/products/')) {
    return <Outlet />
  }

  return (
    <div
      className="min-h-screen bg-[#f6f7f8] text-[#0f172a]"
      style={{ fontFamily: 'Inter, Manrope, sans-serif' }}
    >
      <nav className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white px-4 py-6 shadow-sm">
        <div className="mb-8 flex flex-col px-2">
          <span className="text-3xl font-black text-[#137fec]">Photocopy Hoàng Dung</span>
          <span className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
            Admin Dashboard
          </span>
        </div>

        <ul className="flex flex-grow flex-col gap-2">
          {adminNavItems.map((item) => (
            <li key={item.label}>
              {'to' in item ? (
                <Link
                  className={
                    item.active
                      ? 'block translate-x-1 rounded-md border-r-4 border-[#137fec] bg-[#f6f7f8] px-3 py-2.5 font-bold text-[#137fec] transition-transform duration-200'
                      : 'block rounded-md px-3 py-2.5 text-slate-500 transition-colors hover:bg-[#f6f7f8] hover:text-[#137fec]'
                  }
                  to={item.to}
                >
                  <div className="flex items-center gap-3 text-sm font-medium">
                    <span className="material-symbols-outlined">{item.icon}</span>
                    <span>{item.label}</span>
                  </div>
                </Link>
              ) : (
                <div
                className={
                  item.active
                    ? 'translate-x-1 rounded-md border-r-4 border-[#137fec] bg-[#f6f7f8] px-3 py-2.5 font-bold text-[#137fec] transition-transform duration-200'
                    : 'rounded-md px-3 py-2.5 text-slate-500 transition-colors hover:bg-[#f6f7f8] hover:text-[#137fec]'
                }
              >
                <div className="flex items-center gap-3 text-sm font-medium">
                  <span className="material-symbols-outlined">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
              </div>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-auto border-t border-slate-200 pt-4">
          <div className="mb-4 flex items-center gap-3 px-2">
            <div className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full border border-slate-300 bg-slate-200">
              <img
                alt="Admin Avatar"
                className="h-full w-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdHvKHatqMzj7EjCVA-r25EmLCfaMZQasnqeTtN9fPMVsYN99bttu4Du_tEb0iSNhLs1W1ta1YfCNla4WGm7Be5kPcc1fnC-m0JMvFpJCvFTijp968J8ZMFoHslXee7i96HLKTT38tK5CVR7w3k0us8G736nUpltNTH-fEWVS0ivm8GtLWbR1AccA4U7D97ZIxD93dieXYwDAumyOglI6Lqk5WwBO1L2WA4M1kmvtzb_j5U6l8_U6KezpT5QcAxroaepje1U94VNg"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-bold text-slate-900">Admin User</span>
              <span className="text-xs uppercase tracking-[0.08em] text-slate-500">
                Quản trị viên
              </span>
            </div>
          </div>

          <button className="flex w-full items-center justify-center gap-2 rounded-sm bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200 hover:text-[#137fec]">
            <span className="material-symbols-outlined text-[18px]">support_agent</span>
            <span>Hỗ trợ kỹ thuật</span>
          </button>
        </div>
      </nav>

      <div className="ml-64 min-h-screen w-[calc(100%-16rem)]">
        <header className="fixed right-0 top-0 z-40 flex h-16 w-[calc(100%-16rem)] items-center justify-between border-b border-slate-200 bg-white/90 px-6 shadow-sm backdrop-blur-md">
          <div className="flex flex-1 items-center">
            <div className="relative w-full max-w-md">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                search
              </span>
              <input
                className="w-full rounded-sm border border-transparent bg-[#f6f7f8] py-2 pl-10 pr-4 text-base text-slate-900 transition-colors focus:border-[#137fec] focus:bg-white focus:outline-none"
                placeholder="Tìm kiếm nhanh..."
                type="text"
              />
            </div>
          </div>

          <div className="flex items-center gap-4 text-slate-600">
            <button className="relative rounded-full p-2 transition-all duration-150 hover:scale-95 hover:bg-slate-100 hover:text-[#137fec]">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border border-white bg-[#137fec]" />
            </button>
            <button className="rounded-full p-2 transition-all duration-150 hover:scale-95 hover:bg-slate-100 hover:text-[#137fec]">
              <span className="material-symbols-outlined">account_circle</span>
            </button>
          </div>
        </header>

        <main className="mx-auto mt-16 flex w-full max-w-7xl flex-col gap-4 p-6">
          <div className="mb-2 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">Quản lý sản phẩm</h1>
              <p className="mt-1 text-base text-slate-500">
                Xem, thêm, sửa, xóa các ấn phẩm trong hệ thống.
              </p>
            </div>

            <button className="flex items-center gap-2 rounded-sm bg-[#137fec] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-px hover:shadow-md">
              <span className="material-symbols-outlined text-[18px]">add</span>
              <span>Thêm sản phẩm mới</span>
            </button>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4 shadow-sm md:flex-row">
            <div className="relative w-full md:w-80">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-slate-400">
                search
              </span>
              <input
                className="w-full rounded-sm border border-slate-300 py-2 pl-10 pr-4 text-sm transition-shadow focus:border-[#137fec] focus:outline-none focus:ring-1 focus:ring-[#137fec]"
                placeholder="Tìm tên sản phẩm, mã SKU..."
                type="text"
              />
            </div>

            <div className="flex w-full items-center gap-3 md:w-auto">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[20px] text-slate-500">
                  filter_list
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.08em] text-slate-600">
                  Lọc theo:
                </span>
              </div>

              <select className="rounded-sm border border-slate-300 bg-white py-2 pl-3 pr-8 text-sm focus:border-[#137fec] focus:outline-none">
                <option value="all">Tất cả danh mục</option>
                <option value="office">In ấn văn phòng</option>
                <option value="marketing">Ấn phẩm quảng cáo</option>
                <option value="packaging">Bao bì giấy</option>
              </select>

              <select className="rounded-sm border border-slate-300 bg-white py-2 pl-3 pr-8 text-sm focus:border-[#137fec] focus:outline-none">
                <option value="all">Tất cả trạng thái</option>
                <option value="active">Đang bán</option>
                <option value="inactive">Ngừng kinh doanh</option>
              </select>
            </div>
          </div>

          <div className="flex-grow overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full whitespace-nowrap border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#f6f7f8]">
                    <th className="w-12 py-3 px-4 text-center text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                      <input
                        className="rounded border-slate-300 text-[#137fec] focus:ring-[#137fec]"
                        type="checkbox"
                      />
                    </th>
                    <th className="py-3 px-4 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                      Hình ảnh
                    </th>
                    <th className="py-3 px-4 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                      Tên sản phẩm
                    </th>
                    <th className="py-3 px-4 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                      Danh mục
                    </th>
                    <th className="py-3 px-4 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                      Giá cơ bản
                    </th>
                    <th className="py-3 px-4 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                      Trạng thái
                    </th>
                    <th className="py-3 px-4 text-right text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
                      Thao tác
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-200 text-base">
                  {products.map((product) => (
                    <tr className="group transition-colors hover:bg-slate-50" key={product.name}>
                      <td className="px-4 py-3 text-center">
                        <input
                          className="rounded border-slate-300 text-[#137fec] focus:ring-[#137fec]"
                          type="checkbox"
                        />
                      </td>
                      <td className="px-4 py-3">
                        {product.image ? (
                          <div className="h-12 w-12 overflow-hidden rounded border border-slate-200 bg-white">
                            <div
                              className="h-full w-full bg-cover bg-center"
                              style={{ backgroundImage: `url('${product.image}')` }}
                            />
                          </div>
                        ) : (
                          <div className="flex h-12 w-12 items-center justify-center rounded border border-slate-200 bg-slate-50 text-slate-300">
                            <span className="material-symbols-outlined text-[24px]">
                              menu_book
                            </span>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-900">{product.name}</span>
                          <span className="text-xs text-slate-500">{product.details}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-medium text-slate-900">
                        {product.price}{' '}
                        <span className="text-sm font-normal text-slate-500">{product.unit}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={
                            product.statusTone === 'active'
                              ? 'inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-2.5 py-1 text-xs text-green-600'
                              : 'inline-flex items-center gap-1.5 rounded-full bg-slate-500/10 px-2.5 py-1 text-xs text-slate-600'
                          }
                        >
                          <span
                            className={
                              product.statusTone === 'active'
                                ? 'h-1.5 w-1.5 rounded-full bg-green-500'
                                : 'h-1.5 w-1.5 rounded-full bg-slate-400'
                            }
                          />
                          {product.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 transition-opacity group-hover:opacity-100">
                          <Link
                            className="rounded p-1.5 text-slate-400 transition-colors hover:bg-[#137fec]/10 hover:text-[#137fec]"
                            title="Sửa"
                            to="/admin/products/edit"
                          >
                            <span className="material-symbols-outlined text-[20px]">edit</span>
                          </Link>
                          <button
                            className="rounded p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
                            title="Xóa"
                          >
                            <span className="material-symbols-outlined text-[20px]">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between border-t border-slate-200 bg-[#f6f7f8] px-4 py-3">
              <span className="text-xs uppercase tracking-[0.08em] text-slate-500">
                Hiển thị 1-3 của 24 sản phẩm
              </span>
              <div className="flex items-center gap-1">
                <button className="p-1 text-slate-400 disabled:opacity-50" disabled>
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded bg-[#137fec] text-xs font-bold text-white">
                  1
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200">
                  2
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200">
                  3
                </button>
                <span className="mx-1 text-slate-400">...</span>
                <button className="p-1 text-slate-400 transition-colors hover:text-[#137fec]">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          </div>

          <div className="pb-2 text-sm text-slate-500">
            <Link className="font-medium text-[#137fec] hover:underline" to="/">
              Quay lại website
            </Link>
          </div>
        </main>
      </div>
    </div>
  )
}
