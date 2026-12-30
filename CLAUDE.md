# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Start dev server at http://localhost:8080
npm run build      # Production build (client build + prerender of index.html, see below)
npm run build:dev  # Development build
npm run lint       # ESLint with zero warnings tolerance
npm test           # Tests of the /app page's links (node --test, tests/)
npm run preview    # Preview production build
```

There are no tests configured in this project.

## Architecture

Single-page React app (Vite + TypeScript + Tailwind) for the Soomi website — a carpooling platform for local communities.

**Single page, section-based layout.** The only real route is `/` (`src/pages/Index.tsx`), which renders all sections vertically: `Header → Hero → Features → Mission → Services → Collaborators → Contact → Footer`. Navigation uses anchor links (`#inici`, `#caracteristiques`, `#missio-valors`, `#serveis`, `#collaboradors`, `#contacte`). `src/App.tsx` just renders `Index` (no router or providers: GitHub Pages serves its own 404 for unknown paths). A single `IntersectionObserver` in `Index.tsx` reveals `.animate-on-scroll` elements; the hero is not animated that way so it paints straight from the prerendered HTML.

**Prerendered at build time.** `npm run build` renders `<App />` to static HTML (`src/entry-server.tsx` → `scripts/prerender.mjs`), injects it into `dist/index.html` with the CSS inlined and the font preloaded; `src/main.tsx` then hydrates it (the dev server still renders client-side). Components must therefore render without browser APIs: only touch `window`/`document` inside effects or event handlers (see `useIsMobile`, which uses `useSyncExternalStore` with a server fallback), and keep the first render identical on server and client.

**Content/component separation.** Each section component has a co-located `*.data.js` file holding all copy/content (in Catalan). To change text, edit the `.data.js` file — not the component. Example: `src/components/hero/Hero.data.js` + `src/components/hero/Hero.tsx`.

**Data files:**
- `src/components/layout/Layout.data.js` — nav items and footer content, including the Instagram link (shared by Header, Footer and Contact)
- `src/components/hero/Hero.data.js`
- `src/components/features/Features.data.js`
- `src/components/mission/Mission.data.js`
- `src/components/services/Services.data.js`
- `src/components/collaborators/Collaborators.data.js` — pilot description, partner logos (marquee) and funder logos (fixed order)
- `src/components/contact/Contact.data.js`

**Styling conventions:**
- `@` alias resolves to `src/`
- Custom brand colors: `soomi-*` (yellow, #FFD400 as 500) and `secondary-*` (green, #4F772D as 500)
- Font: Montserrat
- Scroll-triggered animations use the class `animate-on-scroll` + `visible` toggled by an `IntersectionObserver` in `Index.tsx`
- `cn()` from `src/lib/utils.ts` for conditional Tailwind classes (clsx + tailwind-merge)

**UI components** in `src/components/ui/` are shadcn/ui-style components. `SpacedSoomiLogo` in `src/components/ui/spaced-soomi-logo.tsx` applies corporate logo spacing rules (margin factors differ between `"main"` and `"secondary"` logo types).

**The `/app` page** (`public/app/`) opens the app or its store. What it does on each device is decided in `links.js`, tested in `tests/app-links.test.mjs`. `tests/fixtures/deep_links.json` is the same file as `test/fixtures/deep_links.json` in the `frontend` repo, whose app reads the same links: change both.

**Assets** live in `public/assets/`: SVG icons in `/assets/icons/`, images in `/assets/images/`. Everything under `public/` is deployed, so only put optimized, referenced files there (e.g. resized WebP). Source originals (full-size PNG captures, etc.) go in `design/` at the repo root, e.g. `design/screenshots/`, `design/collaborators/` and `design/qr/` (print files of the `https://soomi.cat/app/` QR, same code as `public/assets/images/app-qr.svg`), which is not deployed.
