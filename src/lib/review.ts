import { useCallback, useEffect, useState } from 'react'
import { loadJSON, saveJSON } from '../storage'

export type Status = 'pending' | 'approved' | 'changes'
export interface Review {
  status: Status
  note: string
}
type Reviews = Record<string, Review>

const KEY = 'social-campaign:reviews:v1'
const EVENT = 'reviews-changed'

const DEFAULTS: Reviews = {
  p1: { status: 'approved', note: '' },
  p2: { status: 'approved', note: '' },
  p3: { status: 'approved', note: 'Client asked to keep prices visible — done.' },
  p4: { status: 'approved', note: '' },
  p7: { status: 'changes', note: 'Try the Arabic line larger for the AR audience?' },
}

function isReviews(v: unknown): boolean {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false
  return Object.values(v as Record<string, unknown>).every(
    (r) => !!r && typeof r === 'object' && ['pending', 'approved', 'changes'].includes((r as Review).status) && typeof (r as Review).note === 'string',
  )
}

const read = () => loadJSON<Reviews>(KEY, DEFAULTS, isReviews)

/** Per-asset review status and notes, persisted locally and shared across components. */
export function useReviews() {
  const [reviews, setReviews] = useState<Reviews>(read)
  useEffect(() => {
    const sync = () => setReviews(read())
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])
  const set = useCallback((id: string, patch: Partial<Review>) => {
    const current = read()
    const next = { ...current, [id]: { ...{ status: 'pending' as Status, note: '' }, ...current[id], ...patch } }
    saveJSON(KEY, next)
    setReviews(next)
    window.dispatchEvent(new Event(EVENT))
  }, [])
  const get = (id: string): Review => reviews[id] ?? { status: 'pending', note: '' }
  return { get, set, reviews }
}
