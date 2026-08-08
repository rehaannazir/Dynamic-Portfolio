<div align="center">

# rehannazir.com

**Personal portfolio — a React 19 front end backed by a FastAPI service.**

[![Live](https://img.shields.io/badge/live-rehannazir.com-8B5CF6?style=flat-square)](https://rehannazir.com)
![React](https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white)

</div>

---

## Overview

Not a static template. The site is a full application: an animated React front end and an async FastAPI backend that serves portfolio content, persists contact submissions to Postgres, and sends templated email notifications — behind IP-based rate limiting.

```mermaid
flowchart LR
    subgraph Browser
        R[React 19 · Vite<br/>GSAP · Lenis · Three.js]
    end
    subgraph Vercel
        CDN[Static build<br/>immutable asset caching]
    end
    subgraph API["FastAPI · async"]
        P[/api/projects · services<br/>reviews · posts/]
        C[/api/contact/]
        RL[Rate limiter<br/>5 per hour per IP]
        MAIL[Email notification]
    end
    DB[(PostgreSQL<br/>SQLAlchemy 2.0 · asyncpg)]

    R --> CDN
    R -->|fetch| P
    R -->|submit| RL --> C
    C --> DB
    C --> MAIL
```

---

## Front end

| Area | Detail |
|---|---|
| **Framework** | React 19 with Vite 8 |
| **Styling** | Tailwind CSS 4 · JetBrains Mono |
| **Motion** | GSAP timelines · Lenis smooth scrolling |
| **3D / canvas** | Three.js scenes and hand-built canvas diagrams |
| **SEO** | `react-helmet-async` for per-route metadata |
| **Interaction** | Custom cursor, reading-progress bar, chapter rail, ambient background |

### Long-form article system

`src/features/blog/python-ideal-for-automation/` is a complete editorial build — 15 sections with a sticky table of contents, animated title, and bespoke visual components:

`HeroCanvas` · `NeuralCanvas` · `WorkflowCanvas` · `ArchDiagram` · `BrowserDiagram` · `DataDiagram` · `FloatingCode` · `CodeBlock` · `Counter` · `Callout` · `FaqItem` · `LazyMount`

`LazyMount` defers heavy canvas work until a section approaches the viewport, so the article stays responsive despite the number of animated elements.

---

## Performance engineering

Deliberate work, not defaults:

| Technique | Implementation |
|---|---|
| **CSS preload injection** | A custom Vite plugin prepends `<link rel="preload" as="style">` so the stylesheet downloads before the render-blocking tag Vite appends |
| **Manual chunk splitting** | React, GSAP/Lenis, Three.js, and Lucide are split into separate vendor bundles so a change in one doesn't invalidate the others |
| **Image optimization** | `vite-plugin-image-optimizer` — PNG 75, JPG/JPEG 82, WebP 80 |
| **Asset inlining** | Files under 4 KB inlined to cut requests |
| **Immutable caching** | Hashed build assets cached for one year; images 30 days with `stale-while-revalidate` |
| **Lazy mounting** | Canvas-heavy sections mount only when near the viewport |
| **Source maps** | Shipped intentionally — fetched only by DevTools, and a Lighthouse best-practice signal |

---

## API

| Method | Endpoint | Purpose |
|---|---|---|
| `GET` | `/api/health` | Service health check |
| `GET` | `/api/projects` | Portfolio projects |
| `GET` | `/api/services` | Service offerings |
| `GET` | `/api/reviews` | Client reviews |
| `GET` | `/api/posts` | Blog post index |
| `GET` | `/api/posts/{slug}` | A single post |
| `POST` | `/api/contact` | Submit a project inquiry |
| `GET` | `/api/contact/count` | Stored message count |

Interactive docs are served at `/docs`; the API root redirects there.

### Contact hardening

- **Rate limiting** — 5 submissions per IP per rolling hour, returning `429` beyond that
- **Real client IP** — reads `X-Forwarded-For` / `X-Real-IP` first, since a proxy would otherwise make every visitor share one bucket
- **Validation** — `email-validator` via Pydantic schemas
- **Notification** — templated HTML email dispatched with `httpx`, skipped cleanly when email is disabled
- **CORS** — restricted to configured origins, `GET`/`POST` only

---

## Getting Started

```bash
git clone https://github.com/rehaannazir/Dynamic-Portfolio.git
cd Dynamic-Portfolio
npm install
```

Backend dependencies:

```bash
cd backend
pip install -r requirements.txt
```

Run both together:

```bash
npm start          # frontend + backend concurrently
```

Or separately:

```bash
npm run dev        # Vite dev server
npm run dev:api    # uvicorn on :8000
```

Vite proxies `/api` to `http://localhost:8000` in development.

### Build

```bash
npm run build      # → dist/
npm run preview
npm run lint
```

---

## Project structure

```
.
├── src/
│   ├── app/                # App shell, Portfolio page
│   ├── components/
│   │   ├── layout/         # Header, Footer, AmbientBackground
│   │   └── ui/             # CustomCursor, ChapterRail, ReadingProgress, Counter
│   ├── features/blog/      # Post index + long-form article system
│   └── constants/
├── backend/
│   └── app/
│       ├── api/routers/    # contact, portfolio
│       ├── core/           # Settings
│       ├── db/             # Async engine, init
│       ├── models/         # SQLAlchemy models
│       ├── schemas/        # Pydantic contracts
│       └── services/       # Email, portfolio data, rate limiter
├── vite.config.js          # Chunking, image optimization, CSS preload plugin
└── vercel.json             # SPA rewrites + cache headers
```

---

## Stack

**Frontend** — React 19 · Vite 8 · Tailwind CSS 4 · GSAP · Lenis · Three.js · Lucide · react-helmet-async

**Backend** — FastAPI · SQLAlchemy 2.0 (async) · asyncpg · PostgreSQL · Pydantic v2 · pydantic-settings · httpx

**Deployment** — Vercel (static build with SPA rewrites and long-lived asset caching)
