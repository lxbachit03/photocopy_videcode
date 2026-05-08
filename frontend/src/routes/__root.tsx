import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import { siteConfig } from '../lib/seo'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#0f5fcc' },
      { title: siteConfig.title },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/images/favicon-2.svg', type: 'image/svg+xml' },
      { rel: 'manifest', href: '/manifest.json' },
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&display=swap',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap',
      },
    ],
  }),
  notFoundComponent: RootNotFound,
  shellComponent: RootDocument,
})

function RootNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f6f7f8] px-6 text-[#0f172a]">
      <section className="w-full max-w-md rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
        <span
          className="material-symbols-outlined mb-4 text-5xl text-[#137fec]"
          style={{ fontVariationSettings: "'FILL' 1" }}
        >
          travel_explore
        </span>
        <p className="mb-2 text-sm font-bold uppercase tracking-[0.14em] text-[#137fec]">
          Không tìm thấy trang
        </p>
        <h1 className="mb-3 text-3xl font-black text-slate-900">Trang này chưa tồn tại</h1>
        <p className="mb-6 text-sm leading-6 text-slate-500">
          Đường dẫn bạn mở không khớp với trang hiện có trong hệ thống.
        </p>
        <Link
          className="inline-flex h-11 items-center justify-center rounded-md bg-[#137fec] px-5 text-sm font-bold text-white transition hover:bg-[#0f6ed0]"
          to="/"
        >
          Về trang chủ
        </Link>
      </section>
    </main>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body
        className="bg-[color:var(--paper)] text-[color:var(--ink)] antialiased"
        suppressHydrationWarning
      >
        {children}
        {import.meta.env.DEV ? (
          <TanStackDevtools
            config={{
              position: 'bottom-right',
            }}
            plugins={[
              {
                name: 'Tanstack Router',
                render: <TanStackRouterDevtoolsPanel />,
              },
            ]}
          />
        ) : null}
        <Scripts />
      </body>
    </html>
  )
}
