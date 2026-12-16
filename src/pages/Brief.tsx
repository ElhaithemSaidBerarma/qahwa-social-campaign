import { Link } from 'react-router-dom'
import { m } from 'framer-motion'
import { ALL_ASSETS, BRIEF, CAMPAIGN } from '../campaign/data'

const PILLAR_COLOR: Record<string, string> = {
  Teaser: 'bg-espresso text-cream dark:ring-1 dark:ring-cream/30',
  Product: 'bg-teal text-cream',
  Ritual: 'bg-clay text-espresso',
  Craft: 'bg-saffron text-espresso',
  Community: 'bg-sand text-espresso',
}

function Block({ title, children, delay = 0 }: { title: string; children: React.ReactNode; delay?: number }) {
  return (
    <m.section
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay }}
      className="border-t border-line py-10 md:grid md:grid-cols-[220px_1fr] md:gap-10"
    >
      <h2 className="mb-4 text-xs font-bold tracking-[0.18em] text-muted uppercase md:mb-0 md:pt-1.5">{title}</h2>
      <div>{children}</div>
    </m.section>
  )
}

export function Brief() {
  const sorted = [...ALL_ASSETS].sort((a, b) => a.when.localeCompare(b.when))
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 md:px-6 md:py-16">
      <p className="text-xs font-bold tracking-[0.2em] text-muted uppercase">Campaign brief · {CAMPAIGN.window}</p>
      <h1 className="mt-4 font-display text-5xl leading-[0.95] font-semibold tracking-tight md:text-7xl">
        {CAMPAIGN.name}. <em className="font-normal text-cedar dark:text-clay">{CAMPAIGN.nameFr}.</em>
      </h1>
      <p className="mt-3 text-left font-arabic text-2xl" dir="rtl" lang="ar">
        {CAMPAIGN.nameAr}
      </p>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{BRIEF.insight}</p>

      <div className="mt-12">
        <Block title="Goal">
          <p className="font-display text-2xl leading-snug">{BRIEF.goal}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BRIEF.kpis.map(([n, label]) => (
              <li key={label} className="rounded-2xl bg-surface p-4 ring-1 ring-line">
                <p className="font-display text-3xl font-semibold">{n}</p>
                <p className="mt-1 text-sm text-muted">{label}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Audience">
          <div className="grid gap-4 md:grid-cols-2">
            {BRIEF.audiences.map((a) => (
              <article key={a.name} className="rounded-3xl bg-surface p-6 ring-1 ring-line">
                <h3 className="font-display text-2xl font-semibold">{a.name}</h3>
                <p className="text-sm text-muted">{a.role}</p>
                <p className="mt-4 leading-relaxed">{a.needs}</p>
                <p className="mt-4 text-sm">
                  <span className="font-semibold">Where we reach them:</span> {a.channel}
                </p>
              </article>
            ))}
          </div>
        </Block>

        <Block title="Content pillars">
          <ul className="grid gap-3 sm:grid-cols-2">
            {BRIEF.pillars.map(([name, desc]) => (
              <li key={name} className="flex gap-4 rounded-2xl p-4 ring-1 ring-line">
                <span className={`h-fit shrink-0 rounded-full px-3 py-1 text-xs font-bold ${PILLAR_COLOR[name]}`}>{name}</span>
                <p className="text-sm leading-relaxed">{desc}</p>
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Posting schedule">
          <div className="overflow-x-auto rounded-2xl ring-1 ring-line">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-ink/5 text-left text-xs tracking-[0.12em] text-muted uppercase">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">
                    When
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    Asset
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    Format
                  </th>
                  <th scope="col" className="px-4 py-3 font-bold">
                    Pillar
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {sorted.map((a) => (
                  <tr key={a.id}>
                    <td className="px-4 py-3 whitespace-nowrap tabular-nums">
                      {new Date(a.when).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
                    </td>
                    <td className="px-4 py-3">
                      <Link className="font-semibold underline-offset-4 hover:underline" to={`/${a.format}/${a.id}`}>
                        {a.title}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-muted">{a.format === 'post' ? 'Feed 1:1' : 'Story 9:16'}</td>
                    <td className="px-4 py-3">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${PILLAR_COLOR[a.pillar]}`}>{a.pillar}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-muted">
            Algeria’s weekend is Friday–Saturday. The launch lands on a Thursday morning; product posts go out on weekend brunch and grey-afternoon slots.
          </p>
        </Block>

        <Block title="Voice">
          <p className="leading-relaxed">{BRIEF.voice}</p>
        </Block>
      </div>
    </main>
  )
}
