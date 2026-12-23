# Cothéra Studio

**Every digital project finds its harbour.**

Web design and digital development studio based in Tunisia (`ko · té · ra`), named after the **Cothon** — the circular artificial harbour of ancient Carthage with its central admiralty island. Built for local businesses, startups, and agencies across Tunisia and beyond.

---

## Key Features

- **Full-Service Digital Studio Positioning**
  - **Need Selector**: Interactive routing chips (*Website*, *Application*, *SEO*, *Logo & Identity*, *Online Booking*, *Other Idea*) that adapt a tailored pitch and prefill a localized WhatsApp message.
  - **Five Harbour Crates**: Expandable service modules detailing honest deliverables with direct WhatsApp routing (*Websites & Online Stores*, *Web & Mobile Apps*, *Booking Systems & Dashboards*, *SEO & Google Visibility*, *Logo & Visual Identity*).
  - **Demos & Concepts**: Interactive live mini-demo workbench demonstrating real-time price and availability editing on mobile, with extensible slots for future industry concepts.
  - **Studio Method, Quote Flow & FAQ**: Direct 3-step delivery workflow, tailored quote CTA, and 6-item general FAQ covering timelines, quotes, applications, maintenance, milestone payment, and revisions.
- **Instant Trilingual Support (`FR` | `EN` | `AR` + RTL)**
  - Single-file translation dictionary in `src/lib/i18n/cothera.ts` translating metadata, navigation, forms, WhatsApp prefills, FAQ, and legal pages without page reload.
  - Automatic `?lang=` -> `localStorage` -> browser language detection, with full CSS logical properties and mirrored RTL geometry for Arabic.
- **Carthage Obsidian Design System & Motion**
  - Dark obsidian architectural surfaces (`#090D12`, `#0F161F`) paired with warm limestone ink (`#EDE6D8`), antique bronze accents (`#C8985E`), `Fraunces` / `Manrope` (Latin) and `Reem Kufi` / `Cairo` (Arabic) typography.
  - Silky **Lenis** smooth wheel scrolling paired with **GSAP + ScrollTrigger** unpinned architectural archway zoom, hover-zoom service plates, pointer parallax, and a clean flat fallback under `prefers-reduced-motion`.
- **Contact Intake & Legal Surface**
  - WhatsApp-first conversion architecture backed by an accessible secondary inquiry form (`POST /api/contact`) with Zod validation, same-origin CSRF protection, Prisma persistence, and studio email notification.
  - Multilingual static pages for `/privacy`, `/terms`, `/legal-notice`, and `/faq`, plus Schema.org `ProfessionalService` JSON-LD, `sitemap.xml`, `robots.txt`, `/opengraph-image`, and `/llms.txt`.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Styling & UI | Tailwind CSS 4, custom CSS design tokens, shadcn/ui + Radix primitives |
| Animation | GSAP 3 (`ScrollTrigger`), Lenis smooth scroll |
| Database & Validation | Prisma 6 (PostgreSQL), Zod, React Hook Form |
| Tooling & Tests | Biome (lint/format), Vitest, Playwright (visual & E2E verification) |

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server (env validation can be bypassed locally if no DB is attached)
SKIP_ENV_VALIDATION=1 npm run dev
```

Open `http://localhost:3000`.

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js local dev server |
| `npm run build` | Build production bundle (validates env vars via `src/lib/env.ts`) |
| `npm run start` | Serve production build locally |
| `npm run typecheck` | Run TypeScript type check (`tsc --noEmit`) |
| `npx biome check src` | Lint and format check across `src/` |
| `npx vitest run` | Run unit test suites |

---

## Environment Variables

