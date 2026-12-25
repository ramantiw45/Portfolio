# Raman Tiwari — Portfolio

> **Peeling back abstractions to build better software.**

Personal static portfolio built with **Astro** for **Raman Tiwari** (Computer Engineering student, Mumbai University / TCET Mumbai), focused on Java Full Stack development, backend system architecture, and cloud infrastructure.

- **Live site:** https://ramantiwari.me
- **Repository:** https://github.com/ramantiw45/Portfolio

---

## Pages & Routes

| Route | Purpose |
|---|---|
| `/` | **About (landing)** — multilingual greeting intro (`नमस्ते → Hello → …`), circular portrait, tagline, two-column justified About bio with key facts and click-to-copy email, **Currently studying** (latest 5 lectures), **Skills & Tools** (dual colored-logo marquees + categorized **View all** modal), stacked **My Work** list (`01`–`04`), measured readings panel, **Writing** list, and contact band with in-page **Say hi** card. |
| `/work/` | Expanded equal-weight 2×2 view of all four live projects with honest-systems constraints, tech stack, four measured readings each, live links, and GitHub repository links. |
| `/MyUpdates/` | Overview of active and completed YouTube courses with progress bars, note counts, and latest update dates. |
| `/MyUpdates/[slug]/` | Full per-course lecture log (newest-logged first) with filters (**Watched**, **With notes**, **All**), IST completion timestamps (`#42` onward), optional X post links, YouTube links, and written takeaways. |
| `/writing/` | Editable static archive of three published DEV articles (no embedded widgets or runtime fetching). |
| `/404.html` | Custom Night Cairn 404 page (`noindex, nofollow`). |
| `/sitemap.xml` | Automatically generated XML sitemap covering all routes and course pages. |
| `/robots.txt` | Crawler directives pointing to `https://ramantiwari.me/sitemap.xml`. |
| `/site.webmanifest` | Web app manifest for clean mobile and search branding. |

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

## Tech Stack, Design & SEO

- **Framework:** [Astro](https://astro.build/) v5 (`output: 'static'`, `site: 'https://ramantiwari.me'`, `base: '/'`, `trailingSlash: 'always'`)
- **Typography (self-hosted via `@fontsource`):** `Instrument Serif`, `DM Sans`, `IBM Plex Mono` (zero external font requests)
- **Icons:** Inline SVGs — 19 logos from `simple-icons` (dev dependency) + 6 custom colored vector marks (AWS, Azure, SQL, VS Code, Groq, Antigravity)
- **Visual language (`Night Cairn`):** Deep blue-black sky gradient (`#07090f` → `#0c101a` → `#111726`), twinkling starfield, layered ridges with horizon mist, translucent hairline panels, dual opposite-direction **Skills & Tools** marquees (`25` tools + categorized **View all** modal), scroll progress hairline, scroll reveals, and subtle starlight click ripples (silent — no audio).
- **Contact & counter:** In-page `Say hi` `<dialog>` powered by **FormSubmit** AJAX (`work.ramantiwari@gmail.com`) and a lightweight session-deduplicated footer visit counter via **Abacus** (`abacus.jasoncameron.dev`, degrades silently if blocked). No advertising or behavioral trackers.
- **SEO & discoverability:** Canonical URLs, Open Graph (`1200×630` card), Twitter Cards, `site.webmanifest`, `robots.txt`, dynamic `sitemap.xml`, `noindex, nofollow` on `404.html`, and structured **JSON-LD** (`Person`, `WebSite`, `ProfilePage`, `CollectionPage`, `ItemList`, `SoftwareSourceCode`, `BlogPosting`, `Course`, `BreadcrumbList`).
- **Accessibility:** WCAG AA contrast, semantic HTML, keyboard focus outlines, skip link, accessible native `<dialog>` modals with focus restoration, and full `prefers-reduced-motion: reduce` support.

See [DESIGN.md](./DESIGN.md) for the complete color, typography, layout, and component specification.

---

## Local Development

**Prerequisites:** Node.js 20+ (built and deployed on Node 24) and npm.

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:4321/)
npm run dev

# Build static production output to ./dist/
npm run build

