# Expo Packaging Industries - Website

A product catalog and lead-generation website for **Expo Packaging Industries**, a plastic and flexible packaging manufacturer in Delhi.

Built with **Next.js 16 (App Router) - React 19 - TypeScript - Tailwind CSS v4 - Motion - React Three Fiber - Payload CMS 3 - PostgreSQL**.

> **Status:** All features in the requirements document are implemented. Verified so far inside a Linux Node 24 container: `npm install` succeeds, **TypeScript check passes with 0 errors**, and **all 26 unit tests pass**. The production build, end-to-end, accessibility and Lighthouse tests run automatically in GitHub Actions on every push (see [Testing](#8-testing)) - check that the CI run is green before going live.

---

## Table of contents
1. [Features](#1-features)
2. [Tech stack](#2-tech-stack)
3. [Project structure](#3-project-structure)
4. [Run locally](#4-run-locally)
5. [Hosting / deployment](#5-hosting--deployment)
6. [Where to change what](#6-where-to-change-what)
7. [Integrations setup](#7-integrations-setup)
8. [Testing](#8-testing)
9. [Admin panel guide](#9-admin-panel-guide)
10. [Security](#10-security)
11. [Launch checklist](#11-launch-checklist)
12. [Known limitations](#12-known-limitations)
13. [Troubleshooting](#13-troubleshooting)

---

## 1. Features

### Pages
| URL | Page |
|---|---|
| `/` | Home: 3D hero, animated counters, category bento, bestsellers, USPs, scroll-driven manufacturing story, industries, before/after custom-print slider, eco band, testimonials, FAQ, quick enquiry |
| `/products` | Catalog with search, filters (category, colour, thickness, material, closure, application, printed, eco), sort, grid/list, infinite "load more", mobile filter sheet |
| `/products/[slug]` | Product page: photo/illustration gallery, zoom lightbox, 3D view, video, colour/size/qty selectors, price (on request / range / slabs), add to enquiry, WhatsApp, call, request sample, spec sheet, compare, tabs (description, specs, applications, customisation, FAQs, reviews), related & recently viewed |
| `/products/[slug]/spec` | Printable spec sheet (Save as PDF) |
| `/compare` | Side-by-side comparison of up to 3 products |
| `/custom-printing` | Live bag designer (2D + 3D, logo preview) and artwork upload with virus scan |
| `/industries`, `/industries/[slug]` | 8 industry solution pages with recommended products and case study |
| `/packaging-in/[city]` | Local SEO pages: Delhi, Noida, Gurugram, Faridabad, Ghaziabad |
| `/about` | Story, stats, vision/mission, timeline, founder message, team |
| `/infrastructure` | Machinery, capacity, virtual factory tour (YouTube) |
| `/quality` | QC tests and certifications |
| `/sustainability` | Eco initiatives and eco range |
| `/gallery` | Filterable gallery with lightbox, CMS photos, Instagram feed |
| `/clients` | Client logos, moderated reviews, Google reviews, review submission |
| `/blog`, `/blog/[slug]` | Knowledge hub with category filter, search, auto table of contents, share buttons |
| `/faq` | Searchable FAQ grouped by topic |
| `/size-guide` | "Which bag do I need?" 3-step wizard, size chart, micron guide |
| `/catalog` | Gated download of the auto-generated PDF catalog (with QR codes) |
| `/contact` | Quote form (includes enquiry basket), map, contact cards |
| `/privacy`, `/terms`, `/cookies` | Legal pages (DPDP Act 2023 oriented templates) |
| `/offline` | Offline fallback (PWA) |
| `/admin` | Payload CMS admin panel |

### Site-wide
- Sticky glass header with mega-menu, top utility bar (phone, email, language, dark mode)
- **Enquiry basket**: multi-product RFQ, saved in the browser, one quote request / one WhatsApp message
- **Smart WhatsApp** links pre-filled with product, size and quantity
- **Ctrl/Cmd + K** instant search (in-memory, or Meilisearch when configured)
- **AI assistant** (catalog/FAQ retrieval; uses OpenAI when a key is set; never quotes prices)
- English / Hindi switch (UI dictionary + CMS-localized content), hreflang via `?lang=hi`
- Dark mode, cookie consent, exit-intent/timed catalog popup, mobile bottom action bar
- Analytics after consent: GA4, Google Ads conversions, Microsoft Clarity, Meta Pixel; WhatsApp/call/email clicks tracked
- PWA: manifest, service worker, offline page
- Structured data: Organization/LocalBusiness, WebSite search, Product (+offers), BreadcrumbList, FAQPage, Article, Service, AggregateRating
- Dynamic Open Graph images, sitemap, robots

### Admin panel (Payload CMS)
- Products, categories, industries, blog posts, FAQs, testimonials (approve before publish), media, site settings (announcement bar, popup)
- **Leads dashboard**: status pipeline (New, Contacted, Quoted, Won, Lost), assignment, internal notes, artwork attachments, UTM source
- Roles: **Super Admin**, **Content Editor**, **Sales** (leads only); login lockout after 5 failed attempts
- Drafts, version history, scheduled publishing, **live preview** (mobile/tablet/desktop)
- **SEO plugin** with Google snippet preview, **Redirects** manager (301), **CSV/JSON import & export**
- **Audit log** of every create/update/delete; automatic alt-text suggestion for images
- English + Hindi content per field

---

## 2. Tech stack

| Layer | Choice |
|---|---|
| Framework | Next.js 16.5 (App Router, React Server Components) |
| UI | React 19.3, TypeScript, Tailwind CSS 4.3, lucide-react icons |
| Animation / 3D | Motion 15, React Three Fiber 9 + Drei 10 + three.js |
| CMS | Payload 3.94 (embedded in the same Next.js app) + PostgreSQL |
| PDF | @react-pdf/renderer + qrcode |
| Validation | Zod 4 |
| Email | Resend (REST) |
| Monitoring | Sentry |
| Tests | Vitest 5, Playwright 1.65, axe-core, Lighthouse CI |
| Runtime | Node.js 24.22.3 or newer |

---

## 3. Project structure

```
expo-packaging/
├─ src/
│  ├─ app/
│  │  ├─ (frontend)/            # public website (layout, pages, globals.css)
│  │  ├─ (payload)/             # admin panel + Payload REST API (/admin, /api/<collection>)
│  │  ├─ api/                   # enquiry, artwork, review, subscribe, assistant, catalog (PDF), search, preview
│  │  ├─ sitemap.ts  robots.ts  manifest.ts  icon.svg
│  ├─ cms/                      # Payload collections, access control, audit log
│  ├─ components/               # UI components (catalog, home, enquiry, global, three, ...)
│  ├─ lib/
│  │  ├─ site.ts                # business details (env-overridable)
│  │  ├─ products.ts            # built-in catalog (used when no database is configured)
│  │  ├─ content.ts             # industries, blog posts, FAQs, team, machines, cities, certifications
│  │  ├─ i18n.ts                # English/Hindi UI dictionary
│  │  ├─ data.ts                # data layer: Payload CMS when configured, else built-in data
│  │  ├─ leads.ts               # lead delivery: CMS + email + webhook + WhatsApp API
│  │  └─ ...                    # security, files (upload checks), sizing, assistant, social, seo
│  ├─ payload.config.ts         # CMS configuration and plugins
│  └─ seed.ts                   # imports the built-in catalog into the CMS
├─ tests/unit/                  # Vitest
├─ tests/e2e/                   # Playwright (pages, accessibility, CMS)
├─ public/sw.js                 # service worker
├─ Dockerfile  docker-compose.yml
├─ .github/workflows/           # CI, CodeQL; dependabot.yml
└─ .env.example                 # every configurable variable
```

---

## 4. Run locally

Requirements: **Node.js 24.22.3+** (and Docker only if you want the local database).

```bash
npm install
cp .env.example .env        # then edit values (all optional except NEXT_PUBLIC_SITE_URL)
npm run dev                 # http://localhost:3000
```

Without `DATABASE_URI` the website runs fully on the built-in catalog (`src/lib/products.ts`, `src/lib/content.ts`). The admin panel needs a database.

### With the admin panel (CMS)
```bash
docker compose up -d db                        # PostgreSQL on localhost:5432
# .env -> DATABASE_URI=postgres://expo:expo-change-me@localhost:5432/expo
#         PAYLOAD_SECRET=<32+ random chars>   PREVIEW_SECRET=<random>
npm run generate:importmap
SEED_ADMIN_EMAIL=you@company.com SEED_ADMIN_PASSWORD='Strong-Pass-123' npm run seed
npm run dev                                    # admin: http://localhost:3000/admin
```
(Windows PowerShell: set variables with `$env:SEED_ADMIN_EMAIL="..."` before `npm run seed`.)

### No tools installed? Use GitHub Codespaces
Push the code to GitHub, then **Code -> Codespaces -> Create codespace**. Everything (Node, npm, Docker) runs in the browser:
```bash
npm install && npm run build && npm run dev
```

---

## 5. Hosting / deployment

### Option A - Vercel + Neon (recommended, free tiers available)
1. Push the repository to GitHub.
2. **neon.tech** -> create a PostgreSQL database -> copy the connection string.
3. **vercel.com** -> *Add New -> Project* -> import the repo.
4. Environment variables (Settings -> Environment Variables):
   - `NEXT_PUBLIC_SITE_URL=https://<your-domain>`
   - `DATABASE_URI=<neon connection string>`, `PAYLOAD_SECRET`, `PREVIEW_SECRET`
   - **Storage -> Blob** -> create a store -> `BLOB_READ_WRITE_TOKEN` is added automatically (required for image/artwork uploads on Vercel)
   - business details and any integrations from `.env.example`
5. Deploy. Then seed once from your computer or a Codespace:
   `DATABASE_URI=<neon> PAYLOAD_SECRET=<same> SEED_ADMIN_EMAIL=... SEED_ADMIN_PASSWORD=... npm run seed`
6. **Settings -> Domains** -> add `expopackaging.in` and follow the DNS instructions.

### Option B - Railway / Render (Docker)
Create a project from the GitHub repo (it detects the `Dockerfile`), add a PostgreSQL service, set the same environment variables (`DATABASE_URI` from the database service), deploy. Uploaded media is stored on disk - attach a persistent volume to `/app/media` or use S3-compatible storage.

### Option C - Own VPS (Ubuntu + Docker)
```bash
git clone <repo> && cd expo-packaging
cp .env.example .env   # edit; set POSTGRES_PASSWORD and PAYLOAD_SECRET too
docker compose up -d --build
```
Put **Caddy** or **Nginx** in front for HTTPS (e.g. `caddy reverse-proxy --from expopackaging.in --to localhost:3000`). Back up the `pgdata` volume daily (`pg_dump`).

### Optional: virus scanning for artwork uploads
Run ClamAV next to the app (`docker run -d -p 3310:3310 clamav/clamav`) and set `CLAMAV_HOST` / `CLAMAV_PORT`.

---

## 6. Where to change what

| I want to change... | Where |
|---|---|
| Phone, WhatsApp, email, address, GSTIN, hours, social links, factory tour video | Environment variables `NEXT_PUBLIC_COMPANY_*`, `NEXT_PUBLIC_SOCIAL_*`, `NEXT_PUBLIC_FACTORY_TOUR_YOUTUBE_ID` (defaults in `src/lib/site.ts`) |
| Headline stats (years, clients, capacity) | `src/lib/site.ts` -> `stats` |
| Products, categories, prices, photos, FAQs per product | **Admin -> Catalog** (or `src/lib/products.ts` when running without CMS) |
| Industries, blog, FAQs, testimonials | **Admin -> Content** (or `src/lib/content.ts`) |
| Founder message, team, machinery, cities, certifications, QC tests | `src/lib/content.ts` |
| Announcement bar / catalog popup | **Admin -> Site Settings** |
| SEO title/description/image per page | **Admin -> each document -> SEO tab** |
| Redirect an old URL | **Admin -> Redirects** |
| Menu & button text (English/Hindi) | `src/lib/i18n.ts` |
| Colours, fonts, spacing, dark mode | `src/app/(frontend)/globals.css` (`@theme` tokens), fonts in `src/app/(frontend)/layout.tsx` |
| Logo | `src/app/icon.svg` and the "E" badge in `src/components/layout/SiteHeader.tsx` / `SiteFooter.tsx` |
| Home page sections | `src/app/(frontend)/page.tsx`, `src/components/home/*` |
| Size guide logic | `src/lib/sizing.ts` |
| Legal text | `src/app/(frontend)/privacy|terms|cookies/page.tsx` |
| Security headers / CSP | `next.config.ts` |
| Lead email template, webhook, WhatsApp ack | `src/lib/leads.ts` |
| Product illustrations | `src/components/BagArt.tsx` (shown when a product has no photos) |

---

## 7. Integrations setup

All integrations are **optional** and switch on when their variables are set.

| Feature | Variables | How to get them |
|---|---|---|
| Lead emails | `RESEND_API_KEY`, `ENQUIRY_TO`, `ENQUIRY_FROM` | resend.com -> verify your domain -> API key |
| CRM / Google Sheets | `LEADS_WEBHOOK_URL` | Google Apps Script web-app, Zapier, Make, Zoho/HubSpot webhook (receives JSON) |
| WhatsApp auto-reply | `WHATSAPP_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_TEMPLATE`, `WHATSAPP_TEMPLATE_LANG` | Meta Business -> WhatsApp Cloud API; create an approved template with one body variable (customer name) |
| Google Analytics 4 | `NEXT_PUBLIC_GA_ID` (G-XXXX) | analytics.google.com |
| Google Ads conversions | `NEXT_PUBLIC_GADS_ID` (AW-XXXX), `NEXT_PUBLIC_GADS_LEAD_SEND_TO` (AW-XXXX/label) | Google Ads -> Goals -> Conversions |
| Microsoft Clarity | `NEXT_PUBLIC_CLARITY_ID` | clarity.microsoft.com |
| Meta Pixel | `NEXT_PUBLIC_META_PIXEL_ID` | Meta Events Manager |
| Bot protection | `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Cloudflare -> Turnstile |
| Error monitoring | `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_DSN`, `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN` | sentry.io -> Next.js project |
| Typo-tolerant search | `MEILI_HOST`, `MEILI_API_KEY`, `NEXT_PUBLIC_SEARCH_PROVIDER=meili` | Meilisearch Cloud or self-hosted; products sync automatically on save |
| Google reviews | `GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID` | Google Cloud -> Places API (New); Place ID finder |
| Instagram feed | `INSTAGRAM_ACCESS_TOKEN` | Meta developers -> Instagram Graph API long-lived token (refresh every 60 days) |
| AI assistant | `OPENAI_API_KEY`, `OPENAI_MODEL` | platform.openai.com (without a key the assistant answers from catalog/FAQs) |
| Artwork virus scan | `CLAMAV_HOST`, `CLAMAV_PORT` | ClamAV daemon (see hosting section) |
| Media on Vercel | `BLOB_READ_WRITE_TOKEN` | Vercel -> Storage -> Blob |

Analytics scripts load **only after the visitor accepts cookies**.

---

## 8. Testing

```bash
npm run typecheck          # TypeScript
npm test                   # unit tests (Vitest): validation, sizing, search, facets, upload safety, helpers, content integrity
npm run build
npx playwright install chromium
npm run test:e2e           # end-to-end on desktop + mobile: every page renders, filters, basket, compare,
                           # search, PDF catalog, assistant, upload rejection, SEO files, security headers,
                           # and axe-core accessibility (WCAG 2.2 AA, no serious/critical issues)
npm run lhci               # Lighthouse CI: accessibility/SEO/best-practices >= 95, performance warn < 90
```

CMS end-to-end tests (`tests/e2e/cms.spec.ts`) run when `CMS_E2E=1` with a seeded database: admin login page, public product API, leads not publicly readable, lead stored, admin can read leads.

**GitHub Actions** (`.github/workflows/ci.yml`) runs everything automatically on each push: a static-site job, a CMS job with a PostgreSQL service, and `npm audit`. **CodeQL** scans the code weekly and on every push. **Dependabot** opens dependency update PRs.

Manual checks before launch: real devices (Android low/mid, iPhone, iPad), Chrome / Safari / Edge / Firefox / Samsung Internet, form deliveries (email, webhook, WhatsApp), Google Rich Results Test, PageSpeed Insights.

---

## 9. Admin panel guide

- **Login**: `/admin`. Create additional users in *Admin -> Users* and pick a role:
  - *Super Admin*: everything, including users, settings, audit log
  - *Content Editor*: catalog, content, media
  - *Sales*: leads and subscribers only
- **Add a product**: *Catalog -> Products -> Create*. Fill the tabs (Content, Illustration, Specifications, Pricing, FAQs, SEO). Upload photos (the first one is the main image; the second appears on hover). *Save draft* -> *Preview* -> *Publish* (or schedule).
- **Bulk import/export**: list view -> *Import* / *Export* (CSV or JSON).
- **Leads**: *Sales -> Leads*. Change status, assign to a salesperson, add notes, open artwork.
- **Reviews**: website submissions arrive unapproved in *Content -> Testimonials*; tick *Approved* to publish.
- **Redirects**: *Admin -> Redirects* when you rename or delete a page.
- **Hindi content**: switch locale at the top of any document and enter Hindi text.
- **Audit log**: *Admin -> Audit Logs* shows who changed what and when.

---

## 10. Security

- Strict security headers and a Content Security Policy on the public site (`next.config.ts`), HSTS, no `X-Powered-By`.
- Every form is validated server-side with Zod, rate-limited per IP, protected by a honeypot and (optionally) Cloudflare Turnstile.
- Uploads: 10 MB limit, file type detected from magic bytes (not the extension), names sanitised, optional ClamAV scan; SVG is not accepted server-side.
- HTML in lead emails is escaped; JSON-LD is escaped; preview redirects only accept same-site paths.
- Admin: role-based access control, login lockout, audit log; leads are not readable without a Sales/Admin login.
- Secrets live only in environment variables. Never commit `.env`.
- Rate limiting is in-memory per server instance. For multi-instance hosting, put the site behind Cloudflare (WAF + rate limiting rules).
- For extra admin protection (2FA/SSO), put `/admin` behind **Cloudflare Access** or your identity provider.

---

## 11. Launch checklist

- [ ] Real business details set in environment variables (phone, WhatsApp, email, address, GSTIN)
- [ ] Replace sample content: stats, testimonials, client names, founder/team, machinery, certifications
- [ ] Upload real product photos and logo
- [ ] `NEXT_PUBLIC_SITE_URL` set to the final domain; domain + HTTPS working
- [ ] `PAYLOAD_SECRET` / `PREVIEW_SECRET` are long random values; admin password is strong
- [ ] Email (Resend) domain verified; test lead received
- [ ] Analytics and Search Console set up; sitemap submitted (`/sitemap.xml`)
- [ ] Google Business Profile linked to the website
- [ ] Legal pages reviewed by a lawyer
- [ ] CI green (typecheck, unit, e2e, accessibility, Lighthouse)
- [ ] Database backups scheduled; uptime monitor (UptimeRobot / Better Stack) on `/` and `/api/search?q=bag`

---

## 12. Known limitations

- **Production build not yet verified locally**: the authoring machine's Docker VM (2 GB RAM) crashed during `next build`; the CI pipeline performs the full build and tests.
- **Two-factor login** is not built into Payload; use Cloudflare Access / SSO in front of `/admin` (see Security).
- **3D view** uses one parametric pouch model (coloured and branded per product), not a separate scanned model per product.
- **Hindi** UI is cookie-based on the same URLs (`?lang=hi` sets it, hreflang points there); product/page Hindi text must be entered in the CMS.
- **Product star ratings** in search results are not emitted per product (Google discourages self-collected reviews in product markup); company rating is published on `/clients`.
- Instagram tokens expire every 60 days and must be refreshed.

---

## 13. Troubleshooting

| Problem | Fix |
|---|---|
| Admin shows a blank page / missing components | `npm run generate:importmap`, then restart |
| `PAYLOAD_SECRET` / database errors at startup | Check `DATABASE_URI` and that PostgreSQL is reachable; the public site falls back to the built-in catalog if the CMS fails |
| Uploaded images disappear on Vercel | Set `BLOB_READ_WRITE_TOKEN` (Vercel Blob) |
| Analytics not recording | Accept cookies in the banner; check the IDs; ad blockers block trackers |
| WhatsApp auto-reply not sent | The template must be approved and contain exactly one body variable |
| Fonts fail to download during build | The build needs internet access to Google Fonts (next/font downloads them at build time) |
| Styles look unstyled | Ensure `postcss.config.mjs` and `@tailwindcss/postcss` are installed (`npm install`) |
