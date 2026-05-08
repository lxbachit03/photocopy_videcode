import { Link, createFileRoute } from '@tanstack/react-router'

import { AdminAuthGate } from '../../lib/AdminAuthGate'

export const Route = createFileRoute('/admin/dashboard')({
  head: () => ({
    meta: [{ title: 'Photocopy Hoàng Dung - Admin Dashboard' }],
    links: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap',
      },
    ],
  }),
  component: AdminDashboardRoutePage,
})

const adminNavItems = [
  { icon: 'dashboard', label: 'Tổng quan', active: true, to: '/admin/dashboard' },
  { icon: 'inventory_2', label: 'Sản phẩm', active: false, to: '/admin/products' },
  { icon: 'category', label: 'Danh mục', active: false, to: '/admin/categories' },
  { icon: 'settings', label: 'Cài đặt', active: false },
] as const

const metrics = [
  {
    label: 'Tổng Sản phẩm',
    value: '1,248',
    helper: '+12% so với tháng trước',
    helperIcon: 'trending_up',
    helperClass: 'text-green-600',
    icon: 'inventory_2',
    iconClass: 'bg-blue-50 text-[#137fec]',
  },
  {
    label: 'Tổng Danh mục',
    value: '36',
    helper: 'Không đổi',
    helperIcon: 'horizontal_rule',
    helperClass: 'text-slate-500',
    icon: 'category',
    iconClass: 'bg-slate-100 text-slate-600',
  },
  {
    label: 'Đơn hàng chờ xử lý',
    value: '18',
    helper: 'Cần xem xét ngay',
    helperIcon: 'error_outline',
    helperClass: 'text-yellow-400',
    icon: 'pending_actions',
    iconClass: 'bg-yellow-50 text-yellow-400',
  },
] as const

const activities = [
  {
    action: 'Thêm mới',
    item: 'Hộp giấy Carton In Offset',
    actor: 'Admin User',
    time: '10 phút trước',
    status: 'Thành công',
    statusClass: 'bg-green-100 text-green-600',
    icon: 'add',
    iconClass: 'bg-blue-50 text-[#137fec]',
  },
  {
    action: 'Cập nhật giá',
    item: 'Túi giấy Kraft 250gsm',
    actor: 'Admin User',
    time: '1 giờ trước',
    status: 'Thành công',
    statusClass: 'bg-green-100 text-green-600',
    icon: 'edit',
    iconClass: 'bg-slate-100 text-slate-600',
  },
  {
    action: 'Xóa sản phẩm',
    item: 'Mẫu thiệp cưới cũ 2022',
    actor: 'Admin User',
    time: 'Hôm qua, 14:30',
    status: 'Đã xử lý',
    statusClass: 'bg-slate-100 text-slate-600',
    icon: 'delete',
    iconClass: 'bg-red-50 text-red-500',
  },
  {
    action: 'Thêm danh mục',
    item: 'Bao bì Thực phẩm',
    actor: 'Admin User',
    time: 'Hôm qua, 09:15',
    status: 'Thành công',
    statusClass: 'bg-green-100 text-green-600',
    icon: 'add',
    iconClass: 'bg-blue-50 text-[#137fec]',
  },
] as const

function AdminDashboardRoutePage() {
  return (
    <AdminAuthGate>
      <AdminDashboardPage />
    </AdminAuthGate>
  )
}

