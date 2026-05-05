import { createFileRoute, Link } from '@tanstack/react-router'
import { buildMeta } from '../lib/seo'

export const Route = createFileRoute('/demo')({
  head: () =>
    buildMeta({
      title: 'UI Showcase',
      description:
        'Preview the interface system behind Photocopy, including service cards, queue states, and print workflow components.',
      path: '/demo',
      noIndex: true,
    }),
  component: DemoPage,
})

const queueStates = [
  {
    label: 'Rush run',
    detail: '120 pages, duplex, black and white',
    status: 'In production',
    accent: 'border-amber-500 bg-amber-50 text-amber-950',
  },
  {
    label: 'Presentation pack',
    detail: '32 pages, color, saddle stitch',
    status: 'Ready for pickup',
    accent: 'border-emerald-500 bg-emerald-50 text-emerald-950',
  },
  {
    label: 'Course reader',
    detail: '280 pages, tabbed sections, coil bind',
    status: 'Awaiting approval',
    accent: 'border-slate-300 bg-white text-slate-900',
  },
]

const finishOptions = [
  'Corner staple',
  'Coil binding',
  'Laminated cover',
  'Heavyweight stock',
]

function DemoPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col gap-12 px-6 py-12 sm:px-10">
      <section className="grid gap-6 rounded-[2rem] border border-[color:var(--line)] bg-white/90 p-8 shadow-[0_24px_80px_rgba(23,49,59,0.08)] lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <p className="eyebrow">Non-indexed preview route</p>
          <h1 className="font-serif text-4xl leading-tight text-[color:var(--ink)] sm:text-5xl">
            UI states for high-volume print work
          </h1>
          <p className="max-w-2xl text-lg text-[color:var(--muted)]">
            This page exists to shape the design system before transactional features are added.
            It stays outside the primary SEO focus and is marked `noindex`.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link className="button-primary" to="/">
              Back to homepage
            </Link>
            <a className="button-secondary" href="#components">
              Jump to components
            </a>
          </div>
        </div>
        <aside className="rounded-[1.75rem] bg-[color:var(--ink)] p-6 text-[color:var(--paper)]">
          <p className="text-sm uppercase tracking-[0.3em] text-[color:var(--paper-soft)]">
            Service snapshot
          </p>
          <div className="mt-5 grid gap-4">
            <div className="rounded-3xl bg-white/8 p-5">
              <p className="text-sm text-[color:var(--paper-soft)]">Turnaround</p>
              <p className="mt-2 text-2xl font-semibold">Same day to 48 hours</p>
            </div>
            <div className="rounded-3xl bg-white/8 p-5">
              <p className="text-sm text-[color:var(--paper-soft)]">Popular bundle</p>
              <p className="mt-2 text-2xl font-semibold">Board packs for meetings</p>
            </div>
          </div>
        </aside>
      </section>

      <section
        className="grid gap-6 lg:grid-cols-[1fr_0.95fr]"
        id="components"
      >
        <article className="rounded-[2rem] border border-[color:var(--line)] bg-[color:var(--paper-strong)] p-7">
          <div className="flex items-center justify-between">
            <div>
              <p className="eyebrow">Queue preview</p>
              <h2 className="mt-2 font-serif text-3xl text-[color:var(--ink)]">Current jobs</h2>
            </div>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-medium text-[color:var(--ink)]">
              3 active items
            </span>
          </div>
          <div className="mt-6 space-y-4">
            {queueStates.map((state) => (
              <div
                className={`rounded-[1.5rem] border p-5 shadow-[0_12px_30px_rgba(23,49,59,0.05)] ${state.accent}`}
                key={state.label}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold">{state.label}</h3>
                    <p className="mt-1 text-sm opacity-80">{state.detail}</p>
                  </div>
                  <span className="rounded-full border border-current px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em]">
                    {state.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-[2rem] border border-[color:var(--line)] bg-white p-7">
          <p className="eyebrow">Component set</p>
          <h2 className="mt-2 font-serif text-3xl text-[color:var(--ink)]">Print spec card</h2>
          <div className="mt-6 rounded-[1.75rem] border border-[color:var(--line)] bg-[color:var(--paper)] p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.22em] text-[color:var(--muted)]">
                  Executive brief
                </p>
                <p className="mt-2 text-2xl font-semibold text-[color:var(--ink)]">
                  48-page color booklet
                </p>
              </div>
              <div className="rounded-2xl bg-[color:var(--accent)] px-4 py-3 text-white">
                <p className="text-xs uppercase tracking-[0.22em] text-white/75">Estimated</p>
                <p className="mt-1 text-2xl font-semibold">$86.00</p>
              </div>
            </div>
            <dl className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white p-4">
                <dt className="text-sm text-[color:var(--muted)]">Stock</dt>
                <dd className="mt-2 text-lg font-medium text-[color:var(--ink)]">120gsm matte</dd>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <dt className="text-sm text-[color:var(--muted)]">Binding</dt>
                <dd className="mt-2 text-lg font-medium text-[color:var(--ink)]">Saddle stitch</dd>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <dt className="text-sm text-[color:var(--muted)]">Delivery</dt>
                <dd className="mt-2 text-lg font-medium text-[color:var(--ink)]">Tomorrow, 10:00</dd>
              </div>
              <div className="rounded-2xl bg-white p-4">
                <dt className="text-sm text-[color:var(--muted)]">File check</dt>
                <dd className="mt-2 text-lg font-medium text-[color:var(--ink)]">Included</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              {finishOptions.map((option) => (
                <span
                  className="rounded-full border border-[color:var(--line)] bg-white px-4 py-2 text-sm text-[color:var(--ink)]"
                  key={option}
                >
                  {option}
                </span>
              ))}
            </div>
          </div>
        </article>
      </section>
    </main>
  )
}
