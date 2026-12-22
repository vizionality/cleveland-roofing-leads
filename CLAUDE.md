# Cleveland Home Roofing

Lead-generation site for Cleveland, Ohio roofing. Homeowners use a form to request roof repair, replacement, leak, storm, inspection, or gutter help. Requests are shared with local roofing contractors.

Live site: https://clevelandhomeroofing.com

**This repo is public.** Never commit secrets, tokens, `.env` files (other than `.env.example`), or real lead data.

## Ask first

Get the owner's OK before you:

- merge anything into `main`
- deploy, or change any production setting (Vercel, DNS, environment variables, Blob store)
- change the design

## Branches

- `main` holds the site code, and Vercel deploys production from it. Merging into `main` publishes to the live site.
- Start each change on a new branch from `main` and open a pull request. Don't push to `main` directly.
- Pushing a branch starts a Vercel preview build. Get the owner's OK before pushing.
- `cursor/cleveland-roofing-site-10e3` is the old site branch, merged in PR #1. Don't build on it.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # also runs scripts/migrate.mjs, which does nothing unless DATABASE_URL is set
npm run lint
```

There is no automated test suite. If `DATABASE_URL` is set, `npm run build` applies migrations to that database, so don't build locally against a production one.

## Before you finish a change

1. Run `npm run build` and `npm run lint`.
2. Check the affected pages at desktop and mobile widths.
3. Show the owner screenshots of both.

## Stack and layout

Next.js 15 App Router, React 19, TypeScript, plain CSS in `src/app/globals.css`. Hosted on Vercel in the project `cleveland-home-roofing`.

| What | Where |
| --- | --- |
| Phone, email, hours, nav, analytics IDs | `src/config/site.ts` |
| Service pages (6) | `src/data/services.ts` |
| Local pages (16) | `src/data/areas.ts` |
| Blog posts (10) | `src/data/posts.ts` |
| FAQs | `src/data/faqs.ts` |
| Page hero and form | `src/components/PageHero.tsx`, `src/components/LeadForm.tsx` |
| Search: matching, index, header panel | `src/lib/search.ts`, `src/lib/searchIndex.ts`, `src/components/SearchPanel.tsx` |
| Metadata and JSON-LD | `src/lib/seo.ts`, `src/lib/schema.ts` |
| Phone leads from Retell | `src/lib/retell.ts`, `src/app/api/retell/route.ts` |
| Lead validation and storage | `src/lib/leads.ts`, `src/lib/leadLimits.ts`, `src/lib/leadBlob.ts`, `src/lib/leadEmail.ts` |

`README.md` covers setup in more detail. `IMAGES.md` lists the source and license of every photo. Update it whenever you add or replace one.

## Pages

- `/`, `/about`, `/contact`, `/privacy`, `/terms`
- `/services` and `/services/[slug]`: roof-repair, roof-replacement, storm-damage, leak-repair, roof-inspection, gutters
- `/service-area` and `/service-area/[slug]`: cleveland, lakewood, parma, cleveland-heights, shaker-heights, euclid, garfield-heights, maple-heights, south-euclid, university-heights, brooklyn, parma-heights, fairview-park, rocky-river, westlake, strongsville
- `/blog` and `/blog/[slug]`
- `/search?q=`: results page, noindex and left out of the sitemap
- `/llms.txt`, `/sitemap.xml`, `/robots.txt`

## Design rules

The design follows the original landing template: same colors, style, and section order.

- **Colors:** use the variables in `globals.css`. Red `#c0392b`, dark sections `#1f1f1f` to `#232323`, cream `#f6efe4`, light gray `#f2f2f2`.
- **Header:** logo on the left, phone link and red "Request Quote" button on the right. A search icon sits left of the phone link. Keep it short, about 93px on desktop. At 640px and narrower, the nav links are behind a hamburger menu button; without JavaScript the links show instead.
- **Logos:** the nav logo (`public/logo-nav.svg`, a vector traced from `public/logo-nav.png`) is transparent, with no black fill and no circular rings, and is 15% smaller than the original. The footer uses the full circular emblem (`public/logo.png`).
- **Home hero:** the home page hero uses a photo (`public/images/hero-craftsman.jpg`) under a dark overlay, with no watermark. Keep the text at 4.5:1 contrast or better against it.
- **Watermark:** the dark inner-page heroes, dark inner-page headers, and dark footer each have one large roof-and-chimney watermark (`public/patterns/roof-watermark.svg`). Never use small repeating icons, and keep it sharp.
- **Hero and form:** every page except the blog and `/search` opens with the dark hero, with the "Request service" form on the right. Each of those pages has exactly one form, in the hero. On mobile it stacks under the headline.
- **Blog:** no forms on the index or posts. "Request a quote" links go to `/contact`.

