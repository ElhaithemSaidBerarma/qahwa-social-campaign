import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { AnimatePresence, m } from 'framer-motion'
import { Logo } from '../brand/Logo'
import { REVERSED_COLORS } from '../brand/logoSvg'
import { ARTBOARDS } from '../campaign/artboards'
import { POSTS, STORIES, type Asset } from '../campaign/data'
import { ReviewPanel } from '../components/Review'
import { Scaled } from '../components/Scaled'
import { artboardToPng, downloadDataUrl, fileName } from '../lib/export'

const fmtWhen = (iso: string) =>
  new Date(iso).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

function useExport(asset: Asset) {
  const ref = useRef<HTMLDivElement>(null)
  const [busy, setBusy] = useState(false)
  const run = async () => {
    if (!ref.current || busy) return
    setBusy(true)
    try {
      downloadDataUrl(await artboardToPng(ref.current, asset.format), fileName(asset.id, asset.title))
    } finally {
      setBusy(false)
    }
  }
  return { ref, busy, run }
}

function Meta({ asset }: { asset: Asset }) {
  return (
    <dl className="grid grid-cols-2 gap-3 text-sm">
      <div className="rounded-xl p-3 ring-1 ring-line">
        <dt className="text-xs text-muted">Pillar</dt>
        <dd className="font-semibold">{asset.pillar}</dd>
      </div>
      <div className="rounded-xl p-3 ring-1 ring-line">
        <dt className="text-xs text-muted">Scheduled</dt>
        <dd className="font-semibold">{fmtWhen(asset.when)}</dd>
      </div>
      <div className="col-span-2 rounded-xl p-3 ring-1 ring-line">
        <dt className="text-xs text-muted">Alt text</dt>
        <dd className="mt-0.5 leading-relaxed">{asset.alt}</dd>
      </div>
    </dl>
  )
}

function ExportButton({ busy, onClick, size }: { busy: boolean; onClick: () => void; size: string }) {
  return (
    <button type="button" onClick={onClick} disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-bg hover:bg-clay hover:text-espresso disabled:opacity-70">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
        <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
      </svg>
      {busy ? 'Rendering…' : `Export PNG · ${size}`}
    </button>
  )
}

export function PostView() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const index = POSTS.findIndex((p) => p.id === id)
  const asset = POSTS[index]
  const { ref, busy, run } = useExport(asset ?? POSTS[0])
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea')) return
      if (e.key === 'ArrowRight' && index < POSTS.length - 1) navigate(`/post/${POSTS[index + 1].id}`)
      if (e.key === 'ArrowLeft' && index > 0) navigate(`/post/${POSTS[index - 1].id}`)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, navigate])

  if (!asset) return <Navigate to="/" replace />
  const Art = ARTBOARDS[asset.id]
  const caption = `${asset.caption}\n\n${asset.hashtags.join(' ')}`

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 md:px-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <Link to="/" className="text-sm font-semibold text-muted hover:text-ink">
          ← Feed
        </Link>
        <p className="text-sm text-muted">
          Post {index + 1} of {POSTS.length} · use ← → to browse
        </p>
      </div>
      <article className="grid overflow-hidden rounded-3xl bg-surface ring-1 ring-line lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <AnimatePresence mode="wait">
          <m.div key={asset.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className="flex items-center bg-espresso">
            <div className="w-full">
            <Scaled format="post" label={asset.alt}>
              <Art ref={ref} />
            </Scaled>
            </div>
          </m.div>
        </AnimatePresence>
        <div className="flex flex-col gap-5 p-5 md:p-7">
          <header className="flex items-center gap-3 border-b border-line pb-4">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-espresso">
              <Logo variant="icon" colors={REVERSED_COLORS} className="h-7 w-7" />
            </span>
            <div className="leading-tight">
              <p className="text-sm font-semibold">qahwa.andco</p>
              <p className="text-xs text-muted">Alger Centre</p>
            </div>
          </header>
          <div>
            <h1 className="font-display text-2xl font-semibold">{asset.title}</h1>
            <p className="mt-3 text-sm leading-relaxed whitespace-pre-line">{asset.caption}</p>
            <p className="mt-3 text-sm leading-relaxed font-semibold text-teal dark:text-saffron">{asset.hashtags.join(' ')}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ExportButton busy={busy} onClick={run} size="1080×1080" />
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(caption)
                  setCopied(true)
                  setTimeout(() => setCopied(false), 1500)
                } catch {
                  window.prompt('Copy the caption:', caption)
                }
              }}
              className="rounded-full px-4 py-2.5 text-sm font-semibold ring-1 ring-ink/25 hover:ring-ink"
            >
              {copied ? 'Copied!' : 'Copy caption'}
            </button>
          </div>
          <Meta asset={asset} />
          <ReviewPanel id={asset.id} />
          <nav aria-label="Browse posts" className="mt-auto flex justify-between pt-2 text-sm font-semibold">
            {index > 0 ? <Link to={`/post/${POSTS[index - 1].id}`}>← {POSTS[index - 1].title}</Link> : <span />}
            {index < POSTS.length - 1 ? <Link to={`/post/${POSTS[index + 1].id}`}>{POSTS[index + 1].title} →</Link> : <span />}
          </nav>
        </div>
      </article>
    </main>
  )
}

