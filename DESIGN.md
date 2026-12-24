# DESIGN.md — Raman Tiwari Portfolio (Night Cairn)

_Documented from the built static Astro site on 24 Dec 2026 (updated with midnight night-sky palette matching the user's starry `raman.png`)._

## Identity & Mood

**Night Cairn** is a quiet, atmospheric midnight-blue night portfolio built for fellow engineers and designers. It measures work instead of pitching it: no poster-scale hero, no loud neon accents, and no featured single-project showcase. The palette is sampled directly from Raman's starry pixel-art portrait (`public/images/raman.png`).

## Color System

All text and borders are tinted from the midnight sky hue (never flat neutral grey on blue surfaces). Contrast meets WCAG AA (≥ 4.5:1) against both the sky gradient and card panels.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#0a0d14` | Primary base fallback |
| `--bg-zenith` | `#07090f` | Upper night sky gradient stop |
| `--bg-mid` | `#0c101a` | Mid-sky gradient stop |
| `--bg-horizon` | `#111726` | Lower horizon gradient stop |
| `--deep` | `#05070c` | Deep ridge tone |
| `--panel` | `rgba(14, 18, 28, 0.78)` | Card and stat panel surface |
| `--panel-2` | `rgba(20, 26, 39, 0.88)` | Hover card and elevated focus surface |
| `--ink` | `#f1f3f8` | Headings, project names, primary values |
| `--body` | `#c4cad6` | Primary prose and active secondary links |
| `--muted` | `#969fb2` | Dates, metadata, footer headers, secondary captions |
| `--faint` | `#7f899e` | Micro-labels, project indices, stack lists (AA-safe) |
| `--accent` | `#d6deee` | Tiny marks only: active nav underline, status dot, pill text |
| `--white` | `#ffffff` | Hover foreground state |
| `--hair` | `rgba(195, 208, 232, 0.09)` | Default 1px hairlines and card borders |
| `--hair-2` | `rgba(195, 208, 232, 0.2)` | Hover borders, pill borders, avatar frame |
| `--tint` | `rgba(195, 208, 232, 0.06)` | Subtle pill fill |
| `--link-line` | `rgba(195, 208, 232, 0.3)` | Resting inline link underline |
| `--link-line-strong` | `rgba(241, 243, 248, 0.75)` | Hover inline link underline |

### Atmosphere

- **Sky gradient:** Fixed vertical deep blue-black gradient from `#07090f` zenith through `#0c101a` mid-sky to `#111726` horizon (leaning toward black, not navy).
- **Starfield:** 34 static crisp stars (`0.9–1.3px`, varied starlight white/ice-blue/warm-white tones) plus 6 gently twinkling stars (disabled under `prefers-reduced-motion`).
- **Moonlight glow:** Restrained radial glow (`rgba(110, 128, 175, 0.09)` fading to transparent) behind the upper hero.
- **Ridges & mist:** Two layered deep blue-black ridge silhouettes (`#111623 → #090c14` and `#0b0f18 → #06080d`) with soft blurred horizon mist anchored behind the footer.

## Typography

Self-hosted locally via `@fontsource` (zero external font requests):

- **Display / titles (`--serif`):** `Instrument Serif` (400, 400 italic) — wordmark (`22px`), page `h1` (`32px`, `29px` on narrow phones), section `h2` (`28px`), card names (`24px` compact / `27px` detailed), stat values (`29px`), writing titles (`19px` home / `24px` writing page).
- **Body (`--sans`):** `DM Sans` (400, 500, 600) — lead copy (`14.5px`, `max-width: 60–62ch`), card descriptions (`13.5–14px`), facts values (`13.5px`), nav and footer links (`13–13.5px`).
- **Micro-labels & measurements (`--mono`):** `IBM Plex Mono` (400, 500) — tracked uppercase labels (`10–11px`), indices `01–04`, dates, stack strings, and measured units with `font-variant-numeric: tabular-nums`.

## Layout & Spacing

- **Column:** Centered `1160px` max-width container (`24px` horizontal padding desktop, `18px` mobile).
- **Header (`60px`):** `1fr auto 1fr` grid — serif wordmark left, centered nav (`About` → `/`, `Work` → `/work/`, `Writing` → `/writing/`), mono timezone (`Mumbai · IST`) + availability pill right. Below `960px`, metadata hides and nav right-aligns inline on one row.
- **Footer:** Identical 3-column grid on every page — `Site` (About, Work, Writing, Contact) / `Elsewhere` (GitHub, X, LinkedIn) / `Direct` (Email) — plus bottom bar (`© 2026 Raman Tiwari · @ramantiw45` left, `Back to top` right). Stacks to 2 columns below `560px`.
- **Radii:** `--radius: 10px` on project cards and measured stats panel; `12px` on the portrait frame; `999px` on pills.
- **Equal project weight:** All four projects (`01 DocSpecs`, `02 Udhaar Book`, `03 Sloth Ledger`, `04 Sill`) share the exact same 2×2 grid, card component (`ProjectCard.astro`), height (`height: 100%`), anatomy, and figure count (2 figures on `/`, 4 figures on `/work/`).

## Components & Craft Details

- **Icons (`ArrowIcon.astro`):** Crisp `1.25px`-stroke inline SVG arrows (`up-right`, `right`, `up`) matching line height — no unicode icon stand-ins.
- **Links (`.uline`):** Underlined inline links with subtle `translate` micro-movement on icons; `:focus-visible` uses a `1.5px` `#EDEDED` outline with `3px` offset.
- **Motion:** Single restrained entrance (`settle-in`: `translateY(6px)` from `opacity: 0.9` over `0.4s cubic-bezier(0.16, 1, 0.3, 1)`), zero scatter fades, full `prefers-reduced-motion: reduce` support.
- **Browser surfaces:** Styled `::selection`, `scrollbar-color`, `caret-color`, `color-scheme: dark`, `text-wrap: balance` on headings, and a keyboard skip link.

## Assets & Provenance

- `public/images/raman.png` — user-supplied starry-night pixel-art portrait (24 Dec 2026). Rendered in the `/` opener inside a `120×120px` desktop / `102×102px` mobile rounded hairline frame (`18px`/`16px` radius) in full original color, cleanly cropped (`transform: scale(1.16); transform-origin: 48% 36%;`) so the bottom-right corner mark stays outside the frame.
- `public/favicon.svg` — authored midnight-blue geometric SVG monogram (`R.`) with a single star dot.

## Pages & Deployment

- `/` (`src/pages/index.astro`) — Home = About landing (portrait, headline, lead, links, 4-cell facts strip, 2×2 equal project cards, 4-cell measured stats panel, 3-row writing list, contact band).
- `/work/` (`src/pages/work/index.astro`) — Expanded equal 2×2 view of all four live projects.
- `/writing/` (`src/pages/writing/index.astro`) — Editable list seeded with three real DEV posts.
- Static build (`output: 'static'`, `base: '/'` locally). All internal links use `withBase()` in `src/data/site.ts` so updating `base` in `astro.config.mjs` for GitHub Pages requires a single line change.
