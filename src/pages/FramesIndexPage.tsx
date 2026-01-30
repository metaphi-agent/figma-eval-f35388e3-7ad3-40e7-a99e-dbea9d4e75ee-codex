import { Link } from 'react-router-dom'
import { Container } from '../components/ui/Container'

const landingFrames = [
  { label: '01 — Agency', slug: '01-agency', implemented: true },
  { label: '02 — SaaS Subscription', slug: '02-saas-subscription' },
  { label: '03 — Coworking', slug: '03-coworking' },
  { label: '04 — Job Site', slug: '04-job-site' },
  { label: '05 — Web Application', slug: '05-web-application' },
  { label: '06 — ECommerce', slug: '06-ecommerce' },
  { label: '07 — Mobile App', slug: '07-mobile-app' },
  { label: '08 — Consultation', slug: '08-consultation' },
  { label: '09 — Product', slug: '09-product' },
  { label: '10 — B2B', slug: '10-b2b' },
]

export default function FramesIndexPage() {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-900/10">
        <Container className="flex items-center justify-between py-5">
          <div className="flex items-baseline gap-2">
            <div className="text-base font-semibold tracking-tight text-slate-900">
              Brainwave.io
            </div>
            <div className="text-sm text-slate-500">Landing Page UI Kit</div>
          </div>
          <a
            className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
            href="https://www.figma.com/design/r54864bDHrDKaUj2blYAYG/Brainwave.io---Landing-Page-UI-Kit---Saas-Landing-Page---Creative-App-Landing-Page--Community-"
            target="_blank"
            rel="noreferrer"
          >
            Open Figma
          </a>
        </Container>
      </header>

      <main>
        <Container className="py-10 sm:py-14">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
            Frames
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-slate-600">
            Each route maps to a top-level frame in the “02. Landing Page” canvas.
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {landingFrames.map((f) => (
              <Link
                key={f.slug}
                to={f.implemented ? `/landing/${f.slug}` : `/landing/${f.slug}`}
                className="group rounded-2xl border border-slate-900/10 bg-white p-5 shadow-[0_1px_0_rgba(2,6,23,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(2,6,23,0.08)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="text-sm font-medium text-slate-900">
                    {f.label}
                  </div>
                  <div
                    className={`rounded-full px-2 py-1 text-xs font-medium ${
                      f.implemented
                        ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20'
                        : 'bg-slate-50 text-slate-600 ring-1 ring-slate-900/10'
                    }`}
                  >
                    {f.implemented ? 'Implemented' : 'Ground truth'}
                  </div>
                </div>
                <div className="mt-3 text-sm text-slate-600">
                  View at <span className="font-mono">#/landing/{f.slug}</span>
                </div>
                <div className="mt-4 h-px bg-slate-900/5" />
                <div className="mt-4 text-xs text-slate-500 group-hover:text-slate-600 transition-colors">
                  Opens as a responsive page (or ground-truth image fallback)
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </main>
    </div>
  )
}
