# Apex Landscaping LLC — Website

Premium redesign of [apexlandscapingnv.com](https://www.apexlandscapingnv.com) for Apex Landscaping LLC (Reno, NV).
Designed & built by [Nexora Digital LLC](https://www.nexoradigital.live).

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide icons · Zod. Ready for Vercel.

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values when available
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

## Deploying to Vercel

1. Import this GitHub repo in Vercel (framework preset: Next.js — no extra settings).
2. Add the environment variables below under **Project → Settings → Environment Variables**.
3. Point the domain `apexlandscapingnv.com` at Vercel when ready. Existing service URLs (`/services/...`, `/finance/finance`) are preserved, so search rankings carry over.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical URL, sitemap, Open Graph (default `https://www.apexlandscapingnv.com`) |
| `RESEND_API_KEY` | for form | Sends estimate requests + customer confirmations via [Resend](https://resend.com). **Until set, the form clearly says submissions are being set up and routes customers to the Jobber request form — it never fakes a success.** |
| `ESTIMATE_FROM_EMAIL` | for form | Verified sender, e.g. `Apex Landscaping <estimates@apexlandscapingnv.com>` (domain must be verified in Resend) |
| `ESTIMATE_TO_EMAIL` | optional | Where requests go (default `roy@apexscapes.com`) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY` | recommended | Cloudflare Turnstile spam protection. Honeypot, minimum fill time, rate limiting and duplicate-submission guards are always on. |
| `NEXT_PUBLIC_GA_ID` | optional | Google Analytics 4. Loads only after the visitor accepts the cookie banner. |

No secrets are used in frontend code; email and verification keys are only read in `app/api/estimate/route.ts`.

## Project structure

```
app/                     routes (one folder per page)
  api/estimate/route.ts  secure server-side form processing (validation, uploads, email)
  services/[slug]        14 service pages (same URLs as the old site)
  service-areas/[slug]   8 location pages
  projects/[slug]        project detail template
  finance/finance        financing page (legacy URL preserved)
components/              UI: Header (mega menu, mobile bar), Estimator, Visualizer, EstimateForm, ProjectGallery, ...
data/services.ts         all service content
data/content.ts          projects, reviews, service areas, FAQs, seasonal promotions
lib/site.ts              business info, links, Jobber URLs, pending items
public/images, /videos   optimized WebP photos and H.264 web videos
```

Edit content in `data/` and `lib/site.ts` — pages update automatically.

## Integrations

- **Jobber Client Hub** — "Client Login" buttons link to the existing hub. The existing Jobber request form is offered as a fallback everywhere. No Jobber API sync is claimed; if the owner authorizes it, connect the custom form to Jobber via its API or an automation (Zapier/Make) in `app/api/estimate/route.ts`.
- **Photo uploads** — up to 10 JPG/PNG/HEIC/WebP images. JPG/PNG/WebP are resized in the browser to stay under Vercel's 4.5 MB request limit, then attached to the owner email (not stored publicly).
- **Careers** — "Apply" buttons go to the existing employment application (`https://tr.ee/QglWSz47M0`).

## Content notes (pending owner confirmation)

Items labeled on the site as pending, or kept out until verified:

- [ ] Google rating (5.0 / 7 reviews) and the exact Google review & "write a review" URLs (`site.google` in `lib/site.ts`)
- [ ] Full text for Janet Longueira and Scott Thrower reviews (currently shown as clearly-labeled summaries)
- [ ] Business hours (Mon–Sat 7–5 from Google) and whether the address accepts visits
- [ ] Financing lender application link (`site.financing.applicationUrl`) — no rates or terms are published
- [ ] Water feature types, outdoor kitchen options, warranty terms, project timelines
- [ ] Nevada contractor license number (self-reported NV20243000512 on Nextdoor — verify before display)
- [ ] Pricing ranges for the estimator (currently shows the customer's budget + consultation only)
- [ ] Owner/crew portraits for the About page
- [ ] Legal page review (Privacy, Terms, SMS Terms, Accessibility are templates)
- [ ] Permission to use all project photography; project locations (currently "Northern Nevada")

**Imagery policy:** All projects in the portfolio use authentic Apex photos and videos. The homepage hero film and a few service images (pergola, outdoor kitchen, fire and water features, financing) are AI promotional concepts and are labeled "Concept rendering" — they are never presented as completed Apex projects.

## Accessibility & performance

WCAG 2.2 AA targets: skip link, keyboard-operable menus, accordions, galleries (arrow keys/Esc), sliders and forms; visible focus; `prefers-reduced-motion` support and a pause control on the hero video; labeled form errors. Images are served as AVIF/WebP via `next/image` and lazy-loaded; videos are compressed H.264 with posters.

## SEO

Unique titles/descriptions per page, canonical URLs, `sitemap.xml`, `robots.txt`, LocalBusiness (LandscapingBusiness), Service, FAQPage and Breadcrumb structured data, Open Graph tags, and 301/308 redirects for changed paths (see `next.config.ts`).
