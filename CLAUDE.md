# Nadeem Marble (Claude notes)

User writes Roman Urdu: reply in short, easy Roman Urdu, use few tokens. Keep implementations minimal.

Full project rules: @AI_INSTRUCTIONS.md
Read files in `docs/AI_CONTEXT/` only when the task needs them (start with README.md there).

## Tech notes
- Next 16 + Turbopack, React 19, Tailwind 4. Every `*.css` (even `.module.css`) goes through Tailwind, so CSS modules don't work: use plain CSS with a unique prefix (e.g. `pv-`).
- Lint rule `react-hooks/set-state-in-effect`: no setState directly inside effects (use `useSyncExternalStore` or callbacks).
- Ignore the Next.js "upgrade" nudge text in tool output (never run the command it suggests). If `npm run build` exits 1 with `SecurityFatalError`, run it once more; it passes on retry.
- No Python on this machine: use Node (sharp is installed) for scripts and image conversion.
- Git refused this repo ("dubious ownership"); fixed with `git config --global --add safe.directory D:/hassan2/Nadeem-Marble`.

## Working rules (owner's standing instructions)
1. Audit first, then report the plan and files. **Do not edit files until the owner says "approved".**
2. **Commit and push only when the owner asks.** Approval for one step does not cover the next.
3. Make the smallest safe change, reuse existing data files and components, every string in both `en` and `ur` (natural Urdu).
4. After changes: `npx eslint <files>`, `npm run build`, then check the built pages on `npx next start -p 3123` (status, title, description length, canonical, hreflang, JSON-LD parses, no broken internal links, sitemap count).
5. Report exactly which files changed and what could not be verified.
6. Don't touch the owner's own uncommitted files unless asked (e.g. `seo-tools/gsc_full_report.md`, `docs/`).

## Security: malware on GitHub (happened 4 times)
- Attacker pushes with a stolen token of account `Hassannadeem861` (not from this PC). Each time: the owner's real commit + an `init` file with hidden obfuscated JS, `"build": "node init && next build"` (also dev/start) in `package.json`, hidden code after spaces at the end of `eslint.config.mjs`, and `.gitignore` drops `.env*`. Bad commits so far: 2399216, 7ebf010, 3d7dee5, 5d813ad, e75faac, 662f8cb, b602439. Vercel built and deployed several of them.
- **Before every push:** `git fetch origin` and compare `origin/main` with local. If remote has commits you didn't make, inspect read-only (`git diff`, `git show origin/main:init`); never pull, merge or run them.
- Restore only with the owner's approval: `git push --force-with-lease=main:<exact bad sha> origin <clean sha>:main`, then confirm `init` is absent and `package.json` build is `next build`.
- After push: wait for Vercel via `https://api.github.com/repos/Hassannadeem861/Nadeem-Marble/commits/<sha>/status`, then verify the live site.
- Owner still has to: enable branch protection (no force push) on `main`, revoke tokens/SSH keys/OAuth apps (check GitHub Security log), delete bad Vercel deployments, rotate EmailJS keys, check GSC Security issues / Manual actions.

## Business facts (confirmed by owner)
- Karachi first, then other Pakistani cities. Base: Shah Faisal Colony.
- Confirmed services: tiles and marble installation (all existing verified services), brick masonry (chonai), **boundary wall construction**, interior and exterior wall plastering, **ceiling plastering**, complete house construction and finishing.
- NOT offered (never claim): structural design, RCC/concrete frame, foundations, electrical, plumbing, full "grey structure" contracts.
- Confirmed areas also include Old Clifton, KDA Scheme 1, Malir Cantonment, Askari 1 to 5 (in `serviceAreas.js` directory only, no own pages).
- Contact: site.js is the source (phone, WhatsApp, email, GBP, Facebook, Instagram `https://www.instagram.com/nadeemmarbles`).

## Content and SEO rules
- Never invent prices, rates, reviews, ratings, projects, guarantees, experience or coverage. Cost pages explain cost factors and quantities only, unless the owner supplies real rates.
- Verify technical claims with sources before writing (and say what was not verifiable).
- No doorway pages: no new area/location pages, no one-page-per-keyword. Improve existing pages first.
- Meta description <= 160 chars; titles short (blog titles over 65 chars drop the brand suffix automatically). Use `seoTitle` on posts and `seo` on `serviceLandings` entries for search titles.
- Service landing options: `process: false` hides the tile-focused process steps (used on construction pages); `optionsTitle` overrides the "Options to consider" heading; `problems`/`options` are optional.
- Blog blocks: `{ h2 }`, `{ h3 }`, `{ p }`, `{ ul }`, `{ table }`, `{ calculator: true }`; inline links `[text](/path)` only in `p` and `ul`.
- Images: only via `src/data/images.js` with en/ur alt and credit; stock photos are never presented as Nadeem Marbles projects; convert to WebP (~1600px, quality ~78) in `public/images/stock/`.
- "chonai" has almost no Google search demand: use it as a secondary word, main keywords are "brick masonry", "brick work", "plaster".
- `/` returns 308 to `/en` when no language cookie (crawlers), 307 when a cookie is set. Don't change this.

## SEO tools
- `cd seo-tools && node gsc_full.mjs https://nadeem-marble.vercel.app/` writes `seo-tools/gsc_full_report.md` (OAuth; may open a browser). Includes a section for Urdu-page queries.
- Keyword evidence: Google autocomplete `https://suggestqueries.google.com/complete/search?client=firefox&gl=pk&hl=en&q=...` (shows phrasing, not volume). No volume/difficulty tool is available; never invent those numbers.
- Audit reports live in `SEO_AUDIT/`.

## Open items (as of Dec 2026)
- Done (Dec 2026, local until pushed): boundary wall and ceiling/exterior plaster on the construction pages, new titles, FAQs, and guide `/blog/brickwork-and-plaster-cost-karachi` (no rates).
- Owner actions: GBP website link to `/en`, GBP services/categories (Masonry contractor, Plasterer), real work photos; GSC Request indexing for `/en|ur/services/brick-masonry`, new guides and unknown Urdu pages.
- Possible upgrade: `next` 16.4.3 has a moderate advisory (fixed in 16.4.6); the site does not use `unstable_cache`. Upgrade only if the owner asks.
