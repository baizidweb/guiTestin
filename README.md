# GUI Testin

A clean, JavaScript-first Next.js application starter using the App Router and Tailwind CSS.

## Requirements

- Node.js 20.9 or later (Node.js 22 recommended)
- npm

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint

## Structure

```text
app/
  (store)/
  api/health/
  globals.css
  layout.js
  not-found.js
components/
  layout/
  ui/
public/
  icons/
  images/
```

## Environment

Copy `.env.example` to `.env.local` and add local environment variables when needed.

## Notes

- JavaScript only; no TypeScript setup.
- Next.js App Router.
- Tailwind CSS v4.
- The `@/*` alias points to the repository root.
- No database, authentication, or business-specific logic has been added.
