import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { SIZE } from '../campaign/kit'
import type { Format } from '../campaign/data'

/** Shows a full-resolution artboard scaled to fit its container width. */
export function Scaled({ format, children, className = '', label }: { format: Format; children: ReactNode; className?: string; label?: string }) {
  const box = useRef<HTMLDivElement>(null)
  const [scale, setScale] = useState(0.3)
  const { w, h } = SIZE[format]
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / w))
    ro.observe(el)
    return () => ro.disconnect()
  }, [w])
  return (
    <div ref={box} role={label ? 'img' : undefined} aria-label={label} className={`relative overflow-hidden ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <div style={{ width: w, height: h, transform: `scale(${scale})`, transformOrigin: 'top left' }} aria-hidden>
        {children}
      </div>
    </div>
  )
}
