# Alqaser Public Website — Readiness Report

**Release candidate:** `@alqaser/web` 0.2.2  
**Report date:** 2026-12-30  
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
| TypeScript | PASS | `npm run typecheck` (`next typegen && tsc --noEmit`) passed with 0 errors |
| ESLint (`9.39.5`) | PASS | `npm run lint` exited 0 (0 errors, 0 warnings); ESLint 10 blocked by upstream plugin peer deps (`^9`) |
| Unit & governance tests | PASS — 11/11 | `npm run test:unit` passed (627 ms): `governance.test.mjs` + `jsonld.test.mjs` |
| Image optimizer & manifest | PASS — 10 entries | `npm run optimize:images` preserves existing EXIF-stripped core assets unless `--rebuild-core` is passed and exports 4 curated archive WebP derivatives (9 gallery items; raw originals in gitignored `private-assets/`) |
| Local production build & analyze | PASS — 23 routes | Next.js 16.5.3 Turbopack build + `next analyze --output --snapshot alqaser-preview` (7.6s) succeeded |
| Playwright Chromium E2E | PASS — 26 specs verified | Baseline 25/25 passed (`4.2m`), plus 5/5 re-run (`34.9s`) after image restore/privacy banner, plus 5/5 re-run (`2.2m`) covering new 26th spec (`ServicesSection` 5 pillars, `/join` default option, `/contact` 5-card grid), form, overflow, 18-route WCAG 2.2 AA audit, and 12 screenshots |
| 88-visit visual QA & screenshots | PASS — 88/88 | `visual-qa.mjs` (22 routes × 4 viewports): 0 overflow, 0 broken images, 1 `h1`/route, 0 missing alt, 0 page/network errors (only 8 intentional 404 probe logs); reviewed `ar-home-desktop.png`, `home-ar-desktop.png`, `join-ar-desktop.png`, `contact-ar-desktop.png`, `en-privacy-desktop.png`, `home-en-desktop.png`, `gallery-ar-desktop.png`, `gallery-ar-mobile.png` |
| Local lab performance | PASS | `/ar` desktop LCP `1340ms` / CLS `0.0007`; `/ar` mobile LCP `320ms` / CLS `0`; `/en` desktop LCP `516ms` / CLS `0.001`; `/en` mobile LCP `348ms` / CLS `0` (local lab only) |
| Remote GitHub Actions CI | PENDING PUSH | Local merge `622f782` and Phase 1/2 working-tree changes have not been pushed yet |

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
