# WORLDBUILDING

Mobile-first Next.js App Router website for **WORLDBUILDING** — Software Development, App Development, Website Development, SEO, and Digital Marketing.

> *From the first click to the daily clock-in.*

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run typecheck
npm run build
npm run start
```

## Routes

- `/` — Interactive 16.9 s hero sequence + 360° Three.js chrome signal, IRIS Salon interactive builder, 7-concept perspective corridor, 5 service previews, 5-step enquiry journey, process stages, FAQs, and brief starter
- `/services` and `/services/[slug]` (`software-development`, `app-development`, `website-development`, `seo`, `digital-marketing`)
- `/concepts` (supports `?c=iris|hours|field|tilt|wave|zing|arc`)
- `/about`
- `/start` (brief builder with live review, copy + manual fallback, and `.txt` export)
- `/privacy`

## Optional Environment Variables

Configure in `.env.local` (see `src/config/contact.ts`):

- `NEXT_PUBLIC_SITE_URL` — Production URL for canonical links, sitemap, and structured data
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — Digits-only international WhatsApp number to enable WhatsApp handoff on `/start`
- `NEXT_PUBLIC_BRIEF_ENDPOINT` — Verified HTTPS endpoint for direct brief submission
- `NEXT_PUBLIC_CONTACT_EMAIL` — Optional public business email
