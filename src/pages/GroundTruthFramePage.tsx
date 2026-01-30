import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Container } from '../components/ui/Container'

function titleFromSlug(slug: string) {
  return slug
    .split('-')
    .map((p) => (p.length <= 3 ? p.toUpperCase() : p[0]!.toUpperCase() + p.slice(1)))
    .join(' ')
}

export default function GroundTruthFramePage({ group }: { group: 'landing' }) {
  const { slug } = useParams()
  const safeSlug = typeof slug === 'string' ? slug : ''

  const imageSrc = useMemo(() => {
    if (!safeSlug) return ''
    return `./assets/ground_truth/${group}/${safeSlug}.png`
  }, [group, safeSlug])

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-900/10">
        <Container className="flex items-center justify-between py-4">
          <div className="flex items-baseline gap-2">
            <Link to="/" className="text-sm font-semibold text-slate-900">
              Frames
            </Link>
            <span className="text-sm text-slate-400">/</span>
            <span className="text-sm text-slate-600">
              {titleFromSlug(safeSlug)}
            </span>
          </div>
          <a
            className="text-sm text-slate-600 hover:text-slate-900 transition-colors"
            href={imageSrc || undefined}
            target="_blank"
            rel="noreferrer"
          >
            Open image
          </a>
        </Container>
      </header>

      <main className="py-8">
        <Container>
          <div className="rounded-2xl border border-slate-900/10 bg-slate-50 p-4">
            {imageSrc ? (
              <img
                src={imageSrc}
                alt={`${titleFromSlug(safeSlug)} ground truth`}
                className="h-auto w-full rounded-xl bg-white"
              />
            ) : (
              <div className="py-20 text-center text-sm text-slate-600">
                Missing frame slug.
              </div>
            )}
          </div>
          <p className="mt-4 text-sm text-slate-600">
            This route currently renders the exported ground-truth frame image as a
            fallback.
          </p>
        </Container>
      </main>
    </div>
  )
}
