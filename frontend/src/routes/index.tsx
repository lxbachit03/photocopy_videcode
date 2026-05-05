import { createFileRoute, Link } from '@tanstack/react-router'
import { buildMeta } from '../lib/seo'

export const Route = createFileRoute('/')({
  head: () =>
    buildMeta({
      title: 'Fast Print and Document Finishing',
      description:
        'Photocopy offers clean photocopying, booklet printing, and document finishing for teams that need reliable turnaround without the usual friction.',
      path: '/',
    }),
  component: HomePage,
})

const serviceCards = [
  {
    title: 'Everyday photocopying',
    copy: 'High-volume black-and-white and color runs with duplex, staple, and sorted set options.',
  },
  {
    title: 'Presentation printing',
    copy: 'Sharper paper stocks, booklet finishing, and polished board-pack output for client-facing work.',
  },
  {
    title: 'Document finishing',
    copy: 'Binding, laminating, tabbing, and cover options that make operational paperwork easier to use.',
  },
]

const processSteps = [
  'Send the file set and turnaround target.',
  'Confirm print specs with a plain-language job summary.',
  'Receive packed, labeled documents ready for handoff or pickup.',
]

const trustPoints = [
  'Same-day options for urgent internal print runs',
  'Clear spec confirmation before production starts',
  'Consistent output for recurring document batches',
]

function HomePage() {
  return (
    <main>
      <section className="hero-shell">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-18 sm:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="space-y-7">
            <p className="eyebrow">Print operations, simplified</p>
            <h1 className="max-w-3xl font-serif text-5xl leading-[0.95] text-[color:var(--ink)] sm:text-6xl lg:text-7xl">
              Fast photocopy and print work for teams with real deadlines
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-[color:var(--muted)] sm:text-xl">
              Photocopy turns dense print jobs into a cleaner workflow with clearer specs, stronger
              finishing, and reliable turnaround for office packs, training material, and client
              presentations.
            </p>
            <div className="flex flex-wrap gap-4">
              <a className="button-primary" href="#services">
                Explore services
              </a>
              <Link className="button-secondary" to="/demo">
                Preview the UI system
              </Link>
            </div>
            <ul className="grid gap-3 pt-4 text-sm text-[color:var(--ink)] sm:grid-cols-3">
              {trustPoints.map((point) => (
                <li
                  className="rounded-2xl border border-[color:var(--line)] bg-white/80 px-4 py-4 shadow-[0_10px_24px_rgba(23,49,59,0.05)]"
                  key={point}
                >
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <aside className="relative">
            <div className="absolute inset-x-8 inset-y-10 rounded-full bg-[color:var(--accent-soft)] blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-[color:var(--line)] bg-[linear-gradient(160deg,rgba(255,253,248,1),rgba(246,241,232,0.92))] p-6 shadow-[0_28px_80px_rgba(23,49,59,0.12)] sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-[color:var(--muted)]">
                    Featured workflow
                  </p>
                  <p className="mt-3 font-serif text-3xl text-[color:var(--ink)]">
                    Board meeting packs
                  </p>
                </div>
                <span className="rounded-full bg-[color:var(--ink)] px-4 py-2 text-sm font-semibold text-[color:var(--paper)]">
                  24h turnaround
                </span>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[1.5rem] bg-white p-5">
                  <p className="text-sm text-[color:var(--muted)]">Volume</p>
                  <p className="mt-2 text-3xl font-semibold text-[color:var(--ink)]">480 pages</p>
                </div>
                <div className="rounded-[1.5rem] bg-white p-5">
                  <p className="text-sm text-[color:var(--muted)]">Finish</p>
                  <p className="mt-2 text-3xl font-semibold text-[color:var(--ink)]">Tabbed sets</p>
                </div>
                <div className="rounded-[1.5rem] bg-white p-5 sm:col-span-2">
                  <p className="text-sm text-[color:var(--muted)]">Why teams use it</p>
                  <p className="mt-3 text-lg leading-8 text-[color:var(--ink)]">
                    Large internal jobs move faster when the specs are obvious, the output is
                    labeled, and nobody needs to chase last-minute finishing details.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-18 sm:px-10" id="services">
        <div className="max-w-2xl">
          <p className="eyebrow">Core services</p>
          <h2 className="mt-3 font-serif text-4xl text-[color:var(--ink)] sm:text-5xl">
            Print services designed around practical document work
          </h2>
          <p className="mt-5 text-lg leading-8 text-[color:var(--muted)]">
            The first release focuses on the search intent that matters most: photocopying,
            printing, finishing, and dependable delivery for repeat document production.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {serviceCards.map((card) => (
            <article
              className="rounded-[1.75rem] border border-[color:var(--line)] bg-white p-6 shadow-[0_18px_40px_rgba(23,49,59,0.06)]"
              key={card.title}
            >
              <h3 className="font-serif text-2xl text-[color:var(--ink)]">{card.title}</h3>
              <p className="mt-4 text-base leading-7 text-[color:var(--muted)]">{card.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-8 px-6 py-8 sm:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-[2rem] bg-[color:var(--ink)] p-8 text-[color:var(--paper)] shadow-[0_20px_60px_rgba(23,49,59,0.18)]">
          <p className="eyebrow text-[color:var(--paper-soft)]">Typical pricing signal</p>
          <h2 className="mt-3 font-serif text-4xl">Clear specs reduce wasted print spend</h2>
          <p className="mt-5 text-lg leading-8 text-[color:var(--paper-soft)]">
            Teams usually lose time and budget on unclear output requirements. Photocopy pushes
            spec confirmation upfront so large jobs do not need to be rerun.
          </p>
          <div className="mt-8 rounded-[1.5rem] bg-white/8 p-5">
            <p className="text-sm uppercase tracking-[0.22em] text-[color:var(--paper-soft)]">
              Common request
            </p>
            <p className="mt-3 text-3xl font-semibold">Training binders</p>
            <p className="mt-3 text-base leading-7 text-[color:var(--paper-soft)]">
              Duplex printing, tab dividers, clear cover, and sorted pickup batches.
            </p>
          </div>
        </article>

        <article className="rounded-[2rem] border border-[color:var(--line)] bg-[color:var(--paper-strong)] p-8">
          <p className="eyebrow">How it works</p>
          <ol className="mt-6 grid gap-4">
            {processSteps.map((step, index) => (
              <li
                className="flex gap-4 rounded-[1.5rem] bg-white p-5 shadow-[0_12px_28px_rgba(23,49,59,0.05)]"
                key={step}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[color:var(--accent)] font-semibold text-white">
                  {index + 1}
                </span>
                <p className="pt-1 text-lg leading-7 text-[color:var(--ink)]">{step}</p>
              </li>
            ))}
          </ol>
        </article>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 py-18 sm:px-10" id="contact">
        <div className="rounded-[2.25rem] border border-[color:var(--line)] bg-white p-8 shadow-[0_20px_70px_rgba(23,49,59,0.08)] sm:p-10">
          <p className="eyebrow">Ready to launch</p>
          <div className="mt-4 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="font-serif text-4xl text-[color:var(--ink)] sm:text-5xl">
                Start with a homepage that can rank before the backend exists
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-[color:var(--muted)]">
                This first setup prioritizes crawlable content, canonical metadata, sitemap
                coverage, and a lean page structure so SEO work starts at the same time as the
                product shell.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a className="button-primary" href="mailto:hello@photocopy.example">
                Contact sales
              </a>
              <Link className="button-secondary" to="/demo">
                Review interface states
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