## Content rules

- Don't invent reviews, ratings, license numbers, years in business, or a street address.
- Don't add LocalBusiness markup until there is a real address.
- The GTM container is `GTM-KN54ZDJX`. GA4 runs inside it, so never load the GA4 ID separately or visits are counted twice. Never send lead details to analytics.
- The phone (216) 500-7400 is real, and an AI assistant answers it. The email hello@example.com is a placeholder. Replace it only with a real address from the owner.
- The home page has no review section. Add one back only with real reviews from the owner. The review card styles are still in `globals.css`.
- Each local page has its own copy, FAQs, and structure. Don't turn them into copies of each other, because Google penalizes duplicate content.

## Search

- Services, local pages, posts, and FAQs are indexed from `src/data` automatically. A new page outside those files needs a line in `src/lib/searchIndex.ts`.
- The panel code and `/search-index.json` load only when someone opens search. Don't import `searchIndex.ts` into client components, because that ships all the site's content to the browser.
- `/search` works without JavaScript and has no lead form.
- Don't log or store what people type. `src/lib/tracking.ts` removes it from the referrer and landing page saved with leads.

## SEO and GEO

- Every page needs a unique title, meta description, canonical URL, and Open Graph/Twitter tags. Use `pageMetadata()` in `src/lib/seo.ts`.
- JSON-LD covers Organization, WebSite, BreadcrumbList, Service, FAQPage, and BlogPosting.
- FAQ sections put the answer first.
- `robots.txt` allows search engines and AI crawlers. Keep it that way.

## Leads

- Forms POST to `/api/leads`: name, phone, ZIP, email, issue, details, source page, UTM parameters, Google click IDs (gclid, gbraid, wbraid), the Meta click ID (fbclid), referrer, and landing page.
- Limits: name 80, phone 20, ZIP 5, email 120, issue 80, details 1000. Requests over 8192 bytes are rejected. Tracking values that are too long are shortened, never rejected. The form and the API share `src/lib/leadLimits.ts`.
- The form must also work without JavaScript: it posts to the same API, then shows `/request/sent` or `/request/problem` (both noindex, and left out of the sitemap).
- **On Vercel:** each lead is a private JSON object under `leads/` in the private Blob store `cleveland-home-roofing-leads`. The form must report success only after the lead is saved durably.
- **Locally:** leads go to `data/leads.jsonl` and a local database in `.pglite/`. Both are gitignored.
- **Phone leads:** Retell posts each call to `/api/retell`, signed with `RETELL_WEBHOOK_API_KEY`. They are saved and emailed like form leads. If `phoneCall.okToShare` is false, never send the lead to a contractor or any outside service. The field names must match the Retell agent's Post Call Extraction fields.
- **Reading saved leads:** `GET /api/leads/export` with `Authorization: Bearer <LEADS_EXPORT_SECRET>`. Ask the owner for the secret if you need it. Never commit it or use it in client code.
- Leads are real people's contact details. Don't paste them into commits, PRs, issues, or logs. Don't send test submissions to the live site without asking.

## Environment variables

See `.env.example`. Put local values in `.env.local`, which is gitignored.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Defaults to https://clevelandhomeroofing.com |
| `NEXT_PUBLIC_GTM_ID` | `GTM-KN54ZDJX`, set in Vercel for production only. Leave blank locally |
| `NEXT_PUBLIC_GA4_ID` | Leave blank. GA4 runs inside the GTM container |
| `BLOB_READ_WRITE_TOKEN`, `BLOB_STORE_ID` | Set by Vercel |
| `LEADS_EXPORT_SECRET` | Protects the lead export |
| `LEADS_WEBHOOK_URL` | Optional: forwards each lead to a CRM, Zapier, or Make |
| `RESEND_API_KEY`, `LEADS_EMAIL_TO`, `LEADS_EMAIL_FROM` | Optional: email each lead through Resend. Keep the real address out of the repo |
| `RETELL_WEBHOOK_API_KEY` | Checks that phone leads really come from Retell. Without it, phone leads are not saved |
| `DATABASE_URL` | Optional: also saves leads to Postgres |

## Still to do

Remove items as they are finished.

- Replace the placeholder email (waiting on the owner)
- Add a review section once there are real reviews (waiting on the owner)
- Confirm GA4 redacts the `q` URL parameter and its site search tracking is off, so search text is not stored
- Verify the site in Google Search Console and Bing Webmaster Tools, and submit the sitemap
- Review the privacy policy and terms
