# Yagel Mishalov — Engineering Portfolio

[![Live Portfolio](https://img.shields.io/badge/Live_Site-yagelmish.vercel.app-00f0ff?style=flat-square&logo=vercel&logoColor=black)](https://yagelmish.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

Source code for **[yagelmish.vercel.app](https://yagelmish.vercel.app)** — my bilingual (English / Hebrew) engineering portfolio showcasing hands-on hardware prototypes, custom PCB designs, ultra-low-power embedded firmware, IoT systems, and software automations.

---

## Featured Engineering Projects

| Project | Domain & Stack | Links |
| :--- | :--- | :--- |
| **SmartEC: Automated Meter Reader for Landlords** | `ESP32-C3` · `BQ25570` · `SCT-013-000` · `EasyEDA 2-Layer PCB` · `MQTTS / ThingsBoard` | [Case Study](https://yagelmish.vercel.app/projects/smartec) · [Firmware Repo](https://github.com/yagelmish/smartEC) · [Hardware & PCB v1.0](https://github.com/yagelmish/smartEC/tree/main/hardware/v1.0) |
| **Custom Smart Home Ecosystem** | `Raspberry Pi (HAOS)` · `ESP32-C3` · `PlatformIO` · `MQTT Auto-Discovery` · `IR / ArduinoOTA` | [Case Study](https://yagelmish.vercel.app/projects/smart-home) · [GitHub Repo](https://github.com/yagelmish/smartHome) |
| **Automated Apple Pay Expense Tracker** | `iOS Shortcuts` · `Webhooks` · `Make` · `Google Sheets API` | [Case Study](https://yagelmish.vercel.app/projects/apple-pay-tracker) |
| **Digital Code Lock (FSM Lab)** | `Discrete Logic Gates` · `D Flip-Flops` · `Synchronous FSM` · `Breadboard` | [Case Study](https://yagelmish.vercel.app/projects/fsm) |

---

## Portfolio Architecture & Technical Highlights

- **Single-Source-of-Truth Block Engine** — Every project is defined once in [`lib/portfolio-data.ts`](./lib/portfolio-data.ts) using strictly typed composable content blocks (`text`, `video`, `image`, `steps`, `specs`, `code`, `features`) and rendered generically by [`components/project-detail.tsx`](./components/project-detail.tsx) without per-project components.
- **Type-Safe Bilingual & RTL/LTR Support (`en` / `he`)** — All UI copy in [`lib/site-content.ts`](./lib/site-content.ts) and project fields enforce compile-time parity via `LocalizedString` (`Record<'en' | 'he', string>`), paired with logical CSS properties (`start`/`end`, `ps`/`pe`) for seamless LTR ↔ RTL mirroring.
- **LLM & Agent Native (`llms.txt` + Markdown Content Negotiation)** — Built-in machine-readable endpoints generated dynamically from the same project data:
  - [`/llms.txt`](https://yagelmish.vercel.app/llms.txt) & [`/llms-full.txt`](https://yagelmish.vercel.app/llms-full.txt) (supports `?lang=he` and `/.well-known/` rewrites).
  - Appending `.md` to any route (e.g., `/projects/smartec.md`, `/overview.md`, `/resume.md`) or requesting `Accept: text/markdown` via [`proxy.ts`](./proxy.ts) serves clean Markdown directly.
  - Structured Schema.org JSON-LD (`Person`, `ProfilePage`, `CreativeWork`) and dynamic `sitemap.xml` / `robots.txt`.
- **Edge Media Delivery** — High-resolution PCB layouts, breadboard photos, and hardware demo clips are served from Cloudflare R2 via [`lib/media.ts`](./lib/media.ts) with Next.js AVIF/WebP optimization.

---

## Project Structure

```text
├── app/
│   ├── (portfolio)/              # Main routes: /, /overview, /projects/[id], /resume
│   ├── api/markdown/             # Dynamic Markdown renderer for .md & Accept negotiation
│   ├── llms.txt/                 # Concise LLM index endpoint
│   ├── llms-full.txt/            # Complete single-file engineering dossier
│   ├── robots.ts                 # Crawler & AI search agent rules
│   └── sitemap.ts                # Dynamic XML sitemap
├── components/
│   ├── sections/                 # OverviewSection, ProjectsGrid, ResumeSection
│   ├── portfolio-shell.tsx       # Responsive sidebar + mobile navigation shell
│   ├── project-detail.tsx        # Generic ContentBlock renderer for project pages
│   └── language-provider.tsx     # Client locale & RTL/LTR state provider
├── lib/
│   ├── portfolio-data.ts         # Single source of truth for all projects
│   ├── site-content.ts           # Single source of truth for bilingual UI copy
│   ├── portfolio-markdown.ts     # HTML-to-Markdown dossier generators
│   ├── site-config.ts            # Canonical URLs, routing helpers & JSON-LD
│   ├── media.ts                  # Cloudflare R2 asset URL resolver
│   └── i18n.ts                   # Bilingual TypeScript primitives
├── public/
│   └── resume.pdf                # Downloadable CV & Academic Grade Sheet
├── proxy.ts                      # Request proxy for .md URLs & Accept: text/markdown
└── AI_INSTRUCTIONS.md            # Architectural & maintenance guidelines
```

---

## Local Development

**Prerequisites:** Node.js 20+ and `pnpm`.

```bash
# Install dependencies
pnpm install

# Start local development server (http://localhost:3000)
pnpm dev

# Run TypeScript type check
pnpm exec tsc --noEmit --incremental false
```

### Adding a New Project

Adding a project requires editing only [`lib/portfolio-data.ts`](./lib/portfolio-data.ts) (providing both `en` and `he` strings and any combination of `contentBlocks`) and uploading media assets to the Cloudflare R2 `media/` bucket. Cards, navigation categories, project routes, JSON-LD metadata, and `llms.txt` / `.md` endpoints update automatically.

---

## Contact

- **Portfolio:** [yagelmish.vercel.app](https://yagelmish.vercel.app)
- **LinkedIn:** [linkedin.com/in/yagelmish](https://www.linkedin.com/in/yagelmish)
- **GitHub:** [@yagelmish](https://github.com/yagelmish)
- **Email:** [yagelmish@gmail.com](mailto:yagelmish@gmail.com)
