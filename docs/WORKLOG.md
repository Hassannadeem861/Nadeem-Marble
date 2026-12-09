# Work log

One entry per task, newest first. Format: date (YYYY-MM-DD), task, files changed, changes, verification. Add an entry after every task.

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
