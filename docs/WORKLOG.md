# Work log

One entry per task, newest first. Format: date (YYYY-MM-DD), task, files changed, changes, verification. Add an entry after every task.

## 2026-12-11: Commit, 6th malware attack found, force-push restore

**Task:** Owner asked to commit and push. Committed `cc6fc6b` (all work of 2026-12-11; `seo-tools/gsc_full_report.md` left out, owner file). `git fetch` showed `origin/main` force-pushed from `371c98a` to bad `1841c2e`.

**Bad commit `1841c2e` (read-only inspection):** same message as the real `371c98a` ("Upgrade Next.js 16.4.3 -> 16.4.6"), author `Hassannadeem861`; adds `init`, `package.json` dev/build/start = `node init && next ...`, a 31,573-char line in `eslint.config.mjs`, rewritten `.gitignore`. Nothing from it was pulled, merged or run.

**Restore (owner approved "force push karo"):** `git push --force-with-lease=main:1841c2e origin cc6fc6b:main`. After: `origin/main` = `cc6fc6b`, no `init`, build = `next build`.

**Live check (about 2 min after push):** sitemap 158; `/en`, `/ur`, new guides, cost guide (new title), tile sizes guide, new illustration, robots 200; review button present; `/` 308 -> `/en`; old host 308.

**Docs:** `CLAUDE.md` (6 attacks, `1841c2e`, open items), `AI_INSTRUCTIONS.md`, this log. Not committed.

**Owner must still:** revoke GitHub tokens / SSH keys / OAuth apps, check the Security log, protect `main` against force pushes, remove bad Vercel deployments, rotate EmailJS keys.

## 2026-12-11: Market rates, Google review button, GSC script fix

**Task:** Owner approved: (B) add other sites' published rates with source and date; a "Review us on Google" button on every page; fix `seo-tools/gsc_full.mjs`. Owner's 20 "Sample Customer" reviews were refused (fabricated testimonials). Not committed.

