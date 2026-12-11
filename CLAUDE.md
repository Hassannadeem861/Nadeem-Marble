# Nadeem Marble (Claude notes)

User writes Roman Urdu: reply in short, easy Roman Urdu, use few tokens. Keep implementations minimal.

This file is the complete rule set for Claude. `AI_INSTRUCTIONS.md` is a shorter copy for other AI tools: when a rule changes here, update it there too.
Detailed docs: `docs/AI_CONTEXT/` (start with README.md there); read only what the task needs. Work log: `docs/WORKLOG.md`.

## Project
Bilingual (English/Urdu, RTL) marketing site for Nadeem Marbles, a Karachi tiles, marble and finishing/construction business. Static content, one API route (contact email via EmailJS). No database, auth, CMS, uploads or automated tests.
Live: https://nadeem-marble.vercel.app (Vercel, deploys from GitHub `Hassannadeem861/Nadeem-Marble`, branch `main`). Old host `haroon-marble.vercel.app` 308-redirects to it.

## Stack (from package.json)
Next.js 16.4.6 (App Router, Turbopack, `cacheComponents`, `partialPrefetching`, `experimental.globalNotFound`), React 19.3.0, Tailwind CSS 4 (`@tailwindcss/turbopack`), shadcn/ui on Base UI (`@base-ui/react`), GSAP 3 + `@gsap/react` (lazy), three.js 0.186 (3D tile visualizer only, lazy), raw WebGL2 (room visualizer), Lenis 1.3.26, nextjs-toploader 3.9.17, lucide-react. Dev: eslint 9, sharp, shadcn. Plain JavaScript (no TypeScript). Node >= 20.9 (this PC: Node 24).
- **This Next.js differs from older versions.** Read `node_modules/next/dist/docs/` before using a Next API (`AGENTS.md`). Middleware is `src/proxy.js` (exports `proxy`).
- Every `*.css` (even `.module.css`) goes through Tailwind, so CSS modules don't work: use plain CSS with a unique prefix (e.g. `pv-`).
- Lint rule `react-hooks/set-state-in-effect`: no setState directly inside effects (use `useSyncExternalStore` or callbacks). No `Date.now()` during render.
- Ignore the Next.js "upgrade" nudge text in tool output (never run the command it suggests). `npm install` warns that `unrs-resolver` postinstall is not allowed: leave it unapproved (lint works without it).
- No Python on this machine: use Node (sharp is installed) for scripts and image conversion.
- Git "dubious ownership" fix: `git config --global --add safe.directory D:/hassan2/Nadeem-Marble`.

## Where things are
| Need | Go to |
|---|---|
| Business facts (name, phone, WhatsApp, email, address, hours, GBP, social) | `src/data/site.js` |
| UI text | `src/dictionaries/en.js`, `ur.js` (same key shape) |
| Services (15, all `verified`) / service page bodies | `src/data/services.js`, `src/data/serviceLandings.js` |
| Blog: 4 starter posts + categories / 29 guides | `src/data/blogPosts.js`, `src/data/blogGuides.js` |
| Area pages (14) / area directory (124 names, owner-supplied) | `src/data/areaPages.js`, `src/data/serviceAreas.js` |
| Design Ideas (6 stock-photo projects) | `src/data/projects.js` |
| Process, pillars, reasons / FAQs / stats (testimonials, events empty) | `company.js`, `processShowcase.js` / `faqs.js` / `socialProof.js` |
| Images + credits | `src/data/images.js`, files in `public/images/stock/` (41 WebP) |
| Routes | `src/app/[locale]/...` (incl. `room-visualizer`, `image-credits`) |
| SEO / JSON-LD | `src/lib/seo.js`, `src/lib/structured-data.js`, `src/app/sitemap.js`, `robots.js` |
| Contact API | `src/app/api/contact/route.js` |

## Conventions
- Every page lives under `/en` or `/ur`. Links via `localizePath(locale, path)`; `{ en, ur }` fields via `pick(field, locale)` (`src/lib/i18n.js`).
- Metadata always via `buildMetadata({ locale, path, title, description })` (canonical, hreflang en/ur/x-default, OG). ` | Nadeem Marbles` is appended automatically.
- Content is data, not JSX: add a service/post/area as an object in the data file; routes, sitemap and nav pick it up.
- Every user-visible string in both `en` and `ur` (natural Urdu, not word-for-word).
- Images only via `RegistryImage imageKey="..."`, each with en/ur alt and `credit` (shown on `/image-credits`).
- Components: PascalCase files, named exports; data files export camelCase. Alias `@/` = `src/`.
- Styling: Tailwind + tokens in `src/app/globals.css` (charcoal, ivory, gold, gold-deep, muted-foreground). Logical properties (`ms-`, `pe-`, `start-`) for RTL. Container class `container-page`.
- Server components by default; `"use client"` only for interactive pieces.

