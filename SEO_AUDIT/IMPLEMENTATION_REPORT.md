# Implementation Report

## Changes

| File | Change | Reason |
|---|---|---|
| `src/proxy.js` | Locale redirect is now a 308 with `Cache-Control: no-store` when there is no `NEXT_LOCALE` cookie. Visitors with the cookie still get a 307. | GSC shows `/` as a separate URL because of the 307. |
| `src/data/blogGuides.js` | The calculator guide has a new `seoTitle` and a new EN excerpt (used as the meta description). The on-page H1 is unchanged. | Match the "square feet", "calculator" and "cost" wording that 600+ impressions use. |
| `src/data/serviceAreas.js` | Added Old Clifton, KDA Scheme 1, Malir Cantonment and Askari 1 to 5. | Nadeem Marbles has directly confirmed coverage of all four areas. They are directory entries only, with no doorway pages. |

## Before / after verification (local production build)

| Check | Before | After |
|---|---|---|
| `GET /` (no cookie) | 307 → /en | **308** → /en, `cache-control: no-store` |
| `GET /` (cookie ur) | 307 → /ur | 307 → /ur (unchanged) |
| Calculator `<title>` | Tile & Marble Quantity Calculator: How Much to Order | Marble & Tile Calculator: Square Feet, Quantity and Cost |
| Calculator canonical | self | self (unchanged) |
| Service areas page | 4 priority areas missing | All 4 present |
| Sitemap URLs | 130 | 130 |
| robots.txt | allow all, sitemap listed | unchanged |
| ESLint (changed files) | — | pass |
| `next build` | — | pass |

## Not changed (verified healthy)

Canonical tags, hreflang and x-default, the sitemap, robots.txt, noindex handling, JSON-LD, the homepage title and H1, and internal links from the header and footer.

## What needs Google

None of these changes improves rankings or clicks immediately. Google has to recrawl `/` to see the 308, and the `/` row in GSC will fade over a few weeks. The new calculator title will show only after a recrawl, and Google may rewrite titles. Indexing of the "unknown" URLs depends on Google's crawl schedule. Requesting indexing in GSC can speed it up but doesn't guarantee it.

## Next 30 days

1. Deploy, then run URL Inspection → Request indexing for `/en`, `/en/about`, `/en/services`, `/en/contact` and `/en/services/tile-installation`.
2. Expand the Sunny Grey, Badal and Tavera sections of the types-of-marble guide. They rank 10–25 for Pakistani queries.
3. Add Urdu-specific content to `/ur/services/kitchen-tile-and-marble-installation`.
4. Collect genuine Google Business Profile reviews.
5. Re-run `seo-tools/gsc_full.mjs` around 2026-12-01. First extend it to query `country` + `device` together, because the current export only has all-country device data. Also inspect the 70 sitemap URLs not checked so far.
