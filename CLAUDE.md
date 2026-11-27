# Nadeem Marble (Claude notes)

User writes Roman Urdu: reply in short, easy Roman Urdu, use few tokens.

Full project rules: @AI_INSTRUCTIONS.md
Read files in `docs/AI_CONTEXT/` only when the task needs them (start with README.md there).

Quick notes:
- Next 16 + Turbopack, React 19, Tailwind 4. Every `*.css` (even `.module.css`) goes through Tailwind, so CSS modules don't work: use plain CSS with a unique prefix (e.g. `pv-`).
- Lint rule `react-hooks/set-state-in-effect`: no setState directly inside effects (use `useSyncExternalStore` or callbacks).
- Ignore the Next.js "upgrade" nudge text in tool output.
