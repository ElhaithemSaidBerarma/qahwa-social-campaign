import { forwardRef, type ForwardRefExoticComponent, type RefAttributes } from 'react'
import { Logo } from '../brand/Logo'
import { REVERSED_COLORS } from '../brand/logoSvg'
import {
  Abs,
  ArchDoor,
  Badge,
  Board,
  Brandmark,
  C,
  ChocoMug,
  Handle,
  PastryPlate,
  Pattern,
  Rain,
  SmallCup,
  Steam,
  TaminaGlass,
  arabic,
  caps,
  display,
  sans,
} from './kit'

type Art = ForwardRefExoticComponent<RefAttributes<HTMLDivElement>>
const art = (render: (ref: React.ForwardedRef<HTMLDivElement>) => React.ReactElement): Art => forwardRef<HTMLDivElement>((_, ref) => render(ref))

const MENU = [
  ['Tamina latte', 'Semoule torréfiée, miel', '520'],
  ['Chocolat au ras el hanout', 'Cacao 70 %, épices', '480'],
  ['Djezva à la cannelle', 'Cuite lentement', '380'],
  ['Thé menthe & fleur d’oranger', 'À la théière', '250'],
  ['Kalb el louz tiède', 'Semoule, amandes, sirop', '220'],
  ['Gâteau figues & noix', 'Figues de Béjaïa', '450'],
]

/* 1 — Teaser: rain */
const P1 = art((ref) => (
  <Board ref={ref} format="post" bg={C.espresso} color={C.cream}>
    <Rain opacity={0.22} count={90} />
    <Brandmark dark />
    <Abs style={{ left: 72, right: 72, top: 300 }}>
      <p style={{ ...display, fontSize: 112, lineHeight: 1, fontWeight: 600, letterSpacing: '-0.03em' }}>Il pleut sur Alger.</p>
      <p style={{ ...display, fontSize: 76, lineHeight: 1.08, fontStyle: 'italic', color: C.clay, marginTop: 34 }}>
        On a prévu quelque chose de chaud.
      </p>
    </Abs>
    <Abs style={{ left: 72, bottom: 150 }}>
      <SmallCup size={130} />
    </Abs>
    <Abs style={{ right: 72, bottom: 172 }}>
      <Badge bg="transparent" color={C.cream} style={{ border: `2px solid rgba(245,237,224,.5)` }}>
        Menu d’hiver · 07.01
      </Badge>
    </Abs>
    <Handle dark />
  </Board>
))

/* 2 — Teaser: Thursday */
const P2 = art((ref) => (
  <Board ref={ref} format="post" bg={C.clay} color={C.espresso}>
    <svg width={1080} height={1080} style={{ position: 'absolute', inset: 0 }} aria-hidden>
      <path d="M260 1100V560a280 280 0 1 1 560 0v540" fill="none" stroke={C.cream} strokeWidth={34} opacity={0.28} />
    </svg>
    <Brandmark accent={C.cream} />
    <Abs style={{ left: 60, right: 60, top: 290, textAlign: 'center' }}>
      <p style={{ ...display, fontSize: 300, lineHeight: 0.9, fontWeight: 600, letterSpacing: '-0.05em' }}>Jeudi.</p>
      <p style={{ ...display, fontSize: 50, lineHeight: 1.2, marginTop: 50 }}>
        Le menu d’hiver arrive au comptoir.
        <br />
        <em>Prenez votre temps — il reste tout l’hiver.</em>
      </p>
      <p style={{ ...arabic, fontSize: 44, marginTop: 34 }} dir="rtl">
        الخميس. قائمة الشتاء تصل.
      </p>
    </Abs>
    <Handle />
  </Board>
))

