import { useEffect, useId, useState } from 'react'
import type { Status } from '../lib/review'
import { useReviews } from '../lib/review'

const LABEL: Record<Status, string> = { pending: 'Pending', approved: 'Approved', changes: 'Needs changes' }
const DOT: Record<Status, string> = { pending: 'bg-sand ring-espresso/30', approved: 'bg-teal ring-cream', changes: 'bg-clay ring-cream' }

export function StatusDot({ status }: { status: Status }) {
  return (
    <span className={`block h-2.5 w-2.5 rounded-full ring-2 sm:h-3.5 sm:w-3.5 ${DOT[status]}`} title={LABEL[status]}>
      <span className="sr-only">{LABEL[status]}</span>
    </span>
  )
}

/** Approve / request changes, with a note — saved to localStorage. */
export function ReviewPanel({ id }: { id: string }) {
  const { get, set } = useReviews()
  const review = get(id)
  const [note, setNote] = useState(review.note)
  const noteId = useId()
  useEffect(() => setNote(review.note), [id, review.note])
  useEffect(() => {
    if (note === review.note) return
    const t = setTimeout(() => set(id, { note }), 400)
    return () => clearTimeout(t)
  }, [note, id, review.note, set])

  return (
    <div className="rounded-2xl p-4 ring-1 ring-line">
      <p className="text-xs font-bold tracking-[0.14em] text-muted uppercase">Client review</p>
      <div role="radiogroup" aria-label="Review status" className="mt-3 grid grid-cols-3 gap-1 rounded-full bg-ink/5 p-1">
        {(Object.keys(LABEL) as Status[]).map((s) => (
          <button
            key={s}
            type="button"
            role="radio"
            aria-checked={review.status === s}
            onClick={() => set(id, { status: s })}
            className={`rounded-full px-2 py-1.5 text-xs font-bold transition-colors ${review.status === s ? 'bg-bg shadow-sm' : 'text-muted hover:text-ink'}`}
          >
            {LABEL[s]}
          </button>
        ))}
      </div>
      <label htmlFor={noteId} className="mt-3 block text-xs font-semibold text-muted">
        Note
      </label>
      <textarea
        id={noteId}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={2}
        placeholder="Feedback for this asset…"
        className="mt-1 w-full resize-none rounded-xl border border-line bg-surface px-3 py-2 text-sm focus:border-clay focus:outline-none"
      />
    </div>
  )
}
