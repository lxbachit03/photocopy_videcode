import { useNavigate } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import { useEffect, useState } from 'react'

import { getAdminAccessToken } from './admin-auth'

export function AdminAuthGate({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)

  useEffect(() => {
    if (!getAdminAccessToken()) {
      void navigate({ to: '/admin/login', replace: true })
      return
    }

    setIsCheckingAuth(false)
  }, [navigate])

  if (isCheckingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f6f7f8] text-slate-500">
        <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-white px-5 py-4 shadow-sm">
          <span className="material-symbols-outlined animate-spin text-[#137fec]">progress_activity</span>
          <span className="text-sm font-medium">Đang kiểm tra phiên đăng nhập...</span>
        </div>
      </div>
    )
  }

  return children
}