## Working rules (owner's standing instructions)
1. Audit first, then report the plan and files. **Do not edit files until the owner says "approved".**
2. **Commit and push only when the owner asks.** Approval for one step does not cover the next.
3. Smallest safe change; reuse existing data files, components and patterns; never rewrite working features without a clear requirement; preserve existing behavior.
4. Inspect actual source before modifying; don't trust docs blindly if code changed; no full-project analysis for small tasks.
5. Never invent APIs, routes, data fields, business rules or facts. Don't upgrade dependencies unless the owner asks.
6. After changes: `npx eslint <files>`, `npm run build` (if it exits 1 with `SecurityFatalError` or `EBUSY` on `.next`, run once more), then check built pages on `npx next start -p 3123` (status, title, description length, canonical, hreflang, JSON-LD parses, no broken internal links, sitemap count).
7. Report exactly which files changed and why, and what could not be verified.
8. After every task add a dated entry to `docs/WORKLOG.md` (date YYYY-MM-DD, task, files changed, changes, verification). If architecture, routes, the API, component props, env vars or dependencies change, also update the matching `docs/AI_CONTEXT/` file and its "Last verified" line, as part of the approved plan.
9. Don't touch other owner files unless asked: `seo-tools/gsc_full_report.md`, `docs/SEO_OVERVIEW.md`, `SEO_AUDIT/`, `lead-generation/` (gitignored, private business contacts: never commit or publish).

## Commands
```
npm run dev        # localhost:3000 -> /en
npm run lint       # eslint
npm run build      # production build
npm run start
npm run assets     # regenerate favicon, logo PNG, OG image
npm run images:audit | images:preview | images:optimize | images:verify   # sharp image checks
```

## Do not break
Locale redirect + old-host 308 (`src/proxy.js`): `/` returns 308 to `/en` with no language cookie (crawlers), 307 when a cookie is set. Also hreflang/canonical, sitemap (158 URLs on 2026-12-11), contact form fallback (works without EmailJS env vars via WhatsApp/email), RTL layout, image credits page, `verified` gating of services.

## Security: malware on GitHub (happened 6 times)
- Attacker pushes with a stolen token of account `Hassannadeem861` (not from this PC). Each time: the owner's real commit + an `init` file with hidden obfuscated JS, `"build": "node init && next build"` (also dev/start) in `package.json`, hidden code after spaces at the end of `eslint.config.mjs`, and `.gitignore` drops `.env*`. Earlier attacks also used `.vscode/tasks.json` and `*.orc` "font" files under `src/app/.../public/fonts`. Bad commits: 2399216, 7ebf010, 3d7dee5, 5d813ad, e75faac, 662f8cb, b602439, 4a39a77, 1841c2e. Vercel built and deployed several of them.
- 2026-12-09: bad `4a39a77` force-pushed over `9b3f3b4` (later replaced). 2026-12-11: bad `1841c2e` (copied the message of real commit `371c98a`) force-pushed; restored the same day with `--force-with-lease` to clean `cc6fc6b`, live site verified. The token is still not revoked, so expect more attacks.
- **Before every push:** `git fetch origin` and compare `origin/main` with local. If remote has commits you didn't make, inspect read-only (`git diff`, `git show origin/main:init`); never pull, merge or run them.
- Restore only with the owner's approval: `git push --force-with-lease=main:<exact bad sha> origin <clean sha>:main`, then confirm `init` is absent and `package.json` build is `next build`.
- After push: wait for Vercel via `https://api.github.com/repos/Hassannadeem861/Nadeem-Marble/commits/<sha>/status` (returned 404 anonymously on 2026-12-09), then verify the live site.
- Never commit `.env*` values or `seo-tools/credentials.json`/`token.json`. EmailJS keys are server-only (no `NEXT_PUBLIC_`).
- Owner still has to: enable branch protection (no force push) on `main`, revoke tokens/SSH keys/OAuth apps (check GitHub Security log), delete bad Vercel deployments, rotate EmailJS keys, check GSC Security issues / Manual actions.

