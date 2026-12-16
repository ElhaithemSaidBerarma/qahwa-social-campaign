import { forwardRef, type CSSProperties, type ReactNode } from 'react'
import { Logo } from '../brand/Logo'
import { DEFAULT_COLORS, REVERSED_COLORS } from '../brand/logoSvg'
import { ZelligePattern } from '../brand/Pattern'
import { COLORS } from '../brand/tokens'

export const C = COLORS
export const SIZE = { post: { w: 1080, h: 1080 }, story: { w: 1080, h: 1920 } } as const

export const display: CSSProperties = { fontFamily: 'Fraunces, Georgia, serif' }
export const sans: CSSProperties = { fontFamily: 'Manrope, Arial, sans-serif' }
export const arabic: CSSProperties = { fontFamily: '"Reem Kufi", Arial, sans-serif' }
export const caps: CSSProperties = { ...sans, fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase' }

/** Full-resolution artboard. Everything inside is laid out in real pixels (1080 wide). */
export const Board = forwardRef<HTMLDivElement, { format: 'post' | 'story'; bg: string; color?: string; children: ReactNode }>(function Board(
  { format, bg, color = C.espresso, children },
  ref,
) {
  const { w, h } = SIZE[format]
  return (
    <div
      ref={ref}
      style={{ width: w, height: h, background: bg, color, position: 'relative', overflow: 'hidden', ...sans }}
      className="select-none"
    >
      {children}
    </div>
  )
})

export function Abs({ children, style }: { children: ReactNode; style: CSSProperties }) {
  return <div style={{ position: 'absolute', ...style }}>{children}</div>
}

/** Deterministic rain streaks — the campaign's signature texture. */
export function Rain({ color = C.cream, opacity = 0.18, count = 70, seed = 7, h = 1080 }: { color?: string; opacity?: number; count?: number; seed?: number; h?: number }) {
  let s = seed
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  const lines = Array.from({ length: count }, () => {
    const x = rnd() * 1180 - 50
    const y = rnd() * h
    const len = 40 + rnd() * 90
    return { x, y, len, o: 0.35 + rnd() * 0.65 }
  })
  return (
    <svg width={1080} height={h} style={{ position: 'absolute', inset: 0 }} aria-hidden>
      <g stroke={color} strokeWidth={2.2} strokeLinecap="round" opacity={opacity}>
        {lines.map((l, i) => (
          <line key={i} x1={l.x} y1={l.y} x2={l.x - l.len * 0.32} y2={l.y + l.len} opacity={l.o} />
        ))}
      </g>
    </svg>
  )
}

export function Pattern({ color, opacity, size = 72 }: { color: string; opacity: number; size?: number }) {
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <ZelligePattern stroke={color} opacity={opacity} size={size} />
    </div>
  )
}

/** Brand lock-up used in the corner of every artboard. */
export function Brandmark({ dark, style, accent = C.clay }: { dark?: boolean; style?: CSSProperties; accent?: string }) {
  const ink = dark ? C.cream : C.espresso
  return (
    <div style={{ position: 'absolute', top: 64, left: 72, display: 'flex', alignItems: 'center', gap: 18, color: ink, ...style }}>
      <Logo variant="icon" colors={{ ...(dark ? REVERSED_COLORS : DEFAULT_COLORS), accent }} style={{ width: 64, height: 64 }} />
      <span style={{ ...display, fontSize: 34, fontWeight: 600, letterSpacing: '-0.01em', whiteSpace: 'nowrap' }}>
        Qahwa <em style={{ fontWeight: 400, color: accent }}>&amp; Co.</em>
      </span>
    </div>
  )
}

export function Handle({ dark, right = 'Slow Winter · 2027', bottom = 60 }: { dark?: boolean; right?: string; bottom?: number }) {
  const ink = dark ? 'rgba(245,237,224,.75)' : 'rgba(43,27,20,.7)'
  return (
    <div style={{ position: 'absolute', left: 72, right: 72, bottom, display: 'flex', justifyContent: 'space-between', ...caps, fontSize: 20, color: ink, whiteSpace: 'nowrap' }}>
      <span>@qahwa.andco</span>
      <span>{right}</span>
    </div>
  )
}

