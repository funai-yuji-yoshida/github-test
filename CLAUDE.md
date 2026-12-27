# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start Vite dev server with HMR
npm run build     # Production build (output: dist/)
npm run preview   # Preview production build locally
npm run lint      # Run oxlint (not eslint)
```

## Architecture

Single-page React 19 memo app built with Vite 8. No TypeScript, no router, no backend.

- `src/App.jsx` — the entire app: form + memo list with CRUD, all in one component
- Data persists to `localStorage` under key `"memos"`
- Each memo: `{ id, title, content, createdAt, updatedAt }` — IDs via `crypto.randomUUID()`
- UI text is Japanese

## Stack / Tooling

- **React 19** (JSX, not TSX)
- **Vite 8** with `@vitejs/plugin-react`
- **oxlint** for linting (configured in `.oxlintrc.json` — react hooks + react/only-export-components rules)
- No test framework is configured
- Package manager: **npm** (lockfile is `package-lock.json`)
