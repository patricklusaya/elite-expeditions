# Elite Kilimanjaro Expedition website

A fast, static marketing site for Elite Kilimanjaro Expedition, built with
[Astro](https://astro.build) and Tailwind CSS. Pages ship as plain HTML with
about 5 KB of JavaScript; photos are served as responsive AVIF/WebP.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
```

Production build and preview:

```bash
npm run build      # type-check + build to dist/
npm run preview
```

Requires Node.js 22.12 or newer.

## Where to edit content

| What | File |
| --- | --- |
| Company name, email, phone, WhatsApp number, address, social links | `src/config/site.ts` |
| Route prices, cover photos, galleries, inclusions / exclusions | `src/data/tours.ts` |
| Route descriptions and day-by-day itineraries | `src/data/routes.ts` |
| Camp names and altitudes (used by the elevation profiles) | `src/data/places.ts` |
| Safaris, day trips, "How it works", "Why us" | `src/data/experiences.ts` |
| Month-by-month climbing conditions | `src/data/months.ts` |
| FAQ | `src/data/faq.ts` (plus extra questions in `src/pages/faq.astro`) |
| Photos | `src/assets/photos/` (registered in `src/data/photos.ts`) |
| Logo | `src/assets/brand/` and `public/logo-*.png` |

### ⚠️ Before launch

- Replace the **placeholder contact details** in `src/config/site.ts`
  (email, phone, WhatsApp number, social links).
- Confirm the **indicative prices** in `src/data/tours.ts` and the
  inclusions, which describe services the client should confirm (hotel nights,
  oximeter checks, emergency oxygen, etc.).
- Confirm the company story on the home and about pages.

## Enquiry forms

With no configuration, the planner and enquiry forms open **WhatsApp** (or
the visitor's email app) with the message already written, so no backend is needed.

To receive enquiries by email instead, create a free form at a service that
accepts JSON posts (Formspree, Web3Forms, Getform…) and set:

```
PUBLIC_FORM_ENDPOINT=https://formspree.io/f/xxxxxxx
```

## Deploy

**Vercel:** import the repository, keep the detected Astro settings, and add
the environment variables `SITE_URL` (the real domain) and, optionally,
`PUBLIC_FORM_ENDPOINT`.

**Cloudflare Pages:** build command `npm run build:fast`, output directory `dist`.

## Tech notes

- Astro 6 static output, `build.format: 'file'` for clean URLs.
- Tailwind CSS v4. Design tokens are in `src/styles/global.css`.
- Self-hosted fonts: Instrument Serif (display) and Inter Tight (text), with preloading.
- Animations are CSS transitions triggered by one small IntersectionObserver
  script (`src/scripts/main.ts`). They respect `prefers-reduced-motion`.
- Cross-page transitions use native CSS view transitions, with no JavaScript.
- SEO: canonical URLs, Open Graph, sitemap, robots.txt, and JSON-LD for
  TravelAgency, TouristTrip, FAQPage and BreadcrumbList.