**Files changed**
- `src/data/blogGuides.js` (`marble-flooring-cost-karachi`): new section "Marble price per sq ft: published rates (December 2026)" en + ur (marble table from Smart Construction Sep 2026 + StoneMarket Dec 2026, labour table from Smart Construction, source/basis notes), intro sentence no longer says "does not list prices", new `seoTitle` "Marble Price per Sq Ft in Pakistan and Karachi", new excerpt, `updated` 2026-12-11.
- `src/components/layout/Footer.js`, `src/dictionaries/en.js`, `ur.js`: review prompt + button (`footer.reviewPrompt`, `footer.reviewCta`) linking to `mapsHref` (GBP listing by CID; a direct "write review" link needs the Place ID or GBP's own review link, which we do not have).
- `seo-tools/gsc_full.mjs`: fetch all rows (25000) and sort by impressions (fixes A-Z cut-off); previous-period columns on queries and pages; brand vs non-brand table; "Clicks kahan badle" tables for queries and pages; "Page 1 par lekin 0 click" table; countries sorted with Pakistan vs rest line; `MAX_INSPECT` 60 -> 250.
- Docs: `CLAUDE.md`, `AI_INSTRUCTIONS.md` (rates exception, no sample reviews, review button), this log.

**Sources (read 11 Dec 2026):** smartconstruction.pk/calculators/marble and /tile (updated 30 Sep 2026, Lahore dealer quotes, material only / labour only); stonemarket.pk/rate-list (Dec 2026, supply-only min-max listings, northern cities, no Karachi row). civilconstructionguide.com not used (figures conflict, labour rates not read verbatim).

**Verification**
- `npx eslint` on 5 changed files: passed. `npm run build`: passed, sitemap 158.
- `next start -p 3123`: cost guide en/ur 200, titles ok, descriptions 148/136, 2 tables render, JSON-LD parses. All 158 sitemap URLs 200 and every one has the review button with the GBP link; also contact, image credits and 404 page.
- GSC script: `node --check` ok, lint ok. Live run NOT done: Google token expired and the script needs the owner to log in in the browser. Owner to run `cd seo-tools && node gsc_full.mjs https://nadeem-marble.vercel.app/`. Old report backed up in the session scratchpad.
- Not verified: live site (not pushed; malware commit `4a39a77` still on `origin/main`).

## 2026-12-11: Keyword research + 3 new guides (bathroom design, kitchen platform, chips flooring)

**Task:** Google autocomplete research (gl=pk, 40 seeds), then new guides for uncovered topics. Owner approved the plan; owner did not answer whether they do chips flooring or kitchen platform slabs, or give rates, so no service claims and no prices. Not committed.

**Files changed**
- `src/data/blogGuides.js`: 3 new guides (en + ur, 3 FAQs each): `bathroom-tiles-design-ideas-pakistan`, `kitchen-platform-height-size-and-material`, `chips-flooring-vs-marble-flooring`.
- `src/data/images.js`: `illoBathroomDesigns`, `illoKitchenPlatform`, `illoChipsFlooring` (en/ur alt, `credit: null`).
- `scripts/generate-construction-illustrations.mjs`: 3 new drawings + helpers (`grid`, `dimV`, `dimH`, seeded `chips`); `public/images/illustrations/` 3 new WebP (old 5 files byte-identical after re-run).
- Docs: `CLAUDE.md` (29 guides, sitemap 158), `docs/AI_CONTEXT/SEO_AND_PERFORMANCE.md` (158), this log.

**Research notes**
- Gaps found: bathroom tiles design (many "2026" suggestions), kitchen platform height/size/material, chips flooring / terrazzo vs marble. Price/rate queries have the most demand but need owner rates.
- Already covered, so not changed: marble names (Botticino, Sunny Grey, Ziarat in `types-of-marble-in-pakistan`), "marble vs tiles which is better" + granite (`marble-vs-porcelain-tiles`). "Verona" marble not added (no reliable source). Waterproofing / grey structure skipped (not offered).
- Kitchen sizes (36 in height, 24/25 in depth, 18 in gap, 12 in wall cabinets, 36-42 in walkway) from Bob Vila / Angi / Hunker kitchen planning articles; terrazzo process (chips in cement or resin, divider strips for crack control, wet grinding, grout, polish) from NIST BEES and GSA terrazzo procedures.

**Verification**
- `npx eslint` on 3 changed code/data files: passed. `npm run build`: passed. Sitemap 158 (was 152), all 3 slugs included.
- `next start -p 3123`: 6 new pages 200, one H1, figure renders, titles 39 to 52 chars, descriptions 125 to 154, canonical correct, hreflang en/ur/x-default, JSON-LD parses; 121 internal links + illustration files all 200; `/en/blog`, `/ur/blog`, `/en/image-credits` 200. Inline links render as anchors (raw `[text](/path)` appears only inside the RSC payload, same as existing guides).
- Illustrations checked visually.
- Not verified: live site (not pushed; `origin/main` still has malware commit `4a39a77`), how the Urdu reads to a native reviewer, search volumes (autocomplete shows phrasing only).

## 2026-12-11: GSC report fixes (tile size chart, Urdu plaster title)

**Task:** Act on `seo-tools/gsc_full_report.md` (11 Nov to 8 Dec). Not committed.

**Files changed:** `src/data/blogGuides.js`, this log.

**Changes**
- `floor-tile-sizes-guide`: new `seoTitle` ("Floor Tile Sizes Chart: Inches, cm, mm and Feet" + ur), excerpt now mentions feet and 60x60 cm = about 24x24 in, new en/ur section "cm to inches and feet" (conversion table + how to convert + area per 60x60 tile, link to quantity calculator), `updated` 2026-12-11. Reason: 490 impressions, 0 clicks, queries like "60x60 tiles in inches", "size chart", "size in feet".
- `wall-plastering-guide`: Urdu `seoTitle` now leads with "پلستر کا کام" (Urdu page had 149 impressions at position 5, 0 clicks).
- Checked and left as is: kitchen service SEO title already targets "kitchen marble slab" (worktop supply not confirmed by owner, so no new claims); grouting guide already covers types and colours.

**Verification**
- `npx eslint src/data/blogGuides.js`: passed. `npm run build`: passed. Sitemap 152.
- `next start -p 3123`: 4 changed pages 200, titles correct, descriptions 142 to 151 chars, canonical correct, hreflang en/ur/x-default, JSON-LD parses, conversion table renders, no raw `[text](/path)`; calculator link 200.
- Conversions are arithmetic (1 in = 2.54 cm, 1 m² = 10.764 sq ft).
- Not verified: live site (not pushed; `origin/main` still has malware commit `4a39a77`), effect on CTR (check GSC in 3 to 4 weeks).

## 2026-12-09: Next.js security upgrade 16.4.3 -> 16.4.6

**Task:** Owner saw the Next.js "security version upgrade" prompt. Upgraded to the patched 16.4.x release instead of the suggested 16.5.1 (smaller change). Prompt's own command not used.

**Files changed:** `package.json` (`next`, `eslint-config-next` 16.4.3 -> 16.4.6, exact), `package-lock.json` (only next/@next/* and eslint-config-next entries), docs: `CLAUDE.md`, `AI_INSTRUCTIONS.md`, `docs/AI_CONTEXT/DEPENDENCIES.md`, `TESTING_AND_DEBUGGING.md`, this log.

**Verification**
- `npm audit --omit=dev`: 7 moderate advisories before, 0 after. package.json scripts unchanged (no `init`). `unrs-resolver` postinstall left unapproved.
- `npm run lint`: passed. `npm run build`: passed on Next 16.4.6, sitemap 152.
- `next start -p 3123`: all 152 sitemap URLs 200 with canonical, all JSON-LD parses; `/` 308 -> /en without cookie, 307 -> /ur with cookie; `/about` 308; old host 308 to nadeem-marble.vercel.app; unknown page 404; robots, image credits, room visualizer 200; `/api/contact` without env -> 503 not_configured (fallback intact).
- Not verified: live deploy (not pushed yet); Vercel had not deployed `b73ec58` at time of writing.

## 2026-12-09: Construction guides (boundary walls, plaster, cracks, elevation)

**Task:** Keyword research (Google autocomplete, gl=pk) and web research on boundary wall, plaster and elevation topics; add new construction guides with diagrams. Not committed.

**Files changed**
- `src/data/blogGuides.js`: 4 new guides (en + ur, 3 FAQs each): `boundary-wall-design-ideas-pakistan`, `plaster-ratio-and-thickness-guide`, `plaster-cracks-walls-and-ceiling`, `front-elevation-tiles-and-stone-design`. Cross-links added to `brickwork-and-plaster-cost-karachi` (boundary wall bullet) and `wall-plastering-guide` (one paragraph).
- `src/app/[locale]/blog/[slug]/page.js`: new `{ image, caption }` article block (figure + RegistryImage + figcaption).
- `src/data/images.js`: 5 illustration entries (`illoBoundaryWallStyles`, `illoBoundaryWallParts`, `illoPlasterLayers`, `illoPlasterCracks`, `illoFrontElevation`), en/ur alt, `credit: null`.
- `scripts/generate-construction-illustrations.mjs` (new) and `public/images/illustrations/*.webp` (5 new, 1600x900).
- Docs: `CLAUDE.md`, `docs/AI_CONTEXT/BUSINESS_LOGIC.md`, `FILE_REFERENCE.md`, `SEO_AND_PERFORMANCE.md`, `PROJECT_ARCHITECTURE.md`, `docs/SEO_OVERVIEW.md`, this log.

**Content decisions**
- No rates, no new area pages, no grey structure / waterproofing / structural claims. Cracks guide sends structural signs to an engineer. Plaster ratios and thickness given as ranges from cement makers' guidance (sources disagree), with "follow your engineer".
- Photos: Google Images not used (copyright). Unsplash internal API was blocked and Wikimedia Commons timed out from this PC, so covers are own illustrations or existing licensed photo `wallPlastering`.

**Verification**
- `npx eslint` on changed files: passed. `npm run build`: passed. Sitemap: 152 URLs (was 144).
- `next start -p 3123`: 6 guides x 2 locales all 200, one H1, titles 49 to 65 chars, descriptions <= 158, canonical correct, hreflang en/ur/x-default, JSON-LD parses, figures render, no raw `[text](/path)`; 110 internal links all 200; illustration file and `/image-credits` 200.
- Illustrations checked visually after generation (two fixed: crack lines outside panels, see-through wall).
- Not verified: live site (not pushed), how Urdu captions read to a native reviewer, search demand volumes (autocomplete shows phrasing only).

## 2026-12-09: Full project audit and documentation refresh

**Task:** Audit the whole project against `CLAUDE.md`, `AI_INSTRUCTIONS.md` and `docs/`; merge all rules into `CLAUDE.md`; fix outdated docs; start this log. No application code changed.

**Files changed**
- `CLAUDE.md`: now holds the full rule set (stack, where things are, conventions, commands, do-not-break, working rules, security, business facts, content/SEO rules, open items) instead of importing `AI_INSTRUCTIONS.md`. Added malware commit `4a39a77`, `.vscode/tasks.json` / `*.orc` indicators, work-log rule, owner-file list (`lead-generation/`), audit code nits.
- `AI_INSTRUCTIONS.md`: business scope incl. construction services, 124 area names, image/asset scripts, malware history (5 times, latest `4a39a77`), rules 16-17 (approval first, work log).
- `docs/AI_CONTEXT/README.md`: Last verified 2026-12-09 @ `9b3f3b4`; `lead-generation/` note; keep-current rule points to `CLAUDE.md` and this log.
- `docs/AI_CONTEXT/PROJECT_ARCHITECTURE.md`: added `room-visualizer` route, `roomVisualizer/`, `ProcessShowcase`/`processVisuals/`, build render modes.
- `docs/AI_CONTEXT/FILE_REFERENCE.md`: added `processShowcase.js`, `roomSamples.js`.
- `docs/AI_CONTEXT/SEO_AND_PERFORMANCE.md`: sitemap 124 -> 144 URLs with breakdown.
- `docs/AI_CONTEXT/TESTING_AND_DEBUGGING.md`: SecurityFatalError retry note; malware history updated.
- `docs/AI_CONTEXT/DEPENDENCIES.md`: next 16.4.3 advisory note.
- `docs/AI_CONTEXT/ENVIRONMENT_AND_DEPLOYMENT.md`: warning that attacker pushes also deploy.
- `README.md`: Web3Forms text replaced with the real EmailJS setup; removed `haroonmarble.com`; image/guide counts; owner checklist items already done marked/removed; pointers to AI docs and this log.
- `docs/SEO_OVERVIEW.md`: 15 services, 144 URLs, 124 areas, 26 guides (new construction/design rows), next-steps items updated.
- `docs/WORKLOG.md`: created.

**Verification**
- `npm run build`: passed (all routes prerendered; `/api/contact` dynamic). `npm run lint`: passed.
- Sitemap (`.next/server/app/sitemap.xml.body`): 144 URLs = 11 static + 15 services + 6 portfolio + 26 blog + 14 areas, × 2 locales.
- Counts checked in source: 15 services (all `verified: true`), 22 guides + 4 starter posts, 14 area pages, 124 area names, 6 projects, 41 stock images.
- Security: `git fetch` showed `origin/main` force-pushed to `4a39a77` (adds `init`, `node init &&` in package.json scripts, changes `eslint.config.mjs` and `.gitignore`). Local `main` `9b3f3b4` is clean. Not restored: owner approved docs only.
- Not verified: whether Vercel deployed `4a39a77` (GitHub status API returned 404 anonymously); live site not checked; pages not re-crawled on `next start` (no app code changed).
- Not changed (reported only): `package.json` name `haroon-marble`; home stat label "Tile and marble services" counts all 15 services.
