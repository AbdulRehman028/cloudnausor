# CloudNausor project instructions

- This is the standalone CloudNausor application. Keep all imports, configuration and assets inside this repository; do not reference the original monorepo.
- Keep business content in `src/content`. Use CloudNausor's supplied logo and night-navy, sky-blue and white identity (see `docs/DESIGN_SYSTEM.md`), accessible controls and reduced-motion fallbacks.
- Do not publish another company's application here. Footer ecosystem links are external links only.
- Use strict TypeScript, semantic HTML, visible keyboard focus and reduced-motion fallbacks.
- Do not invent customers, statistics, certifications, addresses, product URLs or legal policies.
- Validate external input on the server. Keep secrets in server environment variables.
- Run `pnpm check:boundary`, `pnpm lint`, `pnpm typecheck`, `pnpm test` and `pnpm build`; exercise browser journeys for UI changes. Browser tests use port 3502 by default and must not interfere with user-owned previews.
- Update documentation when behavior changes. Report deployment requirements honestly.
- Read relevant guides in `node_modules/next/dist/docs/` before changing Next.js conventions or configuration; this project's pinned Next.js version may differ from prior versions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