export function Steam({ x, y, scale = 1, color = C.cream, width = 10 }: { x: number; y: number; scale?: number; color?: string; width?: number }) {
  return (
    <svg width={200 * scale} height={200 * scale} viewBox="0 0 200 200" style={{ position: 'absolute', left: x, top: y }} aria-hidden>
      <g fill="none" stroke={color} strokeWidth={width} strokeLinecap="round">
        <path d="M70 190c-30-35 30-60 0-100s25-60 5-85" />
        <path d="M130 190c-30-35 30-60 0-100s25-60 5-85" opacity=".7" />
      </g>
    </svg>
  )
}

export function Badge({ children, bg = C.saffron, color = C.espresso, style }: { children: ReactNode; bg?: string; color?: string; style?: CSSProperties }) {
  return (
    <span style={{ display: 'inline-block', background: bg, color, padding: '12px 26px', borderRadius: 999, ...caps, fontSize: 22, letterSpacing: '0.18em', ...style }}>
      {children}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/* Illustrations (drawn for 1080-px artboards, in the brand palette)   */
/* ------------------------------------------------------------------ */

export function TaminaGlass({ size = 520 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 400 500" aria-hidden>
      <ellipse cx="200" cy="470" rx="150" ry="18" fill="#000" opacity=".18" />
      {/* glass */}
      <path d="M95 120h210l-22 330a20 20 0 0 1-20 18H137a20 20 0 0 1-20-18z" fill={C.cream} opacity=".3" />
      <path d="M100 250h200l-15 200a20 20 0 0 1-20 18H135a20 20 0 0 1-20-18z" fill={C.cedar} />
      <path d="M104 190h192l-4 60H108z" fill={C.sand} />
      <path d="M97 140h206l-3 50H100z" fill={C.cream} />
      {/* tamina crumble */}
      <path d="M92 132c20-26 46-10 64-24 18 18 40-8 60 6 20-14 42 8 60-6 14 14 28 10 32 24z" fill={C.saffron} />
      {Array.from({ length: 26 }, (_, i) => (
        <circle key={i} cx={110 + ((i * 37) % 180)} cy={112 + ((i * 13) % 22)} r={3 + (i % 3)} fill={i % 2 ? C.cedar : '#B9862F'} />
      ))}
      {/* honey drip */}
      <path d="M262 132c0 30 8 48 8 66a10 10 0 0 1-20 0c0-18 4-36 4-66z" fill={C.saffron} opacity=".95" />
      {/* highlight */}
      <path d="M125 160l12 280" stroke={C.cream} strokeWidth="8" strokeLinecap="round" opacity=".35" />
    </svg>
  )
}

export function ChocoMug({ size = 520 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 400 400" aria-hidden>
      <ellipse cx="190" cy="352" rx="150" ry="20" fill="#000" opacity=".25" />
      <ellipse cx="190" cy="340" rx="150" ry="22" fill={C.sand} />
      <path d="M85 150h210v120a70 70 0 0 1-70 70h-70a70 70 0 0 1-70-70z" fill={C.cream} />
      <path d="M295 180h22a40 40 0 0 1 0 80h-26" fill="none" stroke={C.cream} strokeWidth="22" />
      <ellipse cx="190" cy="150" rx="105" ry="22" fill={C.cedar} />
      <ellipse cx="190" cy="150" rx="80" ry="14" fill="#4a2616" />
      <path d="M150 150c10 6 30 6 40 0s30-6 40 0" stroke={C.cream} strokeWidth="5" fill="none" opacity=".6" />
      <path d="M85 230h210" stroke={C.clay} strokeWidth="14" />
      {/* cinnamon stick */}
      <g transform="rotate(-24 60 330)">
        <rect x="-10" y="318" width="150" height="22" rx="11" fill={C.cedar} />
        <path d="M0 329h130" stroke="#4a2616" strokeWidth="3" />
      </g>
      {/* star anise */}
      <g transform="translate(340 330)">
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse key={i} cx="0" cy="-16" rx="7" ry="16" fill={C.cedar} transform={`rotate(${i * 45})`} />
        ))}
        <circle r="6" fill="#4a2616" />
      </g>
    </svg>
  )
}

