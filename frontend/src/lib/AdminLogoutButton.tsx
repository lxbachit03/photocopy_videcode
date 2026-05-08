import { useState } from 'react'
import { useNavigate } from '@tanstack/react-router'

import { logoutAdmin } from './admin-auth'

type AdminLogoutButtonProps = {
  className?: string
}

export function AdminLogoutButton({ className }: AdminLogoutButtonProps) {
  const navigate = useNavigate()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  async function handleLogout() {
    setIsLoggingOut(true)

    try {
      await logoutAdmin()
    } catch {
      // Local credentials are cleared by logoutAdmin even when the request fails.
    } finally {
      await navigate({ to: '/admin/login', replace: true })
    }
  }

  return (
    <button
      className={
        className ??
        'flex w-full items-center justify-center gap-2 rounded-md bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200 hover:text-[#137fec] disabled:cursor-not-allowed disabled:opacity-60'
      }
      disabled={isLoggingOut}
      onClick={() => {
        void handleLogout()
      }}
      type="button"
    >
      <span className="material-symbols-outlined text-[18px]">logout</span>
      <span>{isLoggingOut ? 'Đang đăng xuất...' : 'Đăng xuất'}</span>
    </button>
  )
}
