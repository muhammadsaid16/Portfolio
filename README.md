# Hyro — Portfolio

The personal site of **Hyro**, a frontend-first full-stack developer. A single-page
monochrome editorial portfolio: three live projects in flight, the stack behind them,
and a way to get in touch.

**Live:** [hyro-six.vercel.app](https://hyro-six.vercel.app) · **GitHub:** [@muhammadsaid16](https://github.com/muhammadsaid16)

![Hyro portfolio — hero](./docs/screenshot.png)

## Sections

`hero` · `work` · `stack` · `about` · `contact`

- **Work** — three shipped projects as alternating editorial rows. Each is a
  browser-framed real screenshot, an honest "in active development" status, and
  verified live/source links.
- **Stack** — the tools actually used across those projects, grouped Frontend /
  Backend / Database / Infrastructure & Tools.
- **About · Contact** — who is behind the work, and the direct channels to reach them.

## Projects featured

| Project | What it is | Live |
| --- | --- | --- |
| **Ruvren** | A knowledge OS built around subjects, decks and focus sessions. Runs fully offline on-device with IndexedDB and installs as a PWA. | [ruvren.vercel.app](https://ruvren.vercel.app) |
| **Hymeria Toolkit** | A local-first developer workspace: financial tracking, notes and a kanban board in one dashboard. | [hymeria-toolkit.vercel.app](https://hymeria-toolkit.vercel.app) |
| **Qestak** | A bilingual (Arabic-first) installment and payment management platform for merchants, built offline-first. | [qestak.vercel.app](https://qestak.vercel.app) |

## Tech

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 — App Router, Turbopack |
| UI | React 19, TypeScript 5 |
| Styling | Tailwind CSS 4 — CSS-first config, design tokens in `src/app/globals.css` |
| Motion | motion 13 |
| Icons | `@phosphor-icons/react` plus inline SVG |
| Type | Clash Display, self-hosted via `next/font/local` (Space Grotesk fallback) |
| Utilities | `clsx` + `tailwind-merge` |
| Lint | ESLint 9 with `eslint-config-next` |
| Hosting | Vercel |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # eslint
```

## Project structure

```
src/app/            layout, page, global styles, generated OG image
src/components/     nav, hero, work, stack, about, contact, ui primitives
src/lib/data/       profile, projects, stack — all copy lives here
src/lib/            fonts, motion tokens, utils
public/work/        project screenshots (raw captures + optimized .webp)
public/fonts/       Clash Display woff2
docs/               README assets
```

## Notes

- **Content is data.** Profile, projects and stack live in `src/lib/data/`, so
  updating copy or swapping a project screenshot never touches a component.
- **Motion respects the user.** Every scroll reveal, magnetic hover and
  scramble-decode is gated behind `prefers-reduced-motion`.
- **Link previews are generated.** `src/app/opengraph-image.tsx` renders the OG
  card at build time from the same identity data used on the page.

---

Built by [Hyro](https://github.com/muhammadsaid16).
