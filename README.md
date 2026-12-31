# ONE'MORE REP FITNESS GYM UNISEX — Lakhimpur, Uttar Pradesh

A single-page gym website built with Next.js 16, React 19 and Tailwind CSS 4.
The existing design, layout, sections and interactions are preserved; only the
business identity and website content have been replaced.

**Tagline:** Strength, Conditioning & Unisex Training in Lakhimpur.

## Brand

- **Name:** ONE'MORE REP FITNESS GYM UNISEX
- **Category:** Unisex fitness center
- **Phone:** +91 77839 44135 (formatted: 077839 44135)
- **WhatsApp:** https://wa.me/917783944135
- **Google Maps:** https://maps.app.goo.gl/9osLhCx6f4TTSRrk6
- **Google rating / reviews:** 4.8/5 from 43 reviews (as supplied)
- **Location:** Kheri Club Rd, behind Company Garden, Police Line, Lakhimpur, Uttar Pradesh 262701, India
- **Hours (draft):** Monday–Saturday 5:30 AM – 10:00 PM (confirm with owner)

## What to edit

| Content | File |
| --- | --- |
| Name, phone, WhatsApp, address, draft hours, Maps links | `lib/site.ts` → `site` |
| Website statistics (rating, reviews, facility, coaching draft) | `lib/site.ts` → `stats` |
| About copy | `lib/site.ts` → `aboutParagraphs` |
| Programs, amenities and reasons to choose the gym | `lib/site.ts` → `programs`, `amenities`, `whyChoose` |
| Membership plans, placeholder price and WhatsApp messages | `lib/site.ts` → `plans` |
| Trainer draft profiles | `lib/site.ts` → `trainers` |
| Sample testimonials (not verified) | `lib/site.ts` → `reviews` |
| Gallery images and captions | `lib/site.ts` → `gallery` |
| Before/after sliders | `lib/site.ts` → `transformations` and `public/images/transformations/` |
| Global colours and typography | `app/globals.css` |
| Metadata / JSON-LD | `app/layout.tsx` |

### Membership / WhatsApp

Only the monthly starting price (₹1,200) was supplied and it is a **placeholder
to confirm before publication**. Other plan prices and all plan benefits are
draft content. Each plan has a pre-filled WhatsApp message; `whatsappUrl(message)`
encodes it and opens `https://wa.me/917783944135` in a new tab.

### Images

All 38 JPGs in `public/images/` (including the eight before/after slider layers)
were generated from the 11 sample screenshots supplied with the new gym's
content. Every file kept its original pixel dimensions and aspect ratio so the
layout, `object-fit`, `sizes` and responsive behaviour are unchanged. The files
carry an `-omr.jpg` suffix so browsers bypass any cached images from the
previous brand. Replace individual JPGs with confirmed gym photographs of the
same aspect ratio as they become available. Because images are cached with a
long `Cache-Control` max-age, use a new filename/suffix when replacing an
existing JPG so returning visitors see the updated photo.

### Before/after transformations slider

The Results section has four independent draggable comparison cards reading
`public/images/transformations/` (`before-1-omr.jpg` / `after-1-omr.jpg`, and so on).
Sample images are paired to demonstrate the interaction; they are **not**
verified member results, timelines or measurements. Overwrite the eight JPGs
with consented real photographs of the same 3:4 aspect ratio and update the
titles and descriptions in `lib/site.ts` → `transformations`.

### Draft and placeholder content

- **Hours:** Monday–Saturday 5:30 AM – 10:00 PM is a draft; Sunday is listed as
  "Closed (draft; confirm with owner)". Confirm before publication.
- **Statistics:** `4.8/5 Google Rating`, `43+ Google Reviews`,
  `Unisex Fitness Facility` are as supplied; `Daily Coaching (draft; confirm
  with owner)` is a draft statistic.
- **Testimonials:** Aman Verma and Pooja Mishra are explicitly labelled
  "Sample · Not verified". The third card is reserved for a verified Google
  review. Do not publish them as genuine customer reviews.
- **Programs, facilities, trainers and membership benefits** include clearly
  labelled draft slots. No certifications, awards, verified equipment, social
  accounts or unconfirmed prices are claimed.

## Run locally

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run typecheck
npm run lint
npm run build
```

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the production URL so canonical metadata,
`robots.txt` and `sitemap.xml` use the correct domain (otherwise the Vercel
deployment URL or localhost is used automatically). Deploy with Vercel:

```bash
vercel --prod
```
