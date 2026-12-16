import { toPng } from 'html-to-image'
import { SIZE } from '../campaign/kit'
import type { Format } from '../campaign/data'

const FONT_CSS_URL =
  'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..800;1,9..144,300..700&family=Manrope:wght@400;500;600;700&family=Reem+Kufi:wght@400..700&display=swap'
const KEEP_SUBSETS = ['latin', 'latin-ext', 'arabic']

let fontCss: Promise<string> | null = null

const blobToDataUrl = (blob: Blob) =>
  new Promise<string>((resolve, reject) => {
    const r = new FileReader()
    r.onload = () => resolve(r.result as string)
    r.onerror = () => reject(r.error)
    r.readAsDataURL(blob)
  })

/**
 * html-to-image cannot read the cross-origin Google Fonts stylesheet, so we fetch it
 * ourselves and inline each woff2 file as a data URL (latin, latin-ext, arabic only).
 */
function embeddedFonts(): Promise<string> {
  fontCss ??= (async () => {
    try {
      const css = await (await fetch(FONT_CSS_URL)).text()
      const blocks = css.split(/(?=\/\* [a-z-]+ \*\/)/).filter((b) => KEEP_SUBSETS.some((s) => b.startsWith(`/* ${s} */`)))
      const out = await Promise.all(
        blocks.map(async (b) => {
          const url = b.match(/url\((https:[^)]+)\)/)?.[1]
          if (!url) return b
          const data = await blobToDataUrl(await (await fetch(url)).blob())
          return b.replace(url, data)
        }),
      )
      return out.join('\n')
    } catch {
      fontCss = null
      return ''
    }
  })()
  return fontCss
}

/** Render an artboard node (laid out at full size) to a PNG data URL at its native resolution. */
export async function artboardToPng(node: HTMLElement, format: Format): Promise<string> {
  await document.fonts.ready
  const { w, h } = SIZE[format]
  return toPng(node, { width: w, height: h, pixelRatio: 1, cacheBust: true, fontEmbedCSS: await embeddedFonts() })
}

export function downloadDataUrl(url: string, filename: string) {
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
}

export function fileName(id: string, title: string) {
  const slug = title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `qahwa-slow-winter-${id}-${slug}.png`
}
