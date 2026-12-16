# Slow Winter — Qahwa & Co. Instagram campaign

A 9-post + 3-story Instagram campaign for a fictional Algiers coffee house, built as real 1080 px React artboards you can preview in an Instagram-style feed, review, and export as PNG.

**Live demo:** https://elhaithemsaidberarma.github.io/qahwa-social-campaign/

![Campaign feed preview](docs/screenshot.png)

## The campaign

*L’hiver, lentement — شتاء على مهل.* In Algiers, rain is a reason to stay in. The campaign turns it into a reason to come in, launching a six-item winter menu built around **tamina latte**.

| Feed (newest first) | Stories |
| --- | --- |
| ![The 9 posts](docs/posts.png) | ![The 3 stories](docs/stories.png) |

## Features

- **12 artboards as code**: 9 feed posts (1080×1080) and 3 stories (1080×1920), all React components laid out in real pixels and scaled to fit any screen.
- **Instagram-style profile**: bio, story highlights, 3-column grid in posting order, hover titles.
- **Single-post view**: caption (FR / EN / AR), hashtags, *Copy caption*, schedule, pillar and alt text; ← → keys browse posts.
- **Story viewer**: auto-advancing progress bars, tap zones, pause (space), reduced-motion aware.
- **Export PNG** per asset at native resolution, and **Export all** as a zip (`posts/`, `stories/`). Fonts are embedded so the PNGs match the screen.
- **Client review**: mark each asset *Approved* / *Needs changes* with a note; progress shows on the feed.
- **Campaign brief**: goal and KPIs, two audience personas, content pillars, a full posting schedule, and the voice.
- Dark mode, keyboard accessible, responsive from 360 px.
- Uses the brand system from [qahwa-brand-identity](https://elhaithemsaidberarma.github.io/qahwa-brand-identity/): the arch logo, zellige pattern, palette and Fraunces / Manrope / Reem Kufi.

![Post view in dark mode](docs/post-view.png)

## Tech stack

Vite · React · TypeScript · Tailwind CSS v4 · Framer Motion · html-to-image · JSZip · React Router (HashRouter) · GitHub Pages

## Run locally

```bash
git clone https://github.com/ElhaithemSaidBerarma/qahwa-social-campaign.git
cd qahwa-social-campaign
npm install
npm run dev
```

`npm run build` outputs a static site in `dist/`.

## Data

Data is stored locally in your browser (`localStorage`): review statuses, notes and the theme. No account, no server.

---

Qahwa & Co. is a fictional brand created for this portfolio. Design and code by **El haithem Said Berarma**. MIT licensed.
