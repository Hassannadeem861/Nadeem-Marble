# GSC Full Audit — Nadeem Marbles

Source: `seo-tools/gsc_full_report.md` (range 2026-10-04 → 2026-10-31; previous period 2026-09-06 → 2026-10-03). Verified against the source code and the live site on 2026-11-03.

## Overall health

The site is young. Google first showed it on 2026-10-17, and the sitemap was submitted on 2026-10-22. It is crawlable and its canonical and hreflang setup is correct. Google agrees with the declared canonical on all 41 inspected URLs that are indexed. The site gets good brand and local clicks from Pakistan. Most impressions come from non-Pakistani informational queries ranking at positions 60–100, where nobody clicks. That is normal for a new domain and does not point to a technical fault.

## Performance summary

| Metric | Now | Previous | Reading |
|---|---|---|---|
| Clicks | 53 | 0 | The site first appeared on 2026-10-17. There is no earlier data, so growth can't be measured. |
| Impressions | 1048 | 0 | 620 (59%) come from one blog URL, the calculator guide. |
| CTR | 5.1% | — | This average blends ~25% CTR in Pakistan with ~0.3% in the USA. |
| Avg position | 56.5 | — | Pulled down by informational queries. Pages that get clicks rank 3–7. |

**Daily trend:** impressions climb from 17 to a steady 67–88 per day. Clicks peaked on Oct 22–23 (9 per day) and on Oct 30 (7). Position is improving, from 66 to 47.7. There are no sharp drops.

**Countries:** Pakistan has 51 clicks from 202 impressions (CTR 25.2%, position 9.4), which is healthy. The USA has 626 impressions at position 67.5 with 2 clicks; these are generic "marble calculator" searches the site can't realistically win. India, Brazil and Bangladesh add small amounts of similar noise.

**Devices:** Desktop has 877 impressions at position 61.8. Mobile has 168 impressions at position 28.1 and a 6% CTR. These figures cover **all countries combined**, not Pakistan alone. The export has no country-by-device breakdown, so Pakistan + Mobile performance can't be derived from it. Getting it needs a new GSC API query using the `country` and `device` dimensions together.

**Search appearance:** no data, so no rich results are shown yet. The site does output Article, BreadcrumbList and Organization JSON-LD (verified on the calculator page). Rich results are not guaranteed, and Google needs time to show them.

**Sitemap:** `/sitemap.xml` was submitted 2026-10-22 and read 2026-11-01, with 0 errors and 130 URLs. The local build also produces 130 entries. This is healthy.

## Indexing (60 of 130 sitemap URLs inspected)

The export inspected only **60 of the 130 sitemap URLs**. The indexing status of the other 70 is unknown.

| Status | Count | URLs | Meaning |
|---|---|---|---|
| Submitted and indexed | 41 | /en, /ur and most service, portfolio, blog, legal and hub pages | Healthy |
| URL is unknown to Google | 15 | /en/about, /en/services, /ur/services, /ur/portfolio, /en/room-visualizer, /ur/room-visualizer, /en/contact, /ur/contact, /en/services/tile-installation, /ur/services/surface-design, /ur/services/pattern-and-layout-planning, /ur/services/marble-flooring, /en/portfolio/office-lobby-stone-floor, /ur/portfolio/office-lobby-stone-floor, /en/portfolio/geometric-pattern-floor | Not crawled yet. All are in the sitemap. On a new site this is most likely crawl queuing rather than an error, but internal linking hasn't been verified for every URL (see Limitations). |
| Discovered – currently not indexed | 3 | /ur/about, /en/portfolio, /ur/portfolio/geometric-pattern-floor | Google knows these URLs but hasn't crawled them yet. Normal at this stage. |
| Crawled – currently not indexed | 1 | /ur/services/kitchen-tile-and-marble-installation | Google crawled it and chose not to index it for now. Content work, not a technical fault. |
| **Total** | **60** | | |

**Canonicals:** Google's chosen canonical matches the declared one on all **41 indexed URLs**. For the 19 URLs that aren't indexed, the export also shows "same", but Google hasn't selected a canonical for them, so that value doesn't confirm anything.

Not available in the report: Core Web Vitals, mobile usability, HTTPS, duplicate-without-canonical, redirect-error and structured-data enhancement reports. These can't be judged from this data. Check them in the GSC UI once the site has enough traffic.

## Confirmed technical problem (fixed)

| Field | Explanation |
|---|---|
| Problem | `/` redirected to `/en` with **307 Temporary** |
| Evidence | GSC lists `/` as its own page (27 impressions, 0 clicks, position 4.9). Live `curl -I /` returned `307`. |
| Affected URLs | `/`, `/en` |
| Root cause | `src/proxy.js` used `NextResponse.redirect(url)`, which defaults to 307. A temporary redirect tells Google the source URL may still be the one to show. |
| SEO impact | Ranking signals for the homepage are split across `/` and `/en`, and the result shown in search may lead to a redirect. |
| Fix | Visitors with no saved language, which includes all crawlers, now get a **308 Permanent** redirect with `Cache-Control: no-store`. Visitors who saved a language keep the 307, so the language switcher still works. |
| Priority | High |
| Verification | Local `curl -I /` → `308`, `location: /en`, `cache-control: no-store`. With cookie `NEXT_LOCALE=ur` → `307` to `/ur`. |

## Checked and healthy (no change needed)

- `/en/` → `/en` is already a 308 (Next.js default). The `/en/` rows in GSC are left over from earlier crawls and will merge into `/en` over time.
- Canonical, hreflang (en, ur, x-default → en) and `index, follow` were verified on `/en` and the calculator post.
- robots.txt allows everything and points to the sitemap. Unverified services are `noindex, follow` and are left out of the sitemap, which is intentional.
- The old host `haroon-marble.vercel.app` 308-redirects to the new domain.
- The homepage H1 targets "Tile and marble fixing in Karachi", and the title is "Nadeem Marbles | Tile & Marble Installation in Karachi".

## Limitations (verified)

- **Partial inspection:** only 60 of the 130 sitemap URLs were inspected, so 70 URLs have unknown indexing status.
- **Internal linking partly verified:** I checked only the live `/en` homepage. It links to /en/about, /en/services, /en/contact, /en/room-visualizer, /en/services/tile-installation and /en/portfolio/office-lobby-stone-floor. It does **not** link to /en/portfolio/geometric-pattern-floor. Links to the `/ur/` URLs weren't checked.
- **No country × device data:** the device figures cover all countries. Pakistan + Mobile performance needs a new GSC API query.
- **No previous-period data:** the site had no impressions before 2026-10-17, so trends can't be compared.
- **Reports not in the export:** Core Web Vitals, mobile usability, HTTPS, structured-data enhancements, and the redirect and duplicate reports.

## Remaining issues / not verifiable

- Core Web Vitals: no field data in the report.
- /ur/services/kitchen-tile-and-marble-installation (crawled, not indexed): monitor it. Consider adding Urdu-specific content.
- Off-site local signals (Google Business Profile reviews, citations) matter more for queries like "contractor near me" than on-page changes.

## Next 30 days

1. In GSC, use URL Inspection → Request indexing on `/en`, `/en/about`, `/en/services`, `/en/contact` and `/en/services/tile-installation`.
2. Resubmit the sitemap only if it changes. Don't resubmit it repeatedly.
3. Extend `seo-tools/gsc_full.mjs` to query `country` + `device` together, to get real Pakistan + Mobile performance. Also inspect the 70 sitemap URLs not checked so far.
4. Keep the Google Business Profile active (photos, reviews from real customers).
5. Re-export the report around 2026-12-01 and compare like for like.
