# Clínica Veterinária Dr. Vieira Lopes

A single-page veterinary clinic landing page built on the React Router 7 starter template (`template/`). Imagery and copy come from extracted mockup assets and crawled pages — see `plan.md` § Assets and § Copy and content data. The project root ships with `design.md`, `theme.md`, `plan.md`, `AGENTS.md`, the original `mockup.png` image, and extracted assets under `public/images/` — consult these instead of re-fetching from upstream.

## Project structure

- `app/` — all application source code (routes, components, sections, data, styles).
- `app/routes.ts` — explicit route registry. Currently: `[index("routes/home.tsx")]`.
- `app/routes/` — route components. Currently: `home.tsx`.
- `app/root.tsx` — HTML shell (`<html>`, `<head>`, `<body>`, exported `Layout`, `ErrorBoundary`).
- `app/app.css` — Tailwind v4 `@import "tailwindcss"` + `@theme { ... }` design tokens.
- `public/` — static assets served at site root. `public/images/` holds mockup-extracted imagery and `public/images/icons/` holds per-icon SVGs.

Project-specific additions are listed in `plan.md` § Folder layout — do not duplicate them here.

## Setup commands

```bash
npm install
npm run dev        # Vite dev server with HMR
npm run build      # Production build → ./build/
npm run start      # Serve production build
npm run typecheck  # Regenerate route types + tsc
```

There is no `npm run lint` and no test runner in this template. If you need either, propose adding it in a separate PR — do not bolt it onto an unrelated change.

## Code style

- Function components only (`const Foo = () => <div />`). No class components.
- TypeScript strict — no `any`, use proper generics and type narrowing.
- File naming: `kebab-case.tsx` for components/sections, `kebab-case.ts` for data/lib/types.
- Import order: React → external packages → `~/...` (alias) → relative.
- Use the `~/*` path alias (resolves to `./app/*`) for all intra-project imports. Never use `../../`.
- Tailwind class ordering: layout → spacing → typography → color → state.

## Styling and design tokens

All design tokens live in `app/app.css` inside `@theme { ... }`. Update tokens centrally there — never inline raw hex, font-family, or border-radius values in JSX.

Reference `plan.md` § Design tokens for the current token set. `theme.md` at the project root is the upstream extraction those tokens were derived from — re-run theme extraction against the source app rather than guessing new colors when the design changes.

## Routes

`app/routes.ts` is the explicit route registry. New routes require BOTH a registry entry in that file AND a corresponding file under `app/routes/`. There is no filename-based routing.

Currently: one index route rendering all page sections. See `plan.md` § Build steps for what each section renders.

## Assets

`public/images/` holds extracted mockup assets that ship with the project. `public/images/icons/` holds per-icon SVGs split from the icon contact sheet. Canonical paths and section mapping live in `plan.md` § Assets. Reference them as `/images/<file>` or `/images/icons/<file>` in JSX. Never reference an upstream URL — the binaries are already on disk.

## Testing

No test framework is configured in this template. Acceptance criteria are: `npm run typecheck` clean and the manual checklist in `plan.md` § Verification.

## Accessibility

Non-negotiables: alt text on every `<img>`, heading order (`h1` → `h2` → `h3`, no skipped levels), landmark regions (`<header>`, `<main>`, `<footer>`, `<nav>`), visible `:focus-visible` outlines, WCAG AA contrast ratios (4.5:1 body, 3:1 large text). See `plan.md` § Accessibility for specifics. Fail your own task if any of these regress.

## Pull request guidelines

- Title format: `feat(<area>): ...` / `fix(<area>): ...` where `<area>` is one of: `header`, `hero`, `services`, `team`, `footer`, `contact`, `tokens`, `a11y`.
- Required PR body: what changed, before/after screenshots for any visual change, a11y check note, output of `npm run typecheck`.
- Do NOT require lint output (no lint script exists).

## Things not to do

- Don't run `npm create vite@latest`, `npx create-react-app`, or any other scaffolder. The project starts from a copy of `template/`.
- Don't create `tailwind.config.ts`, `tailwind.config.js`, or `postcss.config.js`. Tailwind v4 with the Vite plugin reads tokens from `@theme`.
- Don't put files under `src/`. This template uses `app/`.
- Don't add `index.html`. React Router framework mode owns the document via `app/root.tsx`.
- Don't switch the stack to Next.js, Remix-classic, or plain Vite. The stack is fixed.
- Don't propose a linter/formatter setup inside the build plan; mention it only as an optional separate follow-up.
- Don't introduce a UI library without updating `plan.md` § Stack first.
- Don't hardcode copy that has a home in `app/data/` (see `plan.md` § Copy and content data).
- Don't commit secrets or `.env` files.

## When you're stuck

Re-read `plan.md` § Build steps for the area being worked on. Ask the human before adding dependencies or breaking design tokens.