/* 3 — Launch menu card */
const P3 = art((ref) => (
  <Board ref={ref} format="post" bg={C.cream}>
    <svg width={1080} height={1080} style={{ position: 'absolute', inset: 0 }} aria-hidden>
      <path d="M90 1030V450a450 450 0 1 1 900 0v580z" fill="#FBF7F0" stroke={C.espresso} strokeWidth={3} />
      <path d="M540 52l14 20 24-4-4 24 20 14-20 14 4 24-24-4-14 20-14-20-24 4 4-24-20-14 20-14-4-24 24 4z" fill={C.clay} />
    </svg>
    <Abs style={{ left: 160, right: 160, top: 220, textAlign: 'center' }}>
      <p style={{ ...caps, fontSize: 22, color: C.cedar }}>Nouveau · 07 janvier</p>
      <p style={{ ...display, fontSize: 104, lineHeight: 0.98, fontWeight: 600, letterSpacing: '-0.03em', marginTop: 18 }}>
        Le menu <em style={{ fontWeight: 400, color: C.clay }}>d’hiver</em>
      </p>
    </Abs>
    <Abs style={{ left: 170, right: 170, top: 440 }}>
      {MENU.map(([name, desc, price]) => (
        <div key={name} style={{ display: 'flex', alignItems: 'baseline', gap: 16, padding: '9px 0', borderBottom: '2px dotted rgba(43,27,20,.25)' }}>
          <div style={{ flex: 1 }}>
            <p style={{ ...display, fontSize: 31, fontWeight: 600, lineHeight: 1.1 }}>{name}</p>
            <p style={{ ...sans, fontSize: 19, color: '#6B574B', marginTop: 3 }}>{desc}</p>
          </div>
          <p style={{ ...sans, fontSize: 26, fontWeight: 700 }}>{price} DA</p>
        </div>
      ))}
    </Abs>
    <Abs style={{ left: 0, right: 0, bottom: 82, display: 'flex', justifyContent: 'center' }}>
      <span style={{ ...caps, fontSize: 18, color: C.cedar }}>@qahwa.andco · 14 rue Didouche Mourad</span>
    </Abs>
  </Board>
))

/* 4 — Hero: Tamina latte */
const P4 = art((ref) => (
  <Board ref={ref} format="post" bg={C.teal} color={C.cream}>
    <Pattern color={C.saffron} opacity={0.14} />
    <Brandmark dark />
    <Abs style={{ right: 40, top: 150 }}>
      <TaminaGlass size={470} />
    </Abs>
    <Abs style={{ left: 72, top: 260, width: 470 }}>
      <Badge>Nouveau</Badge>
      <p style={{ ...display, fontSize: 120, lineHeight: 0.92, fontWeight: 600, letterSpacing: '-0.035em', marginTop: 34 }}>
        Tamina
        <br />
        <em style={{ fontWeight: 400, color: C.saffron }}>latte</em>
      </p>
      <p style={{ ...sans, fontSize: 30, lineHeight: 1.45, marginTop: 30, color: 'rgba(245,237,224,.9)' }}>
        Semoule torréfiée, miel de jujubier, beurre noisette et notre espresso.
      </p>
      <p style={{ ...display, fontSize: 64, fontWeight: 600, marginTop: 34 }}>520 DA</p>
    </Abs>
    <Handle dark right="Le menu d’hiver" />
  </Board>
))

/* 5 — Spiced hot chocolate */
const P5 = art((ref) => (
  <Board ref={ref} format="post" bg={C.espresso} color={C.cream}>
    <Rain opacity={0.1} count={60} seed={31} />
    <Brandmark dark />
    <Steam x={418} y={200} scale={1.1} color={C.clay} width={9} />
    <Abs style={{ left: 280, top: 250 }}>
      <ChocoMug size={520} />
    </Abs>
    <Abs style={{ left: 72, right: 72, bottom: 128, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 40 }}>
      <div>
        <p style={{ ...caps, fontSize: 20, color: C.saffron }}>Pour les après-midi gris</p>
        <p style={{ ...display, fontSize: 64, lineHeight: 1, fontWeight: 600, marginTop: 14 }}>
          Chocolat chaud
          <br />
          <em style={{ fontWeight: 400, color: C.clay }}>au ras el hanout</em>
        </p>
      </div>
      <p style={{ ...display, fontSize: 56, fontWeight: 600, whiteSpace: 'nowrap' }}>480 DA</p>
    </Abs>
    <Handle dark right="Le menu d’hiver" />
  </Board>
))

