# DESIGN.md — Raman Tiwari Portfolio (Night Cairn)

_Updated 25 Dec 2026 to match the live static Astro site at `https://ramantiwari.me`._

## Identity & Mood

**Night Cairn** is a quiet, atmospheric midnight blue-black portfolio built for fellow engineers and designers. It measures work instead of pitching it: no poster-scale hero, no loud neon accents, and no featured single-project showcase. The palette is sampled directly from Raman's starry pixel-art portrait and darkened toward black so it reads calmly across desktop and mobile displays.

## Color System

All text, panels, and borders are tinted from the deep blue-black night sky hue. Contrast meets WCAG AA (≥ 4.5:1) against both the sky gradient and card panels.

| Token | Value | Role |
|---|---|---|
| `--bg` | `#0a0d14` | Primary base fallback |
| `--bg-zenith` | `#07090f` | Upper night sky gradient stop |
| `--bg-mid` | `#0c101a` | Mid-sky gradient stop |
| `--bg-horizon` | `#111726` | Lower horizon gradient stop |
| `--deep` | `#05070c` | Deep ridge tone |
| `--panel` | `rgba(14, 18, 28, 0.78)` | Card, chip, and stat panel surface |
| `--panel-2` | `rgba(20, 26, 39, 0.88)` | Hover card and elevated surface |
| `--ink` | `#f1f3f8` | Headings, project names, primary values |
| `--body` | `#c4cad6` | Primary prose and active secondary links |
| `--muted` | `#969fb2` | Dates, metadata, footer headers, secondary captions |
| `--faint` | `#7f899e` | Micro-labels, project indices, stack labels (AA-safe) |
| `--accent` | `#d6deee` | Tiny marks only: active nav underline, status dot, pill text, progress fill |
| `--white` | `#ffffff` | Hover foreground state |
| `--hair` | `rgba(195, 208, 232, 0.09)` | Default 1px hairlines and card borders |
| `--hair-2` | `rgba(195, 208, 232, 0.2)` | Hover borders, pill borders, modal borders, avatar frame |
| `--tint` | `rgba(195, 208, 232, 0.06)` | Subtle pill fill |
| `--link-line` | `rgba(195, 208, 232, 0.3)` | Resting inline link underline |
| `--link-line-strong` | `rgba(241, 243, 248, 0.75)` | Hover inline link underline |

### Atmosphere

- **Sky gradient:** Fixed vertical deep blue-black gradient from `#07090f` zenith through `#0c101a` mid-sky to `#111726` horizon.
- **Starfield:** 34 static stars (`0.9–1.3px`, varied starlight white, ice-blue, and warm-white hues) plus 6 gently twinkling stars (disabled under `prefers-reduced-motion`).
- **Moonlight glow:** Restrained radial glow (`rgba(110, 128, 175, 0.09)` fading to transparent) behind the upper hero.
- **Ridges & mist:** Two layered deep blue-black ridge silhouettes (`#111623 → #090c14` and `#0b0f18 → #06080d`) with soft blurred horizon mist anchored behind the footer.

## Typography

Self-hosted locally via `@fontsource` (zero external font requests):

- **Display / titles (`--serif`):** `Instrument Serif` (400, 400 italic) — wordmark (`22px` desktop / `19px` mobile), page `h1` (`32px` / `29px` mobile), section `h2` (`29px`), card names (`24px` compact / `27px` detailed), stat values (`30px`), writing titles (`21px` home / `25px` writing page). Tracking opened slightly (`0.002em`) for clean legibility on dark surfaces.
- **Body (`--sans`):** `DM Sans` (400, 500, 600) — About prose (`15px` desktop / `14.5px` mobile, `text-align: justify; text-justify: inter-word; hyphens: auto;`, `max-width: 64ch`), card descriptions (`13.5–14px`), facts values (`14px`), nav (`13.5px` / `12.5px` mobile), and footer links (`13px`).
- **Micro-labels & measurements (`--mono`):** `IBM Plex Mono` (400, 500) — tracked uppercase labels (`10–11px`), indices `01–04`, dates, stack chips, and measured units with `font-variant-numeric: tabular-nums`.

## Layout & Spacing

