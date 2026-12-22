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
- `/search?q=` site search, not indexed
- `/privacy`
- `/terms`

## Lead storage

Each valid form POST to `/api/leads` is validated and saved.

1. **Local / this environment:** leads append to `data/leads.jsonl` and are also saved in a local database. The JSONL file is gitignored.
2. **Vercel:** when `BLOB_READ_WRITE_TOKEN` or `BLOB_STORE_ID` is set, each lead is saved as a private JSON object under `leads/`. A submission succeeds only after that durable save.
3. **Postgres:** if `DATABASE_URL` is set, the lead is also saved there.
4. **Optional webhook:** set `LEADS_WEBHOOK_URL` to a CRM, Zapier, Make, or custom endpoint. The same JSON payload is POSTed there after the lead is saved. If the webhook fails, the homeowner still sees success and the failure is logged with the lead ID only.
5. **Optional email:** set `RESEND_API_KEY` and `LEADS_EMAIL_TO` to email each saved lead through [Resend](https://resend.com). Email failures are handled like webhook failures. Without `LEADS_EMAIL_FROM`, Resend's test sender is used, which only delivers to the Resend account's own address.

### Phone leads

An AI assistant from [Retell](https://www.retellai.com) answers the phone. After each call, Retell posts the details to `/api/retell`, and they are saved and emailed the same way as form leads, with `source` set to `phone-call` and the call details under `phoneCall`.

- Set `RETELL_WEBHOOK_API_KEY` to the Retell API key marked with the webhook badge, then set the agent's webhook URL to `https://clevelandhomeroofing.com/api/retell`. Requests without a valid Retell signature are rejected.
- `phoneCall.okToShare` is true only when the caller clearly agreed to share their details. Otherwise the email subject starts with `[DO NOT SHARE]`, and the lead is not sent to `LEADS_WEBHOOK_URL`.
- Browser test calls and hang-ups with no details are not saved.
- The field names in `src/lib/retell.ts` must match the agent's Post Call Extraction fields.

To read saved Blob leads, set `LEADS_EXPORT_SECRET` and call `GET /api/leads/export` with `Authorization: Bearer <secret>`. The response is JSON. Pass `cursor` from the previous response while `hasMore` is true. You can also list the private `leads/` prefix in the Vercel Blob dashboard. Do not put the export secret in client code.

Payload fields include name, phone, ZIP, email, issue, details, source page, UTM parameters, Google click IDs (gclid, gbraid, wbraid), the Meta click ID (fbclid), referrer, and landing page.

If the page scripts have not loaded, the browser posts the form straight to `/api/leads` and the visitor lands on `/request/sent` or `/request/problem`. Those two pages are not indexed.

## Analytics

David will add GA4 (Google Analytics 4) and Google Tag Manager later. Do not invent IDs.

1. Copy `.env.example` to `.env.local` for local testing, or set the variables on the host.
2. `NEXT_PUBLIC_GTM_ID` loads the GTM head snippet and the noscript body iframe in `src/app/layout.tsx` via `src/components/Analytics.tsx`.
3. `NEXT_PUBLIC_GA4_ID` loads GA4 only when GTM is not set. If GTM is set, configure GA4 inside the GTM container instead.
4. Successful form submissions push a `generate_lead` event to `window.dataLayer`.

Leave both IDs blank until real values exist.

## SEO and GEO

The site publishes unique titles, meta descriptions, canonical URLs, Open Graph tags, a sitemap, and JSON-LD for the organization, website, services, articles, breadcrumbs, and FAQs. `/llms.txt` summarizes the site for AI answer engines. The placeholder phone and email are left out of the structured data until real ones are set in `src/config/site.ts`.

Canonical tags, the sitemap, robots.txt, and llms.txt default to `https://clevelandhomeroofing.com`. Set `NEXT_PUBLIC_SITE_URL` only if the live site uses a different host.

## What David needs to supply

- Live phone number and email in `src/config/site.ts`
- Real reviews, if you want a review section on the home page (the placeholder cards were removed)
- `NEXT_PUBLIC_GTM_ID` and/or `NEXT_PUBLIC_GA4_ID`
- `LEADS_WEBHOOK_URL` or another persistent lead destination
- Final privacy policy and terms review
- Confirm the live host is `https://clevelandhomeroofing.com`, or set `NEXT_PUBLIC_SITE_URL` if it differs
- Google Search Console and Bing Webmaster Tools verification after the domain is live
- A real street address only if the business wants LocalBusiness markup; none is invented here

## Images

See [IMAGES.md](./IMAGES.md) for source URLs and licenses.
