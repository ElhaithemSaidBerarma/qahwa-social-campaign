import { createRef, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { ARTBOARDS } from '../campaign/artboards'
import { ALL_ASSETS } from '../campaign/data'
import { artboardToPng, downloadDataUrl, fileName } from '../lib/export'

/** Renders every artboard off-screen at full size, then zips them as PNGs. */
export function ExportAllButton({ className = '' }: { className?: string }) {
  const [progress, setProgress] = useState<number | null>(null)
  const refs = useRef<Record<string, RefObject<HTMLDivElement | null>>>({})
  ALL_ASSETS.forEach((a) => (refs.current[a.id] ??= createRef<HTMLDivElement>()))

  async function run() {
    if (progress !== null) return
    setProgress(0)
    await new Promise((r) => setTimeout(r, 120)) // let the off-screen boards mount
    try {
      const { default: JSZip } = await import('jszip')
      const zip = new JSZip()
      let i = 0
      for (const a of ALL_ASSETS) {
        const node = refs.current[a.id].current
        if (node) {
          const url = await artboardToPng(node, a.format)
          zip.file(`${a.format === 'post' ? 'posts' : 'stories'}/${fileName(a.id, a.title)}`, url.split(',')[1], { base64: true })
        }
        setProgress(++i)
      }
      const blob = await zip.generateAsync({ type: 'blob' })
      const href = URL.createObjectURL(blob)
      downloadDataUrl(href, 'qahwa-slow-winter-campaign.zip')
      setTimeout(() => URL.revokeObjectURL(href), 2000)
    } finally {
      setProgress(null)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={run}
        disabled={progress !== null}
        className={`inline-flex h-9 items-center gap-2 rounded-full bg-ink px-3 whitespace-nowrap sm:px-4 text-sm font-semibold text-bg transition-colors hover:bg-clay hover:text-espresso disabled:opacity-80 ${className}`}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden>
          <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
        </svg>
        <span className={progress === null ? 'sr-only sm:not-sr-only' : ''}>{progress === null ? 'Export all' : `${progress}/${ALL_ASSETS.length}`}</span>
      </button>
      {progress !== null &&
        createPortal(
          <div aria-hidden style={{ position: 'fixed', left: -30000, top: 0, pointerEvents: 'none' }}>
            {ALL_ASSETS.map((a) => {
              const Art = ARTBOARDS[a.id]
              return <Art key={a.id} ref={refs.current[a.id]} />
            })}
          </div>,
          document.body,
        )}
    </>
  )
}
