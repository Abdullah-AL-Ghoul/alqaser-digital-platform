# Alqaser Public Website — Readiness Report

**Release candidate:** `@alqaser/web` 0.2.2  
**Report date:** 2026-12-29  
**Target:** Public GitHub repository + Vercel Preview (Production remains gated)

## Executive summary

The public website uses the original Alqaser logo, five previously published institutional photographs, source-derived Arabic and English copy, four separately presented public impact indicators, partner references, contact details, and the 100-hour historical programme entry. The design system uses the institution's blue/cyan identity, architectural navy, warm neutral surfaces, Arabic-first typography, and documentary photography.

The repository is public and the Vercel project is linked to it. A dedicated Preview deployment from `preview/initial-public-site` completed successfully. No Production domain has been assigned.

## Content and product behavior

- Arabic routes use `/ar`; English routes use `/en`; language and text direction are server-rendered.
- The four public impact figures remain separate and retain their source labels and units; no combined total is computed.
- The published 100-hour programme is shown as a historical programme record with cohort registration closed.
- Partner references are described as appearing in previously published institutional material; no new/current agreement is invented.
- News and events remain empty until actual source records are supplied.
- When the public API is not configured, the application form prepares a WhatsApp message and hands the visitor off to the institution's published WhatsApp channel. The visitor must press Send in WhatsApp; the website does not claim that a backend received or saved the request.
- The privacy information page remains clearly marked as in preparation and is `noindex` until the institution supplies an approved policy.
- Vercel Preview page metadata uses `noindex`; Preview `robots.txt` disallows crawling.

## Verified checks

| Check | Result | Evidence |
|---|---|---|
| Previous source ESLint check | PASS | `npm run lint` exited 0 before publication |
| Unit governance tests | PASS — 7/7 | `npm run test:unit` passed on the source release |
| TypeScript | PASS | Direct `tsc --noEmit` passed; Vercel build completed TypeScript validation |
| Optimized image paths | PASS — 6/6 | Scripted source release verification |
| Optimized public image delivery | PASS — 841,168 bytes | Eight public delivery files in source release |
| Vercel Preview build | PASS | Next.js 16.5.3 build completed in 29 seconds; deployment state `READY` |
| GitHub public repository | PASS | Repository visibility verified as Public |
| Vercel Git integration | PASS | Linked to the GitHub repository; app Root Directory is `apps/web` |
| Preview branch | PASS | `preview/initial-public-site` |
| Corrected form and metrics E2E tests | PENDING CI | Assertions corrected; first GitHub Actions run not yet reported |
| Manual visual review at desktop/mobile viewports | NOT RUN | No interactive browser inspection completed in this session |

## Known limitations and follow-up

| Item | Status | Required follow-up |
|---|---|---|
| GitHub Actions quality gate | Added; first run pending | Confirm TypeScript, lint, unit, build, and Chromium E2E jobs pass |
| Manual browser and visual QA | Not verified | Inspect all key Arabic/English routes at phone, tablet, laptop, and desktop sizes; check image loading, navigation, keyboard interaction, console, and horizontal overflow |
| ESLint v9.39.5 | Deprecated / EOL | Upgrade to a supported ESLint 10 release in a dedicated dependency-and-lockfile change, then rerun lint and the full test suite |
| npm build warning about environment `cache-dir` | Non-blocking environment warning | Confirm whether it originates from the CI/build environment; it is not set by the app's documented environment file |
| Live registration API | Not available | Deploy and verify the public HTTPS NestJS endpoint before enabling backend submissions |
| Privacy policy | Draft / pending institutional approval | Obtain approved policy text and institutional sign-off |
| Production domain and release | Not started | Only after Preview QA, privacy approval, and registration integration decisions |

## Deployment configuration

- GitHub repository: `Abdullah-AL-Ghoul/alqaser-digital-platform`
- Visibility: Public
- Vercel team: `abdallhalghoul200-1055s-projects`
- Vercel project: `alqaser-digital-platform`
- Framework: Next.js
- Root Directory: `apps/web`
- Include source files outside Root Directory: enabled (`packages/contracts` is imported by the app)
- Install command: `npm ci`
- Build command: `npm run build`
- Node.js target: `26.x`
- Preview branch: `preview/initial-public-site`
- Preview URL: https://alqaser-digital-platform-efs0vjjn3.vercel.app
- No custom Production domain is configured in this release step.

## Security and repository exclusions

Publicly published institutional photographs and public source content are included by request. Local databases, credentials, `.env` files, `node_modules`, `.next`, local browser captures, and the legacy Express/SQLite runtime are excluded. No backend or database secrets belong in this public frontend repository.

## Release recommendation

**Suitable for continued Preview QA, not yet approved for Production.** The hosting build is confirmed, but the corrected E2E suite and manual visual inspection must pass before release approval. Production also remains gated on institutional privacy approval and a verified registration integration decision.