# Preview the production build locally
npm run preview
```

---

## Project Structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/study-log.yml   # Mobile GitHub Issue form for logging study progress
│   └── workflows/
│       ├── deploy.yml                 # GitHub Actions Pages build & deploy (Node 24)
│       └── study-log.yml              # Automated issue-to-JSON study logger (actor-locked)
├── public/
│   ├── CNAME                          # Custom domain binding (ramantiwari.me)
│   ├── favicon.svg                    # Geometric R. monogram favicon
│   ├── robots.txt                     # Search crawler directives
│   ├── site.webmanifest               # Web app manifest
│   └── images/
│       ├── og.png                     # 1200×630 Open Graph / social preview card
│       └── raman-avatar.jpg           # Optimized 384×384 circular portrait (~28 KB)
├── scripts/
│   ├── study-log.mjs                  # CLI for managing courses, videos, notes & X links
│   └── study-menu.mjs                 # Interactive menu invoked by log-study.bat
├── src/
│   ├── components/
│   │   ├── ArrowIcon.astro            # Crisp inline SVG arrows
│   │   ├── Footer.astro               # Shared 3-column footer + last-updated + visit counter
│   │   ├── GreetingIntro.astro        # Multilingual preloader on /
│   │   ├── Header.astro               # Shared header & active nav (About / Work / Updates / Writing)
│   │   ├── ProjectCard.astro          # Equal-weight project cards (/work/)
│   │   ├── SayHiModal.astro           # In-page contact dialog wired to FormSubmit
│   │   ├── SkillIcon.astro            # Inline colored SVG logos (25 tools)
│   │   └── SkillsModal.astro          # Categorized Skills & Tools dialog (6 categories)
│   ├── data/
│   │   ├── courses/                   # Per-course JSON logs (57 lectures seeded)
│   │   ├── learning.ts                # Course loader, dedupe, IST date/time formatters
│   │   └── site.ts                    # Single source of truth for copy, links, skills, projects, writing
│   ├── layouts/BaseLayout.astro       # HTML shell, SEO/JSON-LD, sky/ridges, scroll & click FX
│   ├── pages/
│   │   ├── 404.astro                  # Custom noindex 404 page
│   │   ├── index.astro                # Home = About landing
│   │   ├── sitemap.xml.ts             # Static XML sitemap generator
│   │   ├── MyUpdates/
│   │   │   ├── index.astro            # Course overview
│   │   │   └── [slug].astro           # Per-course lecture log with filters
│   │   ├── work/index.astro           # Expanded equal-weight projects view
│   │   └── writing/index.astro        # DEV writing archive
│   └── styles/global.css              # Design tokens, atmosphere, typography, animations
├── astro.config.mjs                   # Static output + https://ramantiwari.me config
├── DESIGN.md                          # Design system documentation
├── log-study.bat                      # Double-click Windows launcher for daily study logs
└── package.json
```

---

## Daily Study Log Workflow

The **Currently studying** section on `/` displays progress and the **latest 5 watched lectures** for the active course (`src/data/courses/<slug>.json`). Completed courses move automatically to the Completed strip on `/` and `/MyUpdates/`, while every lecture log sorts newest-logged first on `/MyUpdates/<slug>/` with duplicate-entry protection across every method.

### Option 1 — Mobile or browser (GitHub Issue)
1. Open the repo on GitHub → **Issues → New issue → Log Study Progress**.
2. Choose **Action** (`log`, `note`, or `complete`), enter the **Video number**, and optionally add **What I learned today** and an **X post URL**.
3. Submit the issue. `.github/workflows/study-log.yml` (restricted strictly to `@ramantiw45`) updates the course JSON, commits to `main`, closes the issue with a confirmation comment, and triggers a Pages redeploy.

### Option 2 — Windows double-click launcher (no commands)
Double-click **`log-study.bat`** in the project root folder. An interactive menu lets you log a completed lecture, add/edit notes, attach an X post link, check progress, complete or start a course, and optionally push live to GitHub.

### Option 3 — Terminal (`npm run study`)
```bash
# Check progress across all courses
npm run study -- status

# Mark video #43 watched today (with optional note and X post link)
npm run study -- log 43 "Checked exceptions force explicit recovery paths." --x "https://x.com/ramantiw45/status/..."

# Add or update a note and/or X link on an already-watched video
npm run study -- note 42 "Parallel streams share the common ForkJoinPool." --x "https://x.com/ramantiw45/status/..."

# Attach or update just the X post link on a video
npm run study -- post 42 "https://x.com/ramantiw45/status/..."

# Mark the active course completed
npm run study -- complete

# Start a new course directly from its YouTube playlist URL
npm run study -- add spring-boot "https://www.youtube.com/playlist?list=..."

# Re-sync playlist titles/count if new videos are added
npm run study -- sync java-full-course-2026
```

---

## Deployment (Custom Domain + GitHub Pages)

1. Push commits to `main` on `https://github.com/ramantiw45/Portfolio`.
2. GitHub Pages is configured with **Source: GitHub Actions**, custom domain **`ramantiwari.me`** (`public/CNAME`), approved TLS certificate (covering `ramantiwari.me` and `www.ramantiwari.me`), and **Enforce HTTPS** enabled.
3. `.github/workflows/deploy.yml` builds the Astro static output on Node 24 and publishes it to **https://ramantiwari.me**.

DNS records configured at Namecheap (**Advanced DNS**):
- `A` `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
- `CNAME` `www` → `ramantiw45.github.io.`

All internal links and asset paths route through `withBase()` in `src/data/site.ts`.

---

## Contact

- **Email:** [work.ramantiwari@gmail.com](mailto:work.ramantiwari@gmail.com)
- **X:** [@ramantiw45](https://x.com/ramantiw45)
- **GitHub:** [ramantiw45](https://github.com/ramantiw45)
- **LinkedIn:** [linkedin.com/in/ramantiw45](https://linkedin.com/in/ramantiw45)
