# Emergency Aircon Newcastle

Production-ready marketing site for an **emergency air conditioning call-out
service** covering Newcastle upon Tyne and the wider North East. Built for one
job: turn visitors into phone calls (`0191 743 9144`) and form enquiries.

Emergency repairs only — this site does **not** cover new installations.

## Tech stack

- **Next.js** (App Router, TypeScript) — statically rendered (SSG)
- **Vanilla CSS** (CSS custom properties in `src/styles/`) — no Tailwind, no UI library
- **next/font** — self-hosted Inter variable font (no runtime font CDN)
- **Formspree** — form backend
- **npm** — package manager · **Node 20+**

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static export of all pages incl. 32 area pages)
npm run start    # serve the production build
npm run lint     # eslint
```

## Configuration

All site-wide constants live in **`src/lib/config.ts`**.

### 1. Set the Formspree endpoint

The form posts to a placeholder. Create a form at [formspree.io](https://formspree.io),
then replace the ID:

```ts
// src/lib/config.ts
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/your-real-id';
```

On success the form redirects to `/thank-you`; on failure it shows an inline
error with the phone number. The hidden `_subject` field is set per page (e.g.
"New emergency aircon enquiry — Gateshead area page"), and a `_gotcha` honeypot
field guards against spam.

### 2. Enable GA4 / Google Ads (off by default)

No tracking loads until you fill in the IDs — the analytics component renders
nothing while they're blank.

```ts
// src/lib/config.ts
export const GA4_ID = 'G-XXXXXXXXXX';
export const GOOGLE_ADS_ID = 'AW-XXXXXXXXXX';
export const GOOGLE_ADS_CONVERSION_LABEL = 'your_conversion_label';
```

- The tags are injected via `next/script` (`strategy="afterInteractive"`) in
  `src/components/Scripts.tsx` (which also contains the raw snippets in comments).
- The **conversion** fires on `/thank-you` via `src/app/thank-you/ConversionTag.tsx`.
- Call-button clicks fire a `call_click` event through `src/lib/analytics.ts`.

### 3. Add the Open Graph image

Add a 1200×630 `og-default.png` to `/public` (see
`public/og-default.png.TODO.md`). Meta tags are already wired up.

## Adding a new service area

Area landing pages (`/areas/[slug]`) are generated from one data file.

1. Open **`src/data/areas.ts`** and add an entry:

   ```ts
   {
     slug: 'consett',                       // URL: /areas/consett
     name: 'Consett',
     region: 'County Durham',
     intro: 'One or two sentences — used in the hero and meta description.',
     paragraphs: [
       'First unique paragraph (local landmarks, context)…',
       'Second unique paragraph (coastal damp / hard water / business parks)…',
     ],
     neighbours: ['durham', 'chester-le-street', 'gateshead'], // 5–8 slugs ideally
   },
   ```

2. Write **200–300 words of genuinely unique copy** per area — vary the
   structure and mention local detail. Don't token-replace one paragraph.
3. (Optional) Add the new slug to the `neighbours` arrays of nearby areas so the
   internal linking is reciprocal.

That's it. The page, its metadata, sitemap entry and JSON-LD `areaServed` update
automatically — everything reads from `areas.ts`.

## SEO

- Unique `title` + `meta description` per page via `src/lib/metadata.ts`
- Canonical URLs, Open Graph + Twitter cards, `lang="en-GB"`
- JSON-LD: `HVACBusiness` (home + area pages), `Service`, `FAQPage`,
  `BreadcrumbList` — built in `src/lib/schema.ts`
- `src/app/sitemap.ts` (all static + area pages) and `src/app/robots.ts`
- **No `PostalAddress`, company number or founder data anywhere** — by design

## Deploy (Vercel — one click)

1. Push this repo to GitHub/GitLab/Bitbucket.
2. Import it at [vercel.com/new](https://vercel.com/new). Vercel auto-detects
   Next.js — no config needed.
3. Set the production domain to `emergencyairconnewcastle.co.uk`.
4. Deploy. The build runs `next build` and statically renders every page.

> Before going live: set the real `FORMSPREE_ENDPOINT`, add `og-default.png`,
> and (if wanted) the GA4 / Google Ads IDs.

## Project structure

```
src/
  app/           # routes (home, service, commercial, pricing, areas, faq,
                 # contact, privacy, thank-you, 404, sitemap, robots)
  components/    # Header, Footer, Hero, EmergencyForm, PricingCards, FAQ, …
  data/          # areas, faqs, testimonials, brands
  lib/           # config, metadata, schema, analytics
  styles/        # tokens.css, globals.css
public/          # icons, og image (TODO)
```
