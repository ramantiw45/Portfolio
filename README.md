# Raman Tiwari — Portfolio

> **Peeling back abstractions to build better software.**

Personal static portfolio built with **Astro** for **Raman Tiwari** (Computer Engineering student, Mumbai University / TCET Mumbai), focused on Java Full Stack development, backend system architecture, and cloud infrastructure.

- **Live site:** https://ramantiw45.github.io/Portfolio/
- **Repository:** https://github.com/ramantiw45/Portfolio

---

## Pages

| Route | Purpose |
|---|---|
| `/` | **About (landing)** — portrait, tagline, two-column About bio with key facts, dual colored-logo skills & tools marquees, stacked `My Work` list (`01`–`04`, live + GitHub links), measured readings panel, `Writing` list, and contact band. |
| `/work/` | Expanded equal-weight 2×2 view of all four live projects with stack details, honest-systems constraints, four measured readings each, live links, and source repository links. |
| `/writing/` | Editable static list seeded with three published DEV posts (no embedded widgets or runtime fetching). |
| `/MyUpdates/` | Overview of active and completed YouTube courses with progress bars and note counts. |
| `/MyUpdates/[slug]/` | Full per-course lecture log with filters (**Watched**, **With notes**, **All**), exact completion date/time (`#42` onward), YouTube links, and written takeaways. |

---

## Featured Projects

All four projects carry equal visual weight and link directly to both their live deployment and source repository:

| # | Project | Summary | Live | Repository |
|---|---|---|---|---|
| 01 | **DocSpecs** | Serverless invoice extraction on AWS with a side-by-side verification desk and a hard page meter (`$0.00/mo` idle, `$0.01/page`). | [Live ↗](https://d2gr8b370v0hxu.cloudfront.net) | [GitHub ↗](https://github.com/ramantiw45/DocSpecs) |
| 02 | **Udhaar Book** | Photograph a shop's handwritten khata, confirm each line, and generate balances and WhatsApp reminders in `en / hi / mr` (`0` API keys, `4` open-weight lanes). | [Live ↗](https://udhaar-book.onrender.com) | [GitHub ↗](https://github.com/ramantiw45/UdhaarBook) |
| 03 | **Sloth Ledger** | A ledger of minutes reclaimed: Qwen judges, TimescaleDB counts (`15 min` reclaimed/week, `8` cards on tray). | [Live ↗](https://sloth-ledger.onrender.com) | [GitHub ↗](https://github.com/ramantiw45/SlothLedger) |
| 04 | **Sill** | Weather told the way you'd tell a roommate — keyless, accountless, static (`3-day` outlook, `0` keys/accounts). | [Live ↗](https://ramantiw45.github.io/Weather-App/) | [GitHub ↗](https://github.com/ramantiw45/Weather-App) |

---

## Writing

- [Sloth Ledger: the model has an opinion, the ledger has the numbers](https://dev.to/ramantiw45/sloth-ledger-the-model-has-an-opinion-the-ledger-has-the-numbers-22gc) — 24 Oct 2026
- [Udhaar Book: photograph the khata, get the udhaar back](https://dev.to/ramantiw45/udhaar-book-photograph-the-khata-get-the-udhaar-back-5bej) — 18 Oct 2026
- [I planned a walk in 60 seconds, then walked for two hours](https://dev.to/ramantiw45/i-planned-a-walk-in-60-seconds-then-walked-for-two-hours-open-weight-ai-no-gpu-248o) — 08 Oct 2026

---

## Tech Stack & Design System

- **Framework:** [Astro](https://astro.build/) v5 (`output: 'static'`, `base: '/Portfolio/'`)
- **Typography (self-hosted via `@fontsource`):** `Instrument Serif`, `DM Sans`, `IBM Plex Mono`
- **Icons:** Inline SVGs — 19 logos from `simple-icons` (dev dependency) + 6 custom colored vector marks (AWS, Azure, SQL, VS Code, Groq, Antigravity)
- **Visual & audio language (`Night Cairn`):** Deep blue-black sky gradient leaning toward black (`#07090f` → `#0c101a` → `#111726`), twinkling starfield, layered distant ridges with horizon mist, translucent hairline panels, dual opposite-direction marquees (`25` tools), scroll progress hairline, scroll reveals, subtle starlight click ripples, and a delicate Web Audio click chime (zero external audio files).
- **Accessibility & performance:** WCAG AA contrast, semantic HTML, keyboard focus outlines, skip link, full `prefers-reduced-motion: reduce` support, zero runtime font/icon CDN calls, zero third-party trackers.

See [DESIGN.md](./DESIGN.md) for the complete color, type, and layout specification.

---

## Local Development

**Prerequisites:** Node.js 20+ (built and tested on Node 24) and npm.

```bash
# Install dependencies
npm install

# Start local dev server
npm run dev

# Build static production output to ./dist/
npm run build

# Preview the production build locally
npm run preview
```

> With `base: '/Portfolio/'` configured for GitHub Pages, the local preview is served at `http://localhost:4321/Portfolio/`.

---

## Project Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Actions Pages deployment
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── og.png                 # 1200×630 Open Graph / social preview card
│       └── raman-avatar.jpg       # Optimized 384×384 portrait (~28 KB)
├── src/
│   ├── components/
│   │   ├── ArrowIcon.astro        # Shared crisp SVG arrows
│   │   ├── Footer.astro           # Shared 3-column footer (Site / Elsewhere / Direct)
│   │   ├── Header.astro           # Shared header & active nav
│   │   ├── ProjectCard.astro      # Equal-weight project cards (/work/)
│   │   ├── SayHiModal.astro       # In-page message card wired to FormSubmit
│   │   ├── SkillIcon.astro        # Inline colored SVG logos (25 tools)
│   │   └── SoundControl.astro     # Subtle Web Audio click chime
│   ├── data/site.ts               # Single source of truth for copy, links, projects, writing
│   ├── layouts/BaseLayout.astro   # HTML shell, sky/ridges, scroll & click micro-interactions
│   ├── pages/
│   │   ├── 404.astro              # Custom Night Cairn 404 page
│   │   ├── index.astro            # Home = About landing
│   │   ├── work/index.astro       # Expanded projects view
│   │   └── writing/index.astro    # DEV writing archive
│   └── styles/global.css          # Tokens, atmosphere, typography, animations
├── astro.config.mjs               # Static output + GitHub Pages site/base
├── DESIGN.md                      # Design system documentation
└── package.json
```

---

## Daily Study Log Workflow

The **Currently studying** section on `/` automatically displays your latest **5 watched videos** plus progress for the active course (`src/data/courses/<slug>.json`). Completed courses automatically appear on `/MyUpdates/` and `/MyUpdates/<slug>/` with every lecture, completion timestamp (IST), and note you wrote.

### Option 1 — From your phone or browser (GitHub Issue)
1. Open the repo on GitHub → **Issues → New issue → Log Study Progress**.
2. Choose **Action** (`log`, `note`, or `complete`), enter the **Video number**, and optionally write **What I learned today**.
3. Submit the issue. `.github/workflows/study-log.yml` (restricted strictly to `@ramantiw45`) updates the course JSON, commits to `main`, closes the issue with a confirmation comment, and triggers a fresh Pages deploy.

### Option 2 — Double-click launcher (Windows, no commands needed)
Double-click **`log-study.bat`** in the project root folder. An interactive menu opens showing your active course and next unwatched lecture, lets you:
1. Log a new completed video (blocks duplicates automatically, optional note & X post link)
2. Add or update a note on a video
3. Attach or update an X post link
4. Check status / mark course completed / start a new YouTube playlist course
5. Optionally commit & push directly to GitHub to publish live

### Option 3 — From your terminal (`npm run study`)
```bash
# Check progress across all courses
npm run study -- status

# Mark video #43 watched today (no note)
npm run study -- log 43

# Mark video #43 watched with a short takeaway and optional X post link
npm run study -- log 43 "Checked exceptions force explicit recovery paths." --x "https://x.com/ramantiw45/status/..."

# Add or edit a note (and/or X post link) on an already-watched video
npm run study -- note 42 "Parallel streams share the common ForkJoinPool." --x "https://x.com/ramantiw45/status/..."

# Attach or update just the X post link on a video
npm run study -- post 42 "https://x.com/ramantiw45/status/..."

# Mark the active course completed
npm run study -- complete

# Start a brand-new course (e.g. Spring Boot) directly from its YouTube playlist
npm run study -- add spring-boot "https://www.youtube.com/playlist?list=..."

# Re-sync playlist titles/count if new videos are added
npm run study -- sync java-full-course-2026
```

---

## Deployment (GitHub Pages)

1. Push changes to the `main` branch of `https://github.com/ramantiw45/Portfolio`.
2. In the repository on GitHub, ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` builds the Astro static bundle and deploys it to:
   **https://ramantiw45.github.io/Portfolio/**

All internal links and asset paths route through `withBase()` in `src/data/site.ts`, so changing `base` in `astro.config.mjs` (for example, to `'/'` with a custom domain) updates every route automatically.

---

## Contact

- **Email:** [work.ramantiwari@gmail.com](mailto:work.ramantiwari@gmail.com)
- **X:** [@ramantiw45](https://x.com/ramantiw45)
- **GitHub:** [ramantiw45](https://github.com/ramantiw45)
- **LinkedIn:** [linkedin.com/in/ramantiw45](https://linkedin.com/in/ramantiw45)
