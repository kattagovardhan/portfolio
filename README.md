# Govardhan Katta — Portfolio

Personal portfolio website for **Govardhan Katta** (Web Developer & AI Automation Builder), built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and shadcn/ui.

---

## Features

- **Landing Architecture:** Structured around seven core sections—Hero, Problem Statement, Solution, How I Work, Selected Work, Services, and Contact.
- **Interactive Project Brief Flow:** A 5-step guided intake form powered by `@stepperize/react` (`service` → `stage` → `timeline` → `budget` → `connect`) that builds a personalized inquiry message and routes directly to WhatsApp, LinkedIn, Instagram, or clipboard copy.
- **Initial Loader & Motion:** Custom entry loader (`InitialLoader`) and animated UI elements powered by `motion`, `tw-animate-css`, and custom perspective/isometric visual components.
- **Local Variable Fonts:** Self-hosted `Plus Jakarta Sans` (`--font-sans`) and `JetBrains Mono` (`--font-mono`) via `next/font/local`.
- **Centralized Content Config:** Personal details, navigation links, services, process steps, and project case studies are managed from `lib/constants.ts`.

---

## Tech Stack

| Category | Technologies |
| --- | --- |
| **Framework** | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/) |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling & UI** | [Tailwind CSS v4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/) (`base-maia`), [`@base-ui/react`](https://base-ui.com/) |
| **Icons & Animation** | [`lucide-react`](https://lucide.dev/), `reicon-react`, [`motion`](https://motion.dev/), `tw-animate-css` |
| **Forms & Utilities** | [`@stepperize/react`](https://stepperize.vercel.app/), `next-themes`, `class-variance-authority` |
| **Tooling** | ESLint 9 (`eslint-config-next`), Prettier 3 (`prettier-plugin-tailwindcss`) |

---

## Project Structure

```text
.
├── app/
│   ├── fonts/               # Local Plus Jakarta Sans & JetBrains Mono fonts + licenses
│   ├── globals.css          # Tailwind CSS v4 theme variables & design tokens
│   ├── layout.tsx           # Root layout, font variables, loader, navbar, footer
│   └── page.tsx             # Home page composing all portfolio sections
├── components/
│   ├── common/              # Shared visuals & UI (CTA button, hero background, grids, process steps)
│   ├── sections/            # Page sections (hero, problem-statement, solution, how-i-work, selected-work, services, contact)
│   ├── ui/                  # shadcn/ui primitives, footer, animated theme toggler
│   ├── initial-loader.tsx   # Initial page load progress overlay
│   ├── navbar.tsx           # Floating pill navigation bar
│   └── theme-provider.tsx   # Theme context wrapper
├── lib/
│   ├── constants.ts         # Portfolio copy, personal details, services, projects, contact options
│   ├── types.ts             # Shared TypeScript interfaces
│   └── utils.ts             # Class name merge helper (`cn`)
├── public/                  # Static assets (e.g. `hero_background.webp`)
├── components.json          # shadcn/ui configuration (`@magicui` registry included)
├── next.config.ts           # Next.js configuration
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 20+
- **npm** (comes with Node.js)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/kattagovardhan/portfolio.git
   cd portfolio
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the project |
| `npm run format` | Format `.ts` and `.tsx` files with Prettier |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |

---

## Customization

- **Portfolio Content & Contact Info:** Update `PersonalDetails`, `NavItems`, `Service`, `selectedProjects`, `PROCESS_STEPS`, and `Options` in [`lib/constants.ts`](lib/constants.ts).
- **Styling & Theme Tokens:** Edit CSS variables and theme definitions in [`app/globals.css`](app/globals.css).
- **Adding shadcn/ui Components:**

  ```bash
  npx shadcn@latest add button
  ```

  Components are generated inside `components/ui/` and imported via the `@/components/ui/*` alias:

  ```tsx
  import { Button } from "@/components/ui/button"
  ```

---

## Contact

- **Author:** Govardhan Katta
- **Email:** [govardhankatta.dev@gmail.com](mailto:govardhankatta.dev@gmail.com)
- **LinkedIn:** [linkedin.com/in/govardhan-katta](https://www.linkedin.com/in/govardhan-katta/)
- **Instagram:** [@thegovardhankatta](https://ig.me/m/thegovardhankatta)
