# Floren Design

Premium floral event design studio website.

Phase 1 establishes the frontend foundation only. Visual pages will be implemented later from the finalized Pencil designs in `floren-design.pen`.

## Stack

- React + TypeScript + Vite
- Material UI (MUI) + Emotion
- React Router
- i18next (Persian RTL / English LTR)
- TanStack Query
- Lucide React
- pnpm

## Requirements

- Node.js 20.11+ (Node 22+ recommended)
- pnpm 10+

> Tooling is pinned for compatibility with Node 20.11 (`vite@6`, `eslint@9`, `typescript@5.8`). Newer majors (Vite 8 / ESLint 10 / TS 7) require Node APIs such as `util.styleText`.

## Setup

```bash
pnpm install
cp .env.example .env
pnpm dev
```

App runs at `http://localhost:5173`.

## Scripts

| Script | Description |
| --- | --- |
| `pnpm dev` | Start development server |
| `pnpm build` | Typecheck + production build |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Run ESLint |
| `pnpm typecheck` | Run TypeScript checks |
| `pnpm format` | Format with Prettier |

## Architecture

```
src/
  app/          # providers, router, theme, config
  components/   # shared UI foundations
  features/     # route-level feature modules
  layouts/      # MainLayout shell
  i18n/         # FA / EN translations
  hooks/        # language, theme, SEO helpers
  styles/       # reset + CSS variables
```

Path alias: `@/` → `src/`

## Internationalization

- Default language: Persian (`fa`), RTL
- English (`en`), LTR
- Preference persisted in `localStorage`
- Emotion RTL cache + MUI `direction` switch together

Language / theme switcher foundations live in the structural header for verification. Final nav/footer UI comes from Pencil later.

## Theme

Brand tokens mirror Pencil variables:

- Olive deep / olive / olive soft
- Ivory / warm ivory / cream
- Peach / blush / mist
- Display: Cormorant Garamond (EN) / Vazirmatn (FA)
- Body: Jost (EN) / Vazirmatn (FA)

Light and dark themes are both brand-aware.

## Routes

- `/`
- `/portfolio`
- `/portfolio/:slug`
- `/services`
- `/about`
- `/contact`

Current pages are temporary scaffolding placeholders only.

## Design source of truth

Do not redesign in code first. Implement from:

- `design/floren-design.pen`
- Frames such as Home, Portfolio, Services, About, Contact (EN + FA)
- Library components: Nav, Footer, CTA
- Source images live under `design/` (generated assets + `design/FLOREN/`)
