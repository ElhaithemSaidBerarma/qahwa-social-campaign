import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { Logo } from '../brand/Logo'
import { REVERSED_COLORS } from '../brand/logoSvg'
import { ARTBOARDS } from '../campaign/artboards'
import { ALL_ASSETS, CAMPAIGN, POSTS, STORIES } from '../campaign/data'
import { Scaled } from '../components/Scaled'
import { StatusDot } from '../components/Review'
import { useReviews } from '../lib/review'

const HIGHLIGHT_LABEL: Record<string, string> = { s1: 'Launch', s2: 'Tamina', s3: 'Find us' }

export function Profile() {
  const { get } = useReviews()
  const approved = ALL_ASSETS.filter((a) => get(a.id).status === 'approved').length
  const newestFirst = [...POSTS].reverse()

  return (
    <main className="mx-auto max-w-4xl px-4 py-8 md:px-6 md:py-12">
      <section aria-labelledby="profile-name" className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-12">
        <div className="mx-auto grid h-28 w-28 shrink-0 place-items-center rounded-full bg-espresso p-1 ring-2 ring-clay ring-offset-4 ring-offset-bg sm:mx-0 sm:h-36 sm:w-36">
          <Logo variant="icon" colors={REVERSED_COLORS} className="h-3/4 w-3/4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-3">
            <h1 id="profile-name" className="text-xl font-semibold">
              {CAMPAIGN.handle}
            </h1>
            <span className="rounded-lg bg-ink/5 px-3 py-1 text-sm font-semibold">Campaign preview</span>
          </div>
          <ul className="mt-4 flex gap-6 text-sm">
            <li>
              <b>{POSTS.length}</b> posts
            </li>
            <li>
              <b>4,812</b> followers
            </li>
            <li>
              <b>312</b> following
            </li>
          </ul>
          <div className="mt-4 space-y-0.5 text-sm">
            <p className="font-semibold">Qahwa &amp; Co. · قهوة</p>
            <p className="text-muted">Specialty coffee · Alger Centre</p>
            <p>Café lent, âme d’Alger. ☕ Slow coffee, Algiers soul.</p>
            <p>📍 14 rue Didouche Mourad · Sam–jeu 7h30–22h</p>
            <a href="https://elhaithemsaidberarma.github.io/qr-menu/" className="font-semibold text-teal underline-offset-4 hover:underline dark:text-saffron">
              qahwaandco.dz/menu
            </a>
          </div>
        </div>
      </section>

      <nav aria-label="Story highlights" className="mt-10 flex gap-6 overflow-x-auto pb-2">
        {STORIES.map((s) => (
          <Link key={s.id} to={`/story/${s.id}`} className="group flex shrink-0 flex-col items-center gap-2">
            <span className="block w-20 overflow-hidden rounded-full p-[3px] ring-2 ring-line transition-transform group-hover:scale-105">
              <span className="block aspect-square overflow-hidden rounded-full">
                <Scaled format="story">
                  {(() => {
                    const Art = ARTBOARDS[s.id]
                    return <Art />
                  })()}
                </Scaled>
              </span>
            </span>
            <span className="text-xs font-semibold">{HIGHLIGHT_LABEL[s.id]}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <p className="text-xs font-bold tracking-[0.16em] text-muted uppercase">
          {CAMPAIGN.name} · {CAMPAIGN.window}
        </p>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-muted">Client review</span>
          <span className="h-2 w-28 overflow-hidden rounded-full bg-ink/10" aria-hidden>
            <span className="block h-full rounded-full bg-teal dark:bg-saffron" style={{ width: `${(approved / ALL_ASSETS.length) * 100}%` }} />
          </span>
          <span className="font-semibold tabular-nums">
            {approved}/{ALL_ASSETS.length} approved
          </span>
        </div>
      </div>

      <ul className="mt-4 grid grid-cols-3 gap-1 sm:gap-1.5" aria-label="Posts, newest first">
        {newestFirst.map((p, i) => {
          const Art = ARTBOARDS[p.id]
          return (
            <m.li key={p.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04, duration: 0.45 }}>
              <Link to={`/post/${p.id}`} className="group relative block overflow-hidden">
                <Scaled format="post" label={p.alt}>
                  <Art />
                </Scaled>
                <span className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-espresso/75 via-transparent to-transparent p-2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-3">
                  <span className="text-xs font-semibold text-cream sm:text-sm">{p.title}</span>
                </span>
                <span className="absolute top-2 right-2">
                  <StatusDot status={get(p.id).status} />
                </span>
              </Link>
            </m.li>
          )
        })}
      </ul>
    </main>
  )
}