Configure these in your hosting environment (never commit `.env` files to Git):

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | Yes | PostgreSQL connection URL used by Prisma (`prisma/schema/`) |
| `GMAIL_SMTP_USER` | Optional (Vercel) | Gmail account used to send contact-form notifications; takes precedence when paired with `GMAIL_APP_PASSWORD` |
| `GMAIL_APP_PASSWORD` | Optional (Vercel) | Google App Password for `GMAIL_SMTP_USER`; store it only as a hosting secret |
| `RESEND_API_KEY` | Optional fallback | Resend API key (`re_...`) for direct studio email alerts from `/api/contact` |
| `RESEND_FROM_EMAIL` | Optional | Verified sender address for Resend (defaults to `onboarding@resend.dev`) |
| `POLSIA_EMAIL_PROXY_URL` | Polsia only | Email relay endpoint used when hosted on Polsia (not needed on Vercel with `RESEND_API_KEY`) |
| `POLSIA_API_KEY` | Polsia only | Server-side authentication for the Polsia email relay (injected by the platform) |
| `NEXT_PUBLIC_APP_URL` | Recommended | Public origin (`https://cothera-studio.vercel.app`) for canonical/CSRF alignment |
| `CONTACT_RECIPIENT_EMAIL` | Optional | Overrides studio notification recipient email |
| `SEO_INDEXABLE` | Optional | Set `true` in production to allow search indexing and enable `/llms.txt` |
| `SKIP_ENV_VALIDATION` | Build-only optional | Set `1` when deploying on Vercel without `POLSIA_EMAIL_PROXY_URL` |

For temporary Gmail delivery before a custom domain is available, enable 2-Step Verification on the studio Google account, create an App Password, then add `GMAIL_SMTP_USER=cotherastudio@gmail.com` and `GMAIL_APP_PASSWORD` to Vercel's Production environment. Redeploy after saving the variables. The form sends from that Gmail account and sets the visitor's address as `Reply-To`. Never share or commit the App Password. If either Gmail variable is present, both must be configured; Gmail is preferred over Resend and delivery failures are reported rather than silently falling back.

---

## Project Structure

```text
src/
├── app/
│   ├── (setup)/page.tsx             # Home entry with ProfessionalService JSON-LD
│   ├── (custom)/                    # /privacy, /terms, /legal-notice, /faq
│   ├── api/contact/route.ts         # POST inquiry handler (CSRF + Zod + Prisma + Email)
│   ├── brand-theme.css              # Palette & typography CSS variables
│   └── custom-style.css             # Studio layout, RTL rules & motion styles
├── components/custom/
│   ├── cothera-home.tsx             # Main studio landing & scroll choreography
│   ├── need-selector.tsx            # "What do you need?" interactive router
│   ├── harbour-crates.tsx           # 5 expandable studio service crates
│   ├── demo-mini-app.tsx            # Interactive mobile/QR live editor demo
│   ├── contact-form.tsx             # Validated secondary inquiry form
│   ├── lang-switcher.tsx            # FR | EN | AR dropdown switcher
│   └── cothon-art.tsx               # Raster-first Cothon artwork with SVG fallbacks
└── lib/
    ├── cothera-config.ts            # Central studio URLs, contact info, prices & feature flags
    ├── i18n/cothera.ts              # Unified FR / EN / AR dictionary
    ├── seo.ts                       # Canonical, Open Graph, hreflang & JSON-LD helpers
    └── brand.ts                     # Brand identity & Open Graph theme defaults
```

---

## Deployment Checklist

1. Push the branch (`phase-2-cinematic` or `main`) to GitHub.
2. Import the repository into Vercel as `cothera-studio`.
3. Provision PostgreSQL (e.g., Neon via Vercel Marketplace) and configure environment variables (`DATABASE_URL`, `POLSIA_EMAIL_PROXY_URL`, `NEXT_PUBLIC_APP_URL`).
4. Update `domain` in `src/lib/cothera-config.ts` once your final URL or custom domain is active.
5. Review legal pages (`/privacy`, `/terms`, `/legal-notice`) marked `DRAFT` and fill remaining `cotheraConfig.legal.*` fields before public launch.