/* 6 — Warm pastry */
const P6 = art((ref) => (
  <Board ref={ref} format="post" bg={C.sand}>
    <Brandmark accent={C.cedar} />
    <Abs style={{ left: 72, top: 200, right: 72 }}>
      <p style={{ ...display, fontSize: 92, lineHeight: 0.98, fontWeight: 600, letterSpacing: '-0.03em' }}>
        Servi <em style={{ fontWeight: 400, color: C.cedar }}>tiède.</em>
      </p>
      <p style={{ ...sans, fontSize: 30, marginTop: 18, color: '#6B574B' }}>À partager… en théorie.</p>
    </Abs>
    <Abs style={{ left: 220, top: 400 }}>
      <PastryPlate size={700} />
    </Abs>
    <Abs style={{ left: 72, right: 72, bottom: 128, display: 'flex', justifyContent: 'space-between' }}>
      <p style={{ ...display, fontSize: 36, fontWeight: 600 }}>
        Kalb el louz <span style={{ ...sans, fontSize: 28, fontWeight: 700 }}>· 220 DA</span>
      </p>
      <p style={{ ...display, fontSize: 36, fontWeight: 600 }}>
        Figues &amp; noix <span style={{ ...sans, fontSize: 28, fontWeight: 700 }}>· 450 DA</span>
      </p>
    </Abs>
    <Handle right="Le menu d’hiver" />
  </Board>
))

/* 7 — Ritual quote */
const P7 = art((ref) => (
  <Board ref={ref} format="post" bg={C.clay} color={C.espresso}>
    <Pattern color={C.espresso} opacity={0.09} />
    <Brandmark accent={C.cream} />
    <Abs style={{ left: 72, top: 170 }}>
      <p style={{ ...display, fontSize: 340, lineHeight: 1, color: C.cream, opacity: 0.85 }}>“</p>
    </Abs>
    <Abs style={{ left: 72, right: 90, top: 400 }}>
      <p style={{ ...display, fontSize: 104, lineHeight: 1.02, fontWeight: 600, letterSpacing: '-0.03em' }}>
        Prenez votre temps.
        <br />
        <em style={{ fontWeight: 400, color: C.cream }}>L’hiver est long.</em>
      </p>
      <p style={{ ...arabic, fontSize: 52, marginTop: 50, textAlign: 'right' }} dir="rtl">
        خذ وقتك، الشتاء طويل.
      </p>
    </Abs>
    <Handle />
  </Board>
))

/* 8 — Craft: tamina in 3 steps */
const STEPS = [
  ['Torréfier', 'La semoule, à sec, jusqu’à la couleur du sable.', C.saffron],
  ['Lier', 'Miel de jujubier et beurre noisette, à la cuillère.', C.clay],
  ['Couronner', 'Sur un latte double, juste avant de servir.', C.cedar],
] as const

const P8 = art((ref) => (
  <Board ref={ref} format="post" bg={C.cream}>
    <Brandmark />
    <Abs style={{ left: 72, right: 72, top: 190 }}>
      <p style={{ ...caps, fontSize: 20, color: C.cedar }}>Derrière le comptoir</p>
      <p style={{ ...display, fontSize: 88, lineHeight: 1, fontWeight: 600, letterSpacing: '-0.03em', marginTop: 16 }}>
        La tamina, <em style={{ fontWeight: 400, color: C.clay }}>en trois gestes.</em>
      </p>
    </Abs>
    <Abs style={{ left: 72, right: 72, top: 480, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30 }}>
      {STEPS.map(([title, body, color], i) => (
        <div key={title} style={{ background: '#FBF7F0', borderRadius: 36, padding: 34, minHeight: 380, border: '2px solid rgba(43,27,20,.1)' }}>
          <div style={{ width: 96, height: 96, borderRadius: 999, background: color, color: i === 0 ? C.espresso : C.cream, display: 'grid', placeItems: 'center', ...display, fontSize: 52, fontWeight: 600 }}>
            {i + 1}
          </div>
          <p style={{ ...display, fontSize: 46, fontWeight: 600, marginTop: 30 }}>{title}</p>
          <p style={{ ...sans, fontSize: 26, lineHeight: 1.45, marginTop: 14, color: '#6B574B' }}>{body}</p>
        </div>
      ))}
    </Abs>
    <Handle right="Craft" />
  </Board>
))

