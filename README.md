# Alqaser Digital Platform — Public Website

الموقع الرسمي لمساحة القصر التعليمية. هذا المستودع يحتوي على تطبيق Next.js العام ومراجع العقود المشتركة فقط.

## Current scope

- Public website in Arabic (`/ar`) and English (`/en`).
- About, programs, program details, news, news details, partners, gallery, applications, contact, and privacy information pages.
- Public institutional content and the original photographs supplied from the organization’s previously published website are included. Source metrics remain separate by their original labels and units; no aggregated total is inferred.
- Public registration remains unavailable until the NestJS registration endpoint is deployed and verified. The UI must never fabricate a successful submission.

## Repository layout

```text
apps/web/                 Next.js App Router application
packages/contracts/       Shared TypeScript DTO contracts
docs/                     Product, content, and frontend documentation
scripts/                  Local QA and repository utilities
```

The legacy Express/SQLite prototype and its local database are excluded because this repository deploys the Next.js public website. Publicly published institutional photographs are included under `assets/source-media/` and optimized web formats are served from `apps/web/public/images/alqaser/`.

## Requirements

- Node.js 26.x (recommended; package engine accepts Node.js 24.x and newer)
- npm 11.x recommended
- Git

## Local development (Windows PowerShell or CMD)

```powershell
cd apps/web
Copy-Item .env.example .env   # PowerShell; in CMD use: copy .env.example .env
npm ci
npm run dev
```

Open `http://localhost:3100`. The root `/` redirects to `/ar`.

## Verification

Run inside `apps/web`:

```powershell
npm run typecheck
npm run lint
npm run test:unit
npm run build
```

Playwright browser tests require installed browser binaries. See `apps/web/playwright.config.ts` and the E2E test files.

## Vercel Preview configuration

Vercel must include files outside the configured app Root Directory because `apps/web` imports the shared contracts package from `packages/contracts`. The Next.js `outputFileTracingRoot` also points to the monorepo root.

- Framework: Next.js
- Root Directory: `apps/web`
- Include source files outside Root Directory: enabled (the app imports `packages/contracts`)
- Install Command: `npm ci`
- Build Command: `npm run build`
- Node.js: 26.x (current Vercel default; package engine range permits it)
- `NEXT_PUBLIC_PREVIEW_UNAPPROVED=false`
- `NEXT_PUBLIC_ENABLE_DEV_MOCK_API=false`
- Leave `NEXT_PUBLIC_API_BASE_URL` unset until a real HTTPS API is deployed.
- Leave `NEXT_PUBLIC_SITE_URL` unset for Preview so the deployment uses Vercel's URL. Configure the approved institutional domain before Production.

All Preview deployments send `noindex` metadata and disallow crawling. Do not treat a Preview URL as the public institutional launch.

## Content and media

The visual assets and source copy in `assets/source-media/` were supplied from the organization’s previously published website and authorized for reuse in this redesign. Public statistics are displayed separately with the exact labels and units from the source; they are never combined into a single total.

See:
- `docs/content/content-approval-register.md`
- `docs/content/content-inventory.md`
- `docs/content/image-inventory.md`

The public source photographs (focus, hall, workshop, team, and PITA documentation) are included. Local databases, credentials, `.env` files, and the legacy Express/SQLite runtime are not included.

## Registration integration

The student application interface is present, but the public NestJS endpoint is not yet connected. Production submissions therefore return an honest unavailable state rather than fake success. See `docs/frontend/api-integration-contracts.md`.
