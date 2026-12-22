# Cleveland Home Roofing

Lead-generation website for Cleveland, Ohio roofing. Homeowners can request repair, replacement, leak, storm, inspection, and gutter follow-up.

## Stack

- Next.js App Router
- Local JSONL lead store for development
- Optional webhook for production lead delivery
- Placeholder slots for Google Tag Manager and GA4

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Pages

- `/` home landing page
- `/services` and `/services/[slug]`
- `/service-area`
- `/about`
- `/contact`
- `/blog` and 10 posts under `/blog/[slug]`
- `/privacy`
- `/terms`

## Lead storage

Each valid form POST to `/api/leads` is validated and saved.

1. **Local / this environment:** leads append to `data/leads.jsonl`. That file is gitignored.
2. **Production webhook:** set `LEADS_WEBHOOK_URL` to a CRM, Zapier, Make, or custom endpoint. The same JSON payload is POSTed there.
3. **Do not rely on the JSONL file alone on serverless hosts.** Disk is ephemeral. David should supply a webhook URL or another persistent store before ads run.

Payload fields include name, phone, ZIP, email, issue, details, source page, UTM parameters, gclid, referrer, and landing page.

## Analytics

David will add GA4 (Google Analytics 4) and Google Tag Manager later. Do not invent IDs.

1. Copy `.env.example` to `.env.local` for local testing, or set the variables on the host.
2. `NEXT_PUBLIC_GTM_ID` loads the GTM head snippet and the noscript body iframe in `src/app/layout.tsx` via `src/components/Analytics.tsx`.
3. `NEXT_PUBLIC_GA4_ID` loads GA4 only when GTM is not set. If GTM is set, configure GA4 inside the GTM container instead.
4. Successful form submissions push a `generate_lead` event to `window.dataLayer`.

Leave both IDs blank until real values exist.

## SEO and GEO

The site publishes unique titles, meta descriptions, canonical URLs, Open Graph tags, a sitemap, and JSON-LD for the organization, website, services, articles, breadcrumbs, and FAQs. `/llms.txt` summarizes the site for AI answer engines. Placeholder phone, email, and reviews are labeled as placeholders and are not marked up as ratings.

Canonical tags, the sitemap, robots.txt, and llms.txt default to `https://clevelandhomeroofing.com`. Set `NEXT_PUBLIC_SITE_URL` only if the live site uses a different host.

## What David needs to supply

- Live phone number and email in `src/config/site.ts`
- Real reviews to replace the placeholder cards
- `NEXT_PUBLIC_GTM_ID` and/or `NEXT_PUBLIC_GA4_ID`
- `LEADS_WEBHOOK_URL` or another persistent lead destination
- Final privacy policy and terms review
- Confirm the live host is `https://clevelandhomeroofing.com`, or set `NEXT_PUBLIC_SITE_URL` if it differs
- Google Search Console and Bing Webmaster Tools verification after the domain is live
- A real street address only if the business wants LocalBusiness markup; none is invented here

## Images

See [IMAGES.md](./IMAGES.md) for source URLs and licenses.