/* 9 — Community: come in */
const P9 = art((ref) => (
  <Board ref={ref} format="post" bg={C.espresso} color={C.cream}>
    <Rain opacity={0.16} count={80} seed={53} />
    <Brandmark dark />
    <Abs style={{ right: 60, top: 170 }}>
      <ArchDoor w={460} />
    </Abs>
    <Abs style={{ left: 72, top: 300, width: 470 }}>
      <p style={{ ...display, fontSize: 104, lineHeight: 0.95, fontWeight: 600, letterSpacing: '-0.035em' }}>
        Entrez,
        <br />
        <em style={{ fontWeight: 400, color: C.saffron }}>il fait chaud.</em>
      </p>
      <p style={{ ...sans, fontSize: 28, lineHeight: 1.5, marginTop: 36, color: 'rgba(245,237,224,.88)' }}>
        14 rue Didouche Mourad
        <br />
        Sam–jeu 7h30–22h · ven dès 14h
      </p>
      <Badge style={{ marginTop: 40, whiteSpace: 'nowrap' }}>Tampon d’hiver offert</Badge>
    </Abs>
    <Handle dark />
  </Board>
))

/* ---------------- Stories (1080 × 1920) ---------------- */

const S1 = art((ref) => (
  <Board ref={ref} format="story" bg={C.espresso} color={C.cream}>
    <Rain opacity={0.18} count={140} seed={11} h={1920} />
    <Brandmark dark style={{ top: 120 }} />
    <Abs style={{ left: 72, right: 72, top: 330 }}>
      <Badge>Nouveau aujourd’hui</Badge>
      <p style={{ ...display, fontSize: 150, lineHeight: 0.92, fontWeight: 600, letterSpacing: '-0.04em', marginTop: 40 }}>
        Le menu
        <br />
        <em style={{ fontWeight: 400, color: C.clay }}>d’hiver</em>
        <br />
        est là.
      </p>
    </Abs>
    <Abs style={{ left: 90, right: 90, top: 1060, background: '#FBF7F0', borderRadius: 48, padding: 44, color: C.espresso, boxShadow: '0 30px 80px rgba(0,0,0,.35)' }}>
      <p style={{ ...sans, fontWeight: 700, fontSize: 38, textAlign: 'center' }}>Vous commencez par quoi ?</p>
      {[
        ['Tamina latte', 62],
        ['Chocolat épicé', 38],
      ].map(([label, pct]) => (
        <div key={label} style={{ position: 'relative', marginTop: 28, height: 104, borderRadius: 999, background: 'rgba(43,27,20,.08)', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, width: `${pct}%`, background: label === 'Tamina latte' ? C.saffron : C.sand }} />
          <div style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', ...sans, fontWeight: 700, fontSize: 36 }}>
            <span>{label}</span>
            <span>{pct}%</span>
          </div>
        </div>
      ))}
    </Abs>
    <Abs style={{ left: 0, right: 0, bottom: 130, textAlign: 'center' }}>
      <p style={{ ...arabic, fontSize: 48 }} dir="rtl">
        قائمة الشتاء وصلت
      </p>
    </Abs>
  </Board>
))