export function PastryPlate({ size = 640 }: { size?: number }) {
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 480 360" aria-hidden>
      <ellipse cx="240" cy="230" rx="220" ry="100" fill="#000" opacity=".12" />
      <ellipse cx="240" cy="215" rx="215" ry="95" fill={C.cream} />
      <ellipse cx="240" cy="215" rx="170" ry="72" fill="none" stroke={C.cedar} strokeOpacity=".2" strokeWidth="3" />
      {/* kalb el louz diamonds */}
      {[
        [130, 190],
        [200, 160],
        [200, 222],
        [130, 252],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 0l45-30 45 30-45 30z" fill={C.saffron} />
          <path d="M0 0l45 30 45-30v14l-45 30L0 14z" fill="#B9862F" />
          <circle cx="45" cy="0" r="7" fill={C.cream} />
        </g>
      ))}
      {/* fig cake slice */}
      <g transform="translate(300 140)">
        <path d="M0 110l120-70v70z" fill={C.cedar} />
        <path d="M0 110l120-70v14L0 124z" fill="#4a2616" />
        <path d="M0 124h120v-14H0z" fill={C.cedar} opacity=".8" />
        <circle cx="80" cy="78" r="10" fill={C.clay} />
        <circle cx="100" cy="92" r="6" fill={C.sand} />
        <circle cx="58" cy="94" r="7" fill={C.clay} />
      </g>
      {/* halved fig */}
      <g transform="translate(330 270)">
        <path d="M0 0c0-30 18-46 32-46S64-30 64 0s-14 34-32 34S0 30 0 0z" fill={C.clay} />
        <path d="M10 0c0-22 12-34 22-34S54-22 54 0 44 24 32 24 10 22 10 0z" fill={C.cream} opacity=".55" />
        {Array.from({ length: 10 }, (_, i) => (
          <circle key={i} cx={22 + ((i * 7) % 22)} cy={-14 + ((i * 11) % 30)} r="2" fill={C.cedar} />
        ))}
      </g>
    </svg>
  )
}

export function ArchDoor({ w = 560, glow = true }: { w?: number; glow?: boolean }) {
  return (
    <svg width={w} height={w * 1.3} viewBox="0 0 400 520" aria-hidden>
      <defs>
        <radialGradient id="glow" cx="50%" cy="62%" r="60%">
          <stop offset="0" stopColor={C.saffron} stopOpacity=".95" />
          <stop offset=".55" stopColor={C.clay} stopOpacity=".75" />
          <stop offset="1" stopColor={C.cedar} stopOpacity=".9" />
        </radialGradient>
      </defs>
      {glow && <ellipse cx="200" cy="500" rx="190" ry="26" fill={C.saffron} opacity=".25" />}
      <path d="M60 510V250a140 140 0 1 1 280 0v260z" fill="url(#glow)" />
      <path d="M60 510V250a140 140 0 1 1 280 0v260" fill="none" stroke={C.cream} strokeWidth="14" strokeLinecap="round" />
      <path d="M40 510h320" stroke={C.cream} strokeWidth="10" strokeLinecap="round" />
      <path d="M200 150l9 13 16-3-3 16 13 9-13 9 3 16-16-3-9 13-9-13-16 3 3-16-13-9 13-9-3-16 16 3z" fill={C.cream} />
      {/* table & cups silhouette */}
      <rect x="130" y="400" width="140" height="10" rx="5" fill={C.espresso} opacity=".85" />
      <rect x="196" y="410" width="8" height="90" fill={C.espresso} opacity=".85" />
      <path d="M150 382h30v8a15 15 0 0 1-30 0zM222 382h30v8a15 15 0 0 1-30 0z" fill={C.espresso} opacity=".85" />
    </svg>
  )
}

export function SmallCup({ color = C.cream, accent = C.clay, size = 120 }: { color?: string; accent?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden>
      <path d="M50 36c-6-7 6-13 0-21M66 36c-6-7 6-13 0-21" stroke={accent} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M28 50h56v14a28 28 0 0 1-56 0z" fill={color} />
      <path d="M84 56h6a10 10 0 0 1 0 20h-8" stroke={color} strokeWidth="6" fill="none" />
      <path d="M20 104h76" stroke={color} strokeWidth="6" strokeLinecap="round" />
    </svg>
  )
}
