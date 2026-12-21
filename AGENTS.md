# Repository Guide (`govardhan-portfolio`)

Personal portfolio site built with Next.js `16.4.6` (App Router), React `19.3.1`, TypeScript `5`, Tailwind CSS v4, and shadcn/ui (`base-maia` style over `@base-ui/react`).

## Project Overview & Key Directories

- `app/` — App Router entry (`layout.tsx`, `page.tsx`, `globals.css`, `favicon.ico`) and self-hosted variable fonts in `app/fonts/` (`Plus Jakarta Sans`, `JetBrains Mono`).
- `components/` — Top-level UI shell (`navbar.tsx`, `theme-provider.tsx`).
- `components/sections/` — Landing page sections (`hero.tsx`, `problem-statement.tsx`, `services.tsx`, `how-i-work.tsx`, `selected-work.tsx`, `about.tsx`, `faq.tsx`, `contact.tsx`).
- `components/common/` — Shared visual/interactive elements (`cta-button.tsx`, `hero-background.tsx`, `IsometricCubes.tsx`, `PerspectiveGrid.tsx`, `process-circle.tsx`, `process-steps.tsx`).
- `components/ui/` — shadcn/ui primitives (`badge.tsx`, `button.tsx`), `animated-theme-toggler.tsx`, and `footer.tsx`.
- `lib/` — Centralized portfolio content and options (`constants.ts`), shared TypeScript types (`types.ts`), and class-name helper (`utils.ts`).
- `hooks/` — Custom React hooks (currently empty; contains `.gitkeep`).
- `public/` — Static assets (currently `hero_background.webp`).

## Verified Commands

Package manager: `npm` (`package-lock.json` is committed).

- **Install dependencies:** `npm install`
- **Development server:** `npm run dev` (`next dev`)
- **Production build:** `npm run build` (`next build`)
- **Start production server:** `npm run start` (`next start`)
- **Lint:** `npm run lint` (`eslint` via `eslint.config.mjs`)
- **Format:** `npm run format` (`prettier --write "**/*.{ts,tsx}"`)
- **Typecheck:** `npm run typecheck` (`tsc --noEmit`)
- **Add shadcn/ui components:** `npx shadcn@latest add <component>` (configured in `components.json` with `@magicui` registry)
- **Test:** **TODO** — No test runner or `test` script is configured in `package.json`.

## Coding Conventions, Naming Patterns & Error Handling

- **TypeScript & Imports:** `strict: true` (`tsconfig.json`). Use the `@/*` path alias (`@/components`, `@/components/ui`, `@/lib`, `@/hooks`).
- **Formatting (`.prettierrc`):** No semicolons, double quotes, 2-space indent, ES5 trailing commas, 80-column print width, LF line endings, and `prettier-plugin-tailwindcss` targeting `app/globals.css` with `cn` and `cva`.
- **Linting (`eslint.config.mjs`):** Uses `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`.
- **RSC vs. Client Components:** Components default to Server Components (`rsc: true` in `components.json`). Add `"use client"` only when using React hooks, browser APIs, GSAP (`@/lib/gsap`), or `@stepperize/react`. For animated static markup, keep the markup a Server Component and wrap it in a thin client motion shell (e.g. `cube-float.tsx`, `scroll-word-reveal.tsx`, `process-timeline.tsx`) or use the `data-split` / `data-reveal` / `data-rule` / `data-drift` attributes handled by `hooks/use-page-motion.ts`.
- **Naming Patterns:**
  - Files in `app/`, `components/`, and `lib/` predominantly use `kebab-case` (`problem-statement.tsx`, `cta-button.tsx`); two existing files in `components/common/` use `PascalCase` (`IsometricCubes.tsx`, `PerspectiveGrid.tsx`).
  - Components are `PascalCase` (typically `export default function`).
  - Types live in `lib/types.ts` as `PascalCase` `type` aliases; portfolio data/copy belongs in `lib/constants.ts`.
- **Styling:** Tailwind CSS v4 tokens are defined in `app/globals.css`; merge class names with `cn` from `@/lib/utils`.
- **Error Handling:** Browser-only APIs degrade gracefully using local `try/catch` or `.catch(() => {})` (e.g., clipboard writes in `components/sections/contact.tsx`, View Transitions in `components/ui/animated-theme-toggler.tsx`). **TODO:** Define API/error-boundary conventions (`error.tsx`, route handlers) if backend endpoints are added.

## Boundaries & Do-Not-Touch Areas

- **Next.js Agent Rules Block:** Keep `<!-- BEGIN:nextjs-agent-rules -->` through `<!-- END:nextjs-agent-rules -->` intact in `AGENTS.md` if present; `next dev` generates it automatically.
- **Generated / Ignored Artifacts:** Do not manually edit `.next/`, `out/`, `build/`, `node_modules/`, `next-env.d.ts`, `tsconfig.tsbuildinfo`, or `package-lock.json`.
- **Font Licenses:** Keep `app/fonts/PlusJakartaSans-OFL.txt` and `app/fonts/JetBrainsMono-OFL.txt` alongside the font files.
- **Secrets & Env Files:** `.env*` and `*.pem` are gitignored (`.gitignore`). Never commit credentials or environment files (**TODO:** document required env vars if any are introduced).
- **Migrations / Database:** None in this repository (**TODO:** add boundary rules if a database is introduced).

## Verification Before Finishing a Task

1. Run `npm run typecheck` and confirm zero TypeScript errors.
2. Run `npm run lint` and confirm zero ESLint errors/warnings.
3. Run `npm run format` (or ensure `.ts`/`.tsx` changes conform to `.prettierrc`).
4. Run `npm run build` when modifying pages, layouts, routing, assets, or Next.js configuration.
5. **TODO:** Run automated unit/E2E tests once a test suite is added.
