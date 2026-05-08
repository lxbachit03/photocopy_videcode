import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import type { FormEvent } from 'react'
import { useEffect, useState } from 'react'

import { getAdminAccessToken, loginAdmin } from '../../lib/admin-auth'

export const Route = createFileRoute('/admin/login')({
  head: () => ({
    meta: [{ title: 'Photocopy Hoàng Dung - Đăng nhập quản trị' }],
    links: [
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;900&display=swap',
      },
    ],
  }),
  component: AdminLoginPage,
})

function AdminLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (getAdminAccessToken()) {
      void navigate({ to: '/admin/dashboard', replace: true })
    }
  }, [navigate])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setErrorMessage('')

    if (!email.trim() || !password) {
      setErrorMessage('Vui lòng nhập email và mật khẩu quản trị.')
      return
    }

    setIsSubmitting(true)

    try {
      const loginSucceeded = await loginAdmin({
        email: email.trim(),
        password,
      })

      if (!loginSucceeded) {
        setErrorMessage('Email hoặc mật khẩu không đúng.')
        return
      }

      await navigate({ to: '/admin/dashboard', replace: true })
    } catch {
      setErrorMessage('Không thể kết nối máy chủ. Vui lòng thử lại sau.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main
      className="min-h-screen bg-[#f6f7f8] text-[#0f172a] antialiased"
      style={{ fontFamily: 'Inter, Manrope, sans-serif' }}
    >
      <div className="grid min-h-screen lg:grid-cols-[1fr_520px]">
        <section className="relative hidden overflow-hidden bg-[#0f172a] lg:block">
          <img
            alt="Photocopy Hoàng Dung print workspace"
            className="absolute inset-0 h-full w-full object-cover opacity-55"
            src="/images/house-images/house_1.jpg"
          />
          <div className="absolute inset-0 bg-slate-950/55" />
          <div className="relative flex h-full flex-col justify-between p-10 text-white">
            <Link className="inline-flex w-fit items-center gap-3" to="/">
              <span
                className="material-symbols-outlined rounded-md bg-white/10 p-2 text-3xl text-white backdrop-blur"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
                print
              </span>
              <span className="text-2xl font-black">Photocopy Hoàng Dung</span>
            </Link>

            <div className="max-w-xl pb-10">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-blue-100">
                Admin workspace
              </p>
              <h1 className="mb-5 text-5xl font-black leading-tight">
                Quản lý dịch vụ in ấn nhanh gọn và an toàn.
              </h1>
              <p className="max-w-lg text-base leading-7 text-slate-200">
                Đăng nhập để kiểm tra sản phẩm, danh mục và hoạt động vận hành của hệ thống.
              </p>
            </div>
          </div>
        </section>

        <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-8">
          <div className="w-full max-w-md">
            <div className="mb-8 text-center lg:hidden">
              <Link className="inline-flex items-center justify-center gap-3" to="/">
                <span
                  className="material-symbols-outlined rounded-md bg-[#137fec] p-2 text-3xl text-white"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  print
                </span>
                <span className="text-2xl font-black text-[#137fec]">Photocopy Hoàng Dung</span>
              </Link>
            </div>

            <form
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              onSubmit={handleSubmit}
            >
              <div className="mb-8">
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#137fec]">
                  Quản trị viên
                </p>
                <h2 className="text-3xl font-black text-slate-900">Đăng nhập admin</h2>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Dùng tài khoản đã đăng ký để truy cập trang quản trị.
                </p>
              </div>

              <label className="mb-5 block">
                <span className="mb-2 block text-sm font-bold text-slate-700">Email</span>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-slate-400">
                    mail
                  </span>
                  <input
                    autoComplete="email"
                    className="h-12 w-full rounded-md border border-slate-300 bg-white pl-10 pr-4 text-base text-slate-900 outline-none transition focus:border-[#137fec] focus:ring-2 focus:ring-blue-100"
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="admin@example.com"
                    type="email"
                    value={email}
                  />
                </div>
              </label>

              <label className="mb-5 block">
                <span className="mb-2 block text-sm font-bold text-slate-700">Mật khẩu</span>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[20px] text-slate-400">
                    lock
                  </span>
                  <input
                    autoComplete="current-password"
                    className="h-12 w-full rounded-md border border-slate-300 bg-white pl-10 pr-12 text-base text-slate-900 outline-none transition focus:border-[#137fec] focus:ring-2 focus:ring-blue-100"
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Nhập mật khẩu"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                  />
                  <button
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-[#137fec]"
                    onClick={() => setShowPassword((value) => !value)}
                    type="button"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </label>

              {errorMessage ? (
                <div className="mb-5 flex gap-3 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                  <span className="material-symbols-outlined text-[20px]">error</span>
                  <span>{errorMessage}</span>
                </div>
              ) : null}

              <button
                className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#137fec] px-5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-px hover:bg-[#0f6ed0] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? (
                  <span className="material-symbols-outlined animate-spin text-[20px]">
                    progress_activity
                  </span>
                ) : (
                  <span className="material-symbols-outlined text-[20px]">login</span>
                )}
                {isSubmitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
              </button>

              <div className="mt-6 border-t border-slate-100 pt-5 text-center text-sm text-slate-500">
                <Link className="font-bold text-[#137fec] hover:underline" to="/">
                  Quay lại website
                </Link>
              </div>
            </form>
          </div>
        </section>
      </div>
    </main>
  )
}