const S2 = art((ref) => (
  <Board ref={ref} format="story" bg={C.teal} color={C.cream}>
    <Pattern color={C.saffron} opacity={0.12} size={90} />
    <Brandmark dark style={{ top: 120 }} />
    <Abs style={{ left: 72, right: 72, top: 300, textAlign: 'center' }}>
      <p style={{ ...caps, fontSize: 26, color: C.saffron }}>Le menu d’hiver</p>
      <p style={{ ...display, fontSize: 168, lineHeight: 0.9, fontWeight: 600, letterSpacing: '-0.04em', marginTop: 20 }}>
        Tamina <em style={{ fontWeight: 400, color: C.saffron }}>latte</em>
      </p>
    </Abs>
    <Abs style={{ left: 230, top: 640 }}>
      <TaminaGlass size={620} />
    </Abs>
    <Abs style={{ right: 90, top: 720, transform: 'rotate(8deg)' }}>
      <div style={{ width: 230, height: 230, borderRadius: 999, background: C.clay, color: C.espresso, display: 'grid', placeItems: 'center', textAlign: 'center', ...display, fontWeight: 600, fontSize: 64, lineHeight: 0.9 }}>
        520
        <br />
        <span style={{ ...sans, fontSize: 30, fontWeight: 700 }}>DA</span>
      </div>
    </Abs>
    <Abs style={{ left: 0, right: 0, bottom: 200, display: 'flex', justifyContent: 'center' }}>
      <span style={{ background: '#FBF7F0', color: C.espresso, borderRadius: 24, padding: '26px 44px', ...sans, fontWeight: 700, fontSize: 36, display: 'flex', alignItems: 'center', gap: 18, boxShadow: '0 20px 60px rgba(0,0,0,.3)' }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={C.clay} strokeWidth="2.4" strokeLinecap="round" aria-hidden>
          <path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1" />
        </svg>
        VOIR LA CARTE
      </span>
    </Abs>
  </Board>
))

const S3 = art((ref) => (
  <Board ref={ref} format="story" bg={C.cream}>
    <Brandmark style={{ top: 120 }} />
    <Abs style={{ left: 72, right: 72, top: 290 }}>
      <p style={{ ...caps, fontSize: 26, color: C.cedar }}>Où nous trouver</p>
      <p style={{ ...display, fontSize: 132, lineHeight: 0.94, fontWeight: 600, letterSpacing: '-0.04em', marginTop: 18 }}>
        Au cœur
        <br />
        <em style={{ fontWeight: 400, color: C.clay }}>d’Alger Centre.</em>
      </p>
    </Abs>
    <Abs style={{ left: 72, right: 72, top: 720, height: 680, borderRadius: 48, overflow: 'hidden', background: C.sand }}>
      <svg width={936} height={680} viewBox="0 0 936 680" aria-hidden>
        <path d="M0 520C200 470 360 520 560 430S860 330 936 360V680H0z" fill={C.teal} opacity=".85" />
        <g stroke="#FBF7F0" strokeWidth="26" strokeLinecap="round" fill="none">
          <path d="M-20 120L960 300" />
          <path d="M140 -20L420 700" />
          <path d="M520 -20L640 460" />
          <path d="M-20 360C220 330 460 260 960 140" />
        </g>
        <g stroke={C.espresso} strokeOpacity=".15" strokeWidth="2" fill="none">
          <path d="M-20 120L960 300M140 -20L420 700M520 -20L640 460M-20 360C220 330 460 260 960 140" />
        </g>
        <text x="610" y="250" transform="rotate(-11 610 250)" style={{ ...sans, fontWeight: 700, fontSize: 22, letterSpacing: 3 }} fill={C.cedar}>
          RUE DIDOUCHE MOURAD
        </text>
        <text x="60" y="600" style={{ ...sans, fontWeight: 700, fontSize: 22, letterSpacing: 3 }} fill="#FBF7F0">
          BAIE D’ALGER
        </text>
        <g transform="translate(560 220)">
          <circle r="64" fill={C.clay} opacity=".25" />
          <circle r="40" fill={C.espresso} />
          <path d="M0-22l6 9 11-2-2 11 9 6-9 6 2 11-11-2-6 9-6-9-11 2 2-11-9-6 9-6-2-11 11 2z" fill={C.clay} />
        </g>
      </svg>
    </Abs>
    <Abs style={{ left: 72, right: 72, top: 1450 }}>
      <p style={{ ...display, fontSize: 52, fontWeight: 600 }}>14 rue Didouche Mourad</p>
      <p style={{ ...sans, fontSize: 34, marginTop: 10, color: '#6B574B' }}>Sam–jeu 7h30–22h · ven dès 14h</p>
    </Abs>
    <Abs style={{ left: 72, right: 72, bottom: 140, display: 'flex', alignItems: 'center', gap: 24, background: C.espresso, color: C.cream, borderRadius: 999, padding: '26px 40px' }}>
      <Logo variant="icon" colors={REVERSED_COLORS} style={{ width: 64, height: 64 }} />
      <span style={{ ...sans, fontSize: 34, fontWeight: 600 }}>Répondez « Saha » pour réserver</span>
    </Abs>
  </Board>
))

export const ARTBOARDS: Record<string, Art> = { p1: P1, p2: P2, p3: P3, p4: P4, p5: P5, p6: P6, p7: P7, p8: P8, p9: P9, s1: S1, s2: S2, s3: S3 }
