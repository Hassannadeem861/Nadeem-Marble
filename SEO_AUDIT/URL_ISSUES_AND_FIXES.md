# URL Issues and Fixes

URLs that have a finding are listed here. Every other URL in the report is indexed, matches its intent, and needs no change.

| URL | Clicks | Impr | CTR | Pos | Index | Intent | Problem | Root cause | Fix | Priority |
|---|---|---|---|---|---|---|---|---|---|---|
| `/` | 0 | 27 | 0% | 4.9 | (redirect) | Brand / home | Treated by Google as its own URL | 307 temporary redirect | **Fixed:** 308 for visitors with no saved language | High |
| `/en/` | 10 | 27 | 37% | 4.3 | — | Home | Trailing-slash variant reported | Old crawl data. The live site already returns 308 → `/en` | None. It will merge over time | Low |
| `/en` | 15 | 41 | 36.6% | 3.7 | Indexed | Brand / home | Signals split with `/` and `/en/` | As above | Covered by the `/` fix | — |
| `/en/blog/calculate-tiles-and-marble-quantity` | 0 | 620 | 0% | 66.7 | Indexed (in sitemap) | Tool / informational | Title didn't use "square feet" or "cost", the terms most queries use | Title wording | **Fixed:** SEO title "Marble & Tile Calculator: Square Feet, Quantity and Cost" plus a new meta description. The H1 is unchanged | Medium |
| `/en/blog/floor-tile-sizes-guide` | 0 | 94 | 0% | 83.3 | — | Informational | Low position | New page competing globally. Content already covers mm and cm | None now. Monitor | Low |
| `/en/blog/marble-vs-porcelain-tiles` | 0 | 54 | 0% | 73.9 | — | Comparison | Low position | New page | Monitor | Low |
| `/en/blog/types-of-marble-in-pakistan` | 1 | 50 | 2% | 29.3 | — | PK informational | Ranks lower than the Urdu version (11.7) | Content/authority | Later: expand the Sunny Grey, Badal and Tavera sections | Medium |
| `/ur/services/kitchen-tile-and-marble-installation` | 0 | 5 | 0% | 25.8 | Crawled – not indexed | Service | Google chose not to index it | Similar to the EN version | Later: add Urdu-specific detail | Medium |
| 15 URLs: `/en/about`, `/en/services`, `/ur/services`, `/ur/portfolio`, `/en/room-visualizer`, `/ur/room-visualizer`, `/en/contact`, `/ur/contact`, `/en/services/tile-installation`, `/ur/services/surface-design`, `/ur/services/pattern-and-layout-planning`, `/ur/services/marble-flooring`, `/en/portfolio/office-lobby-stone-floor`, `/ur/portfolio/office-lobby-stone-floor`, `/en/portfolio/geometric-pattern-floor` | — | — | — | — | Unknown to Google | Various | Not crawled yet | Likely crawl queuing on a new site (sitemap only 12 days old). All are in the sitemap. The `/en` homepage links to the EN pages except `/en/portfolio/geometric-pattern-floor`. Links to the `/ur/` URLs weren't verified | Request indexing in GSC | Medium |
| `/ur/about`, `/en/portfolio`, `/ur/portfolio/geometric-pattern-floor` | — | — | — | — | Discovered – not indexed | Various | Not crawled yet | Crawl queue | Wait / request indexing | Low |
| `/en/service-areas` + area pages | 9 clicks total | 30 | high | 3.5–7.5 | Indexed | Local | Priority areas missing from the directory | The list didn't include them | **Fixed:** added Old Clifton, KDA Scheme 1, Malir Cantonment and Askari 1 to 5 to the area directory. Nadeem Marbles has directly confirmed coverage of all four. No new pages were created | Medium |

Note: the URLs listed above come from the 60 URLs inspected in the export. The other 70 sitemap URLs weren't inspected, so their indexing status is unknown.