const STORY_MS = 6000

export function StoryView() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const index = STORIES.findIndex((s) => s.id === id)
  const asset = STORIES[index]
  const { ref, busy, run } = useExport(asset ?? STORIES[0])
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [paused, setPaused] = useState(reduce)
  const [elapsed, setElapsed] = useState(0)

  const go = (dir: 1 | -1) => {
    const next = index + dir
    if (next >= 0 && next < STORIES.length) navigate(`/story/${STORIES[next].id}`)
    else if (next >= STORIES.length) navigate('/')
  }

  useEffect(() => setElapsed(0), [id])
  useEffect(() => {
    if (paused || !asset) return
    const start = performance.now() - elapsed
    let raf = 0
    const tick = (now: number) => {
      const e = now - start
      if (e >= STORY_MS) {
        go(1)
        return
      }
      setElapsed(e)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, id])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest('input, textarea')) return
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === ' ') {
        e.preventDefault()
        setPaused((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!asset) return <Navigate to="/" replace />
  const Art = ARTBOARDS[asset.id]

  return (
    <main className="mx-auto grid max-w-5xl gap-8 px-4 py-8 md:grid-cols-[minmax(0,400px)_1fr] md:px-6">
      <div className="relative mx-auto w-full max-w-[400px] overflow-hidden rounded-3xl bg-espresso shadow-2xl">
        <div className="absolute inset-x-3 top-3 z-10 flex gap-1.5" aria-hidden>
          {STORIES.map((s, i) => (
            <span key={s.id} className="h-1 flex-1 overflow-hidden rounded-full bg-cream/35">
              <span className="block h-full bg-cream" style={{ width: i < index ? '100%' : i > index ? '0%' : `${(elapsed / STORY_MS) * 100}%` }} />
            </span>
          ))}
        </div>
        <Scaled format="story" label={asset.alt}>
          <Art ref={ref} />
        </Scaled>
        <button type="button" onClick={() => go(-1)} className="absolute inset-y-0 left-0 w-1/3" aria-label="Previous story" />
        <button type="button" onClick={() => go(1)} className="absolute inset-y-0 right-0 w-1/3" aria-label="Next story" />
      </div>
      <div className="flex flex-col gap-5">
        <div>
          <Link to="/" className="text-sm font-semibold text-muted hover:text-ink">
            ← Feed
          </Link>
          <p className="mt-4 text-xs font-bold tracking-[0.16em] text-muted uppercase">
            Story {index + 1} of {STORIES.length}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold">{asset.title}</h1>
          <p className="mt-2 text-muted">{asset.caption}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ExportButton busy={busy} onClick={run} size="1080×1920" />
          <button type="button" onClick={() => setPaused((p) => !p)} aria-pressed={paused} className="rounded-full px-4 py-2.5 text-sm font-semibold ring-1 ring-ink/25 hover:ring-ink">
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
        <Meta asset={asset} />
        <ReviewPanel id={asset.id} />
      </div>
    </main>
  )
}