function AdminDashboardPage() {
  return (
    <div
      className="min-h-screen bg-[#f6f7f8] text-[#0f172a] antialiased"
      style={{ fontFamily: 'Inter, Manrope, sans-serif' }}
    >
      <nav className="fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-slate-200 bg-white px-4 py-6 shadow-sm">
        <div className="mb-8 flex flex-col items-center justify-center">
          <span className="mb-2 text-3xl font-black text-[#137fec]">Photocopy Hoàng Dung</span>
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500">
            Admin Dashboard
          </span>
        </div>

        <ul className="flex flex-grow flex-col gap-2">
          {adminNavItems.map((item) =>
            'to' in item ? (
              <li key={item.label}>
                <Link
                  className={
                    item.active
                      ? 'flex items-center gap-3 rounded-md border-r-4 border-[#137fec] bg-[#f6f7f8] px-4 py-3 font-bold text-[#137fec] transition-colors'
                      : 'flex items-center gap-3 rounded-md px-4 py-3 text-slate-500 transition-colors hover:bg-[#f6f7f8] hover:text-[#137fec]'
                  }
                  to={item.to}
                >
                  <span
                    className="material-symbols-outlined"
                    style={item.active ? { fontVariationSettings: "'FILL' 1" } : undefined}
                  >
                    {item.icon}
                  </span>
                  <span className="text-sm font-medium">{item.label}</span>
                </Link>
              </li>
            ) : (
              <li key={item.label}>
                <div className="flex items-center gap-3 rounded-md px-4 py-3 text-slate-500 transition-colors hover:bg-[#f6f7f8] hover:text-[#137fec]">
                  <span className="material-symbols-outlined">{item.icon}</span>
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
              </li>
            ),
          )}
        </ul>

        <div className="mt-auto border-t border-slate-200 pt-6">
          <div className="mb-4 flex items-center gap-3">
            <img
              alt="Admin Avatar"
              className="h-10 w-10 rounded-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAiAYz03unJUNpOl8eRRAKvZSgvboMer85l_TJrD4sCXtb2ZFKQ2OqoTBhXqOv4r7h8isg1ioBRNfPN7LVNj6Jrs88wl28ICIOl6pOSYcTeVgN0aYYsszvyAVippGB78fK3-45tgA1PEyTNGRM4f6ju6NVA5AY_mlz-M4HJ17vSIOqW7VoV-4DxeKWftjtQHZZHz6vDiZrkVPinuzC3QsVo7WdLF73EpZdnO2hSZHFkob7l-ph-B2p2pa5zRzw32ZWnaFVrU053Peg"
            />
            <div>
              <p className="text-sm font-bold">Admin User</p>
              <p className="text-xs uppercase tracking-[0.08em] text-slate-500">Quản trị viên</p>
            </div>
          </div>

          <button className="flex w-full items-center justify-center gap-2 rounded-md bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200">
            <span className="material-symbols-outlined text-sm">help</span>
            Hỗ trợ kỹ thuật
          </button>
        </div>
      </nav>

      <header className="fixed right-0 top-0 z-40 ml-64 flex h-16 w-[calc(100%-16rem)] items-center justify-between border-b border-slate-200 bg-white/90 px-6 shadow-sm backdrop-blur-md">
        <div className="max-w-md flex-1">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
              search
            </span>
            <input
              className="w-full rounded-md border-none bg-slate-100 py-2 pl-10 pr-4 text-base text-slate-600 focus:outline-none focus:ring-1 focus:ring-[#137fec]"
              placeholder="Tìm kiếm nhanh..."
              type="text"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative text-slate-600 transition-all duration-150 active:scale-95 hover:text-[#137fec]">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute right-0 top-0 h-2 w-2 rounded-full border border-white bg-[#137fec]" />
          </button>
          <button className="text-slate-600 transition-all duration-150 active:scale-95 hover:text-[#137fec]">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </header>

      <main className="ml-64 max-w-7xl px-6 pb-16 pt-24">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h1 className="mb-2 text-3xl font-bold text-slate-900">Xin chào, Admin!</h1>
            <p className="text-base text-slate-500">
              Dưới đây là tổng quan hoạt động kinh doanh hôm nay.
            </p>
          </div>

          <button className="flex items-center gap-2 rounded-md bg-[#137fec] px-6 py-2 text-sm font-bold text-white shadow-md transition-transform hover:-translate-y-px">
            <span className="material-symbols-outlined">add</span>
            Thêm sản phẩm mới
          </button>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {metrics.map((metric) => (
            <div
              className="flex items-start justify-between rounded-lg border border-slate-100 bg-white p-6 shadow-sm"
              key={metric.label}
            >
              <div>
                <p className="mb-1 text-sm font-medium text-slate-500">{metric.label}</p>
                <h3 className="text-4xl font-bold text-slate-900">{metric.value}</h3>
                <p className={`mt-2 flex items-center gap-1 text-xs font-bold ${metric.helperClass}`}>
                  <span className="material-symbols-outlined text-[14px]">{metric.helperIcon}</span>
                  {metric.helper}
                </p>
              </div>

              <div className={`flex h-12 w-12 items-center justify-center rounded-full ${metric.iconClass}`}>
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {metric.icon}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-lg border border-slate-100 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
            <h2 className="text-xl font-bold text-slate-900">Hoạt động gần đây</h2>
            <a className="flex items-center gap-1 text-sm font-medium text-[#137fec] hover:underline" href="#">
              Xem tất cả
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50 text-sm font-medium text-slate-500">
                  <th className="px-6 py-3 font-medium">Hành động</th>
                  <th className="px-6 py-3 font-medium">Sản phẩm / Hạng mục</th>
                  <th className="px-6 py-3 font-medium">Người thực hiện</th>
                  <th className="px-6 py-3 font-medium">Thời gian</th>
                  <th className="px-6 py-3 text-right font-medium">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-base text-slate-600">
                {activities.map((activity) => (
                  <tr className="transition-colors hover:bg-slate-50" key={`${activity.action}-${activity.item}`}>
                    <td className="flex items-center gap-3 px-6 py-4">
                      <div className={`flex h-8 w-8 items-center justify-center rounded ${activity.iconClass}`}>
                        <span className="material-symbols-outlined text-[18px]">
                          {activity.icon}
                        </span>
                      </div>
                      {activity.action}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-900">{activity.item}</td>
                    <td className="px-6 py-4">{activity.actor}</td>
                    <td className="px-6 py-4 text-slate-500">{activity.time}</td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.08em] ${activity.statusClass}`}
                      >
                        {activity.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  )
}
