# Alqaser Public Website — Readiness Report

**Release candidate:** `@alqaser/web` 0.2.1  
**Report date:** 2026-12-28  
**Target:** Public GitHub repository + Vercel Preview (not Production)

## Executive summary

The public website source has been refreshed to use the original Alqaser logo, five previously published institutional photographs, source-derived text, the four separate published impact indicators, partner references, contact details, and the 100-hour historical program entry. The new design direction uses the institution's blue/cyan mark, architectural navy, warm neutral surfaces, Arabic-first typography, and an editorial documentary-photo layout.

The source tree is clean of local databases, `.env` files, `node_modules`, `.next`, and local browser captures. Public source JPEGs are kept in `assets/source-media/`; optimized WebP files are served from `apps/web/public/images/alqaser/`.

## Content and product behavior

- Arabic routes use `/ar`; English routes use `/en`; `dir` and language are server-rendered.
- The public impact figures remain separate and retain the original labels/units. No total is computed.
- The published 100-hour programme is shown as a historical programme record with registration closed.
- Partner references are described as appearing in the previously published institutional materials; no new or current agreement is invented.
- News/event content remains empty until actual source items are supplied.
- Registration does not fabricate success while the real HTTPS registration API is unavailable.
- The privacy information page remains clearly marked as being prepared and is `noindex` until the institution supplies an approved policy.
- Vercel Preview page metadata now sets `noindex`; `robots.txt` disallows crawling outside Production.

## Verified checks

| Check | Result | Evidence |
|---|---|---|
| ESLint | PASS | `npm run lint` exit code 0 |
| Unit tests | PASS — 7/7 | `npm run test:unit` |
| TypeScript compiler | PASS | `npx tsc --noEmit --pretty false` exit code 0 |
| Registered optimized image paths | PASS — 6 unique paths, 0 missing | Scripted filesystem check |
| Optimized media delivery size | PASS — 841,168 bytes across 8 public files | Filesystem size check |
| Public source media inventory | PASS | `docs/content/image-inventory.md` |
| Public metric separation | PASS | Regression test |
| Application endpoint no-fake-success rule | PASS | Regression test |
| Preview robots/noindex source policy | PASS | Regression test and source inspection |

## Blocked or not yet verified

| Check | Status | Explanation |
|---|---|---|
| Next.js production build | BLOCKED in this packaging container | The Linux `@next/swc` binary is absent from the copied Windows dependency tree. Download from `registry.npmjs.org` failed with DNS `EAI_AGAIN`. A clean `npm ci` on Vercel or a Linux/Node 26 environment is required. |
| Next.js dev server/browser render | BLOCKED | Same missing Linux SWC binary prevented starting Next.js. |
| Playwright E2E and visual screenshots for this release | NOT RUN | No successful Next server/browser session was available in this environment. |
| GitHub public repository | PENDING | The local publishing script is ready; remote repository creation has not occurred. |
| Vercel project and Preview deployment | PENDING | Must follow creation of the public GitHub repository and Git integration. |
| Production deployment/custom domain | NOT STARTED | Intentionally separate from Preview. |
| Live registration submission | NOT AVAILABLE | NestJS public registration endpoint is not deployed. |

## Deployment configuration

- GitHub target: `Abdullah-AL-Ghoul/alqaser-digital-platform`
- Visibility: Public
- Vercel team: `abdallhalghoul200-1055s-projects`
- Vercel project: `alqaser-digital-platform`
- Framework: Next.js
- Root Directory: `apps/web`
- Install: `npm ci`
- Build: `npm run build`
- Node.js target: `26.x`
- Include source files outside Root Directory: enabled (the app references `packages/contracts`).
- Preview branch: `preview/initial-public-site`
- No custom production domain is configured in this release step.

## Security and repository exclusions

Publicly published institutional photographs and public source content are included by request. Local databases, credentials, `.env` files, `node_modules`, `.next`, local test/browser captures, and legacy Express/SQLite runtime files are excluded. No backend or database secrets belong in this public frontend repository.

## Release recommendation

**Ready for a controlled GitHub publication and Vercel Preview build, subject to a clean CI/Vercel install and production build. Not yet verified for public Production launch.** After Preview reaches `READY`, run route-by-route mobile/desktop QA in Arabic and English, confirm the deployed images/metadata, and keep the real registration submission disabled until the public backend endpoint is deployed and tested.