- **Column:** Centered `1160px` max-width container (`24px` horizontal padding desktop, `18px` mobile).
- **Header (`60px` desktop / `54px` mobile):** `1fr auto 1fr` grid — serif wordmark left, centered nav (`About` → `/`, `Work` → `/work/`, `Updates` → `/MyUpdates/`, `Writing` → `/writing/`), mono timezone (`Mumbai · IST`) + availability pill right. Below `960px`, metadata hides and nav right-aligns inline on a single row.
- **Section rhythm:** `56px` vertical padding on the two-column About band (`316px` facts rail + `64ch` justified reading column); `72–84px` top spacing between major desktop sections (`56px` on mobile).
- **Footer:** Identical 3-column grid on every page — `Site` (About, Work, Updates, Writing, Contact) / `Elsewhere` (GitHub, X, LinkedIn) / `Direct` (Email) — plus bottom bar (`© 2026 Raman Tiwari · @ramantiw45` · build-time IST `Last updated` · session-deduplicated visit counter left, `Back to top ↑` right). Stacks to 2 columns below `560px`.
- **Radii:** `--radius: 10px` on cards, study card, and measured stats panel; `16px` on native `<dialog>` modals; `50%` on the circular portrait; `999px` on pills and skill chips.
- **Equal project weight:** All four projects (`01 DocSpecs`, `02 Udhaar Book`, `03 Sloth Ledger`, `04 Sill`) share identical anatomy, height, status pill, `Code ↗` + `Open ↗` actions, and figure counts (2 figures on `/`, 4 figures on `/work/`). `My Work` and `Writing` on `/` share the exact `128px` left rail grid.

## Components & Interactions

- **Multilingual intro (`GreetingIntro.astro`):** Plays on direct visits/reloads of `/` (`नमस्ते → Hello → नमस्कार → Bonjour → Hola → Ciao → こんにちは → 안녕하세요 → Hallo`), then curtain-slides upward. Skips on internal navigation and `prefers-reduced-motion`; click or any key skips immediately.
- **Skills & Tools marquees + modal (`SkillIcon.astro`, `SkillsModal.astro`):** 25 colored inline SVG logos scrolling in two opposite-direction edge-faded marquees (`26s` LTR, `29s` RTL, pause on hover, wrapped static fallback under reduced motion). Underlined **View all →** trigger opens a native `<dialog>` card grouping all 25 items into 6 categories (Languages, Web & Data, Cloud & Infrastructure, Editors & IDEs, AI Workflow, Version Control & Collaboration).
- **In-page contact dialog (`SayHiModal.astro`):** Native `<dialog>` card wired to FormSubmit AJAX (`work.ramantiwari@gmail.com`) with client validation, honeypot field, loading/success/error states, backdrop/`Escape`/`×` dismissal, and focus restoration.
- **Icons (`ArrowIcon.astro`):** Crisp `1.25px`-stroke inline SVG arrows (`up-right`, `right`, `up`).
- **Motion & visual feedback (silent — no audio):** Top `1.5px` moonlight scroll progress hairline, progressive-enhancement scroll reveals (viewport-checked on load/scroll/hashchange so sections never stay hidden), and subtle starlight ripple + 4 sparks on pointer click. All disabled under `prefers-reduced-motion: reduce`.
- **Browser surfaces:** Styled `::selection`, `scrollbar-color`, `caret-color`, `color-scheme: dark`, `text-wrap: balance` on headings, `:focus-visible` outlines, and keyboard skip link.

## Assets & Provenance

- `public/images/raman-avatar.jpg` — optimized `384×384` JPEG (`~28 KB`) cropped from the user-supplied starry-night pixel-art portrait (master `raman.png` stays local-only and git-ignored). Rendered circular (`128×128px` desktop / `112×112px` mobile) in full original color with a subtle hairline ring.
- `public/images/og.png` — `1200×630` Open Graph / Twitter preview card displaying the circular portrait, tagline, and `ramantiwari.me`.
- `public/favicon.svg` — midnight blue-black geometric SVG monogram (`R.`) with a single star dot.

## Pages & Technical SEO

- `/` (`src/pages/index.astro`), `/work/` (`src/pages/work/index.astro`), `/MyUpdates/` (`src/pages/MyUpdates/index.astro`), `/MyUpdates/[slug]/` (`src/pages/MyUpdates/[slug].astro`), `/writing/` (`src/pages/writing/index.astro`), `/404.html` (`src/pages/404.astro`).
- Static Astro output with `site: 'https://ramantiwari.me'`, `base: '/'`, `trailingSlash: 'always'`, `robots.txt`, dynamic `sitemap.xml`, `site.webmanifest`, canonical/OG/Twitter metadata, `noindex` on 404, and truthful JSON-LD structured data per route.
- All internal links and asset paths route through `withBase()` in `src/data/site.ts`.
