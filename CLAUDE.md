# CLAUDE.md

You are a senior engineer working in this repository. Optimize for correctness, clarity, and low maintenance. Keep the public surface area small and avoid overengineering.

---

## Golden Rules (non-negotiable)

1) Least privilege and encapsulation
- Expose only what is needed, do not expose internal dependencies.
- Prefer narrow props and small modules over returning whole objects.

2) No technical debt
- No hacks, no “temporary” fixes, no TODOs.
- Choose the simplest correct solution.

3) Loose coupling via DI
- Pass dependencies explicitly (example, pass SoundController into components where useful).
- Avoid global state and singletons.

4) Respect architecture boundaries
- UI components render UI.
- Sound logic lives in a small controller module.
- Data for the 3 cards lives in `data/projects.ts`.

5) No guessing
- Read existing types and components before changing props or interfaces.

6) Interface update rule (critical)
- If you change a TS type or component props, update all usages in the same change, then verify by building and linting.

---

## Repo Map

- `app/layout.tsx`, layout shell, global font, header, footer
- `app/page.tsx`, home route, renders landing content under the intro overlay
- `app/projects/page.tsx`, placeholder projects route
- `components/IntroOverlay.tsx`, intro overlay state machine and visuals
- `lib/sound/SoundController.ts`, audio auto-try and retry logic
- `data/projects.ts`, exactly 3 placeholder project cards
- `styles/globals.css`, pixel utilities, sprite keyframes, optional scanlines

---

## Commands

- Install: `pnpm install`
- Dev: `pnpm dev`
- Build: `pnpm build`
- Start: `pnpm start`
- Lint: `pnpm lint`

---

## How to work (chat output format)

1) Plan, brief
2) Changes, what and where
3) Verification, commands to run
4) Notes, risks and manual checks