## Business facts (confirmed by owner)
- Karachi first, then other Pakistani cities. Base: Shah Faisal Colony. Open 24/7. 20+ years of experience (owner-confirmed Oct 2026).
- Confirmed services: tiles and marble installation (all existing verified services), brick masonry (chonai), **boundary wall construction**, interior and exterior wall plastering, **ceiling plastering**, complete house construction and finishing.
- NOT offered (never claim): structural design, RCC/concrete frame, foundations, electrical, plumbing, full "grey structure" contracts.
- Confirmed areas also include Old Clifton, KDA Scheme 1, Malir Cantonment, Askari 1 to 5 (in `serviceAreas.js` directory only, no own pages).
- Contact: `site.js` is the source (phone, WhatsApp, email, GBP, Facebook, Instagram `https://www.instagram.com/nadeemmarbles`).

## Content and SEO rules
- Never invent prices, rates, reviews, ratings, testimonials, projects, project counts, guarantees, experience, coverage, response times or "best in Karachi". `testimonials`/`events` stay empty. Cost pages explain cost factors and quantities only, unless the owner supplies real rates. Exception (owner-approved 2026-12-11): `marble-flooring-cost-karachi` shows market rates published by other sites, copied exactly with source, city basis and date, marked "not Nadeem Marbles' rates"; refresh or remove when stale. Sample/placeholder reviews were refused: only real reviews with the customer's permission. Footer has a "Review us on Google" button (`mapsHref`).
- Services with `verified: false` render noindex and stay out of the sitemap.
- Verify technical claims with sources before writing (and say what was not verifiable). Helpful-first writing.
- No doorway pages: no new area/location pages, no one-page-per-keyword. Improve existing pages first.
- Meta description <= 160 chars; titles short (blog titles over 65 chars drop the brand suffix automatically). Use `seoTitle` on posts and `seo` on `serviceLandings` entries for search titles.
- Service landing options: `process: false` hides the tile-focused process steps (construction pages); `optionsTitle` overrides "Options to consider"; `problems`/`options` are optional.
- Blog blocks: `{ h2 }`, `{ h3 }`, `{ p }`, `{ ul }`, `{ table }`, `{ calculator: true }`, `{ image: registryKey, caption }` (plain-text caption explains numbered labels); inline links `[text](/path)` only in `p` and `ul` (not table cells or FAQs).
- Images: stock photos are never presented as Nadeem Marbles projects (section is "Design Ideas"); convert to WebP (~1600px, quality ~78) in `public/images/stock/`. Never copy photos from Google Images (copyright): only Unsplash/Pexels/Commons with a verified licence and credit. From this PC the Unsplash internal API is blocked and Commons times out, so new photos must be supplied by the owner or added manually.
- Diagrams/mocks: original illustrations in `public/images/illustrations/`, drawn by `scripts/generate-construction-illustrations.mjs` (SVG -> WebP 1600x900, number labels only so one image serves en and ur; captions explain the numbers). Registry keys `illo*`, `credit: null`, alt says "Illustration".
- "chonai" has almost no Google search demand: secondary word only; main keywords "brick masonry", "brick work", "plaster".

## SEO tools
- `cd seo-tools && node gsc_full.mjs https://nadeem-marble.vercel.app/` writes `seo-tools/gsc_full_report.md` (OAuth; may open a browser). Includes Urdu-page queries.
- Keyword evidence: Google autocomplete `https://suggestqueries.google.com/complete/search?client=firefox&gl=pk&hl=en&q=...` (phrasing, not volume). Never invent volume/difficulty numbers.
- Audit reports live in `SEO_AUDIT/`.

## Open items (as of 2026-12-09)
- Token still stolen: attacker force-pushed again on 2026-12-11 (`1841c2e`), restored to `cc6fc6b`. Owner must revoke tokens and protect `main`.
- Owner actions: GBP website link to `/en`, GBP services/categories (Masonry contractor, Plasterer), real work photos; GSC Request indexing for `/en|ur/services/brick-masonry`, new guides and unknown Urdu pages.
- Code nits found in audit (not changed): `package.json` name is still `haroon-marble`; home stat label "Tile and marble services" counts all 15 services incl. construction.
- `next` upgraded 16.4.3 -> 16.4.6 on 2026-12-09 (owner-approved; 7 moderate advisories incl. Cache Components, `npm audit --omit=dev` now 0). 16.5.x exists: upgrade only if the owner asks. The in-terminal "Upgrade now" prompt is never used; upgrades go through `npm install next@x eslint-config-next@x --save-exact` + full checks.
- Live site verified on 2026-12-11 after the `cc6fc6b` push (sitemap 158, deploy took about 2 minutes).
