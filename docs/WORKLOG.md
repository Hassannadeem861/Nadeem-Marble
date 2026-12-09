# Work log

One entry per task, newest first. Format: date (YYYY-MM-DD), task, files changed, changes, verification. Add an entry after every task.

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
