import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { TanStackDevtools } from '@tanstack/react-devtools'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    ],
    links: [{ rel: 'stylesheet', href: appCss }],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-[color:var(--paper)] text-[color:var(--ink)] antialiased">
        <div className="site-frame">
          <header className="site-header">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-5 sm:px-10">
              <Link className="brand-mark" to="/">
                Photocopy
              </Link>
              <nav aria-label="Primary" className="flex items-center gap-3 text-sm font-medium">
                <a className="nav-link" href="/#services">
                  Services
                </a>
                <a className="nav-link" href="/#contact">
                  Contact
                </a>
                <Link className="nav-link" to="/demo">
                  Demo
                </Link>
              </nav>
            </div>
          </header>
          {children}
          <footer className="border-t border-[color:var(--line)]">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-[color:var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-10">
              <p>SEO-first TanStack Start setup for a print-focused marketing site.</p>
              <p>Update `VITE_SITE_URL` before production deployment.</p>
            </div>
          </footer>
        </div>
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
