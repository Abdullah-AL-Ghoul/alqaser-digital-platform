## 2026-12-29 — Final roadmap refinement and verification

### SEO and route correctness
- Added independent Arabic and English sitemap entries for static routes and visible programme/news records, retaining reciprocal hreflang alternates and excluding the draft privacy page.
- Removed the inherited duplicate robots declaration from the locale layout; the localized 404 now emits one framework-managed `noindex` directive.
- Added both localized programme detail routes to the production-build browser route sweep.

### Content presentation and accessibility
- Made the shared empty-state heading level configurable; the News empty state now uses a section-level `h2` while other uses retain the default `h3`.
- Suppressed the repeated metric unit when it matches the metric label, without altering the source registry.
- Made the footer copyright year derive from the current runtime year.
- Expanded E2E coverage for sitemap locale entries, 404 robots metadata, heading hierarchy, metric de-duplication, current year, and mobile drawer focus/close behavior.

### Final verification
- GitHub Actions run #61 passed: TypeScript, ESLint, unit/governance tests, production build, Turbopack analysis, Chromium, and Playwright.
- Playwright report: 25 passed, 0 failed, no flaky retries.
- Responsive screenshots were retained for Arabic and English homepage desktop/mobile plus key Arabic page routes.
- Preview deployment reached READY. Public visual access remains gated by Vercel SSO; no SSO, production, release-branch, or `main` settings were changed.
- This refinement branch remains isolated; no merge or production promotion was performed.

## 2026-12-29 — Phase 6 performance and technical SEO

### Performance engineering
- Changed CI Playwright execution to use the completed optimized production build via `next start`, not the development server.
- Added homepage lab budgets for decoded JavaScript chunk bytes and Largest Contentful Paint.
- Added regression checks that the hero image keeps high fetch priority, below-the-fold student photography stays lazy-loaded, and Fontsource remains self-hosted.
- Added a Next.js Turbopack bundle-analysis snapshot to the quality workflow without introducing another runtime dependency.

### Technical SEO
- Removed the fixed sitemap `lastModified` date and no longer substitutes a publication date for a content-modified timestamp.
- Expanded per-route checks for canonical URLs, Arabic/English hreflang, descriptions, Open Graph, Twitter cards, and Preview noindex policy.
- Added sitemap/robots endpoint assertions and protected the draft privacy route from sitemap inclusion.

### Visual QA evidence
- Added artifact retention for Playwright results, responsive full-page screenshots, traces, and the bundle-analysis graph (14-day retention).
- Documented the distinction between CI lab budgets, field Core Web Vitals, and human visual approval.

### Validation
- Phase 5 passed its complete quality gate: TypeScript, ESLint, unit/governance tests, production build, Chromium installation, and all 21 Playwright tests.
- Phase 6 validation is pending CI; no Lighthouse or field Core Web Vitals score is claimed.

## 2026-12-29 — Phase 5 accessibility and student journey

### Student information clarity
- Added a bilingual student FAQ to the homepage using native, keyboard-operable disclosure elements.
- Kept visiting hours intentionally non-specific and directs students to confirm current hours and seat availability with the team before visiting.
- Clarified the application handoff on the draft privacy page: the site does not currently store application details, and the visitor must press Send in WhatsApp before the message reaches the team.

### Keyboard accessibility and automated coverage
- Made the main landmark programmatically focusable so the existing skip link completes the keyboard navigation path.
- Expanded the automated WCAG 2.2 AA axe-core audit from selected routes to all 18 public Arabic and English routes.
- Added Playwright coverage for skip-link focus transfer, bilingual FAQ keyboard interaction, and the privacy/WhatsApp handoff explanation.

### Scope discipline
- Ported the non-conflicting FAQ and privacy clarifications from the newer main-branch commit without replacing the Phase 2–4 components and design work on Preview.
- Kept the privacy page marked as a draft and noindex; Production remains gated.

### Validation
- Phase 4 quality gate completed successfully: 18 Playwright tests passed, including build, lint, unit, typecheck, and browser E2E.
- Phase 5 CI validation is pending for this commit. Manual visual inspection remains outstanding.

## 2026-12-29 — Phase 4 photography and visual storytelling

### Image system
- Added optional per-asset focal-point metadata to the typed media registry, preserving the existing reviewed focus/team crops and using a centered fallback when no focal point is set.
- Refactored the homepage hero and student-space image to resolve paths, alt text, and crop positions from the shared media registry.
- Extended MediaFrame with overlay captions and localized category labels while retaining below-image captions and branded fallback modes.
- Reworked the homepage image showcase into an asymmetric lead/supporting composition: student study, learning space, and practical training.
- Preserved the original published image assets and their meaning; no synthetic image, event, or testimonial content was added.

### Future media readiness
- Documented a consistent path for adding optimized photos, localized descriptions, dimensions, focal points, and gallery entries.
- Added Playwright coverage for the homepage photo story, the three registry-backed image assets, and localized photo labels.

### Validation
- Pending automated quality-gate run for this commit. Manual visual inspection remains outstanding because browser-based inspection is unavailable in the current session.

# Changelog

## 2026-12-29 — Phase 3 motion system and micro-interactions

### Motion architecture
- Extended `MotionReveal` with directional entrances, RTL/LTR-aware inline directions, bounded delay/duration/distance settings, and a graceful IntersectionObserver fallback.
- Added runtime `prefers-reduced-motion` change handling so reveal elements remain visible when the preference is enabled.
- Added a capped stagger to hero copy, impact cards, programme previews, partner references, and gallery imagery.
- Added short opacity/transform transitions to the mobile drawer and gallery lightbox.
- Kept the implementation on native CSS and IntersectionObserver; no additional animation runtime dependency was added.

### Validation
- Added Playwright assertions for hero/drawer/lightbox motion and reduced-motion behavior.
- Documented motion tokens, accessibility behavior, and progressive-enhancement rules in the design system.

## 2026-12-29 — Phase 2 editorial content experience

### Page system
- Added a shared editorial masthead for programme, gallery, partner-reference, and news pages.
- Reworked programme catalogue hierarchy and surfaced its result count and registration state.
- Highlighted programme registration status in the programme detail facts rail.
- Removed duplicated story copy on the About page and replaced it with a source-grounded student-first service explanation.

### Gallery and accessibility
- Replaced incorrect tab semantics with filter buttons using `aria-pressed`.
- Added a live image count, clearer category captions, responsive card layout, and mobile-visible image viewer affordance.
- Preserved the Radix Dialog lightbox and RTL-aware keyboard navigation.
- Expanded automated accessibility coverage to gallery and partner pages in both locales.

### Content integrity
- Reframed partner content as references from previously published institutional materials.
- Clarified English partner relationship summaries so historical references are not presented as current commitments.
- Updated design-system and page-specification documentation to match the implementation.

## 2026-12-29 — Preview validation and quality-gate hardening (`0.2.2`)

### Correctness and test alignment
- Replaced the stale application E2E expectation with the actual no-backend behavior: field validation followed by an intercepted WhatsApp handoff, without a fabricated website receipt.
- Replaced the incorrect test that hid published metrics with assertions that all four approved source figures remain visible independently and no synthetic aggregate appears.
- Configured Playwright to start and stop the Next.js development server automatically; CI gets one retry for transient browser timing failures.

### CI and runtime
- Added a GitHub Actions quality gate for TypeScript, ESLint, unit governance tests, Next.js production build, and Chromium browser E2E on `main`, `preview/**`, and pull requests to `main`.
- Pinned GitHub Actions to immutable commit SHAs and Node.js to `26.13.0`.
- Narrowed the package engine range to Node.js `>=24.0.0 <27.0.0`, avoiding an open-ended major-version range.

### Preview verification
- Public GitHub repository created and verified.
- Vercel Git project linked to this repository with Root Directory `apps/web`, external monorepo source enabled, `npm ci`, and `npm run build`.
- Preview deployment for commit `0bd9659` reached `READY`; Vercel completed the optimized Next.js 16.5.3 build in 29 seconds.
- Automated browser workflow is added in this release; its first run is pending. Manual visual inspection across desktop/mobile remains outstanding.
- Production deployment and custom-domain assignment remain intentionally not started.

## 2026-12-28 — Public source and creative refinement (`0.2.1`)

### Brand and experience
- Recentered the visual system on the official Alqaser blue/cyan crest, deep navy, warm editorial surfaces, and documentary photography.
- Refined the homepage hero frame/stamp, separate impact cards, About-page vision composition, image frames, and motion behavior.
- Consolidated duplicate hero/reveal CSS while preserving `prefers-reduced-motion` behavior.
- Kept the existing lightweight CSS/IntersectionObserver motion approach; Motion for React was researched but not added because current effects do not justify another runtime dependency.

### Public source content and media
- Reintroduced the five original previously published institutional photographs and generated optimized WebP derivatives.
- Restored the four published impact figures as separate metrics with original labels and units; no aggregate is inferred.
- Restored partner references and contact channels from the old public website without expanding them into new/current commitments.
- Restored the published 100-hour programme duration while keeping current cohort registration closed.
- Kept news empty rather than inventing events, publication dates, or testimonials.
- Kept the privacy information page visibly marked as in preparation and `noindex`.

### Deployment and QA
- Updated Vercel Preview metadata so page-level metadata cannot override `noindex`; Preview `robots.txt` continues to disallow crawling.
- Updated public-content, image, design, and deployment inventories.
- ESLint: PASS. Unit tests: 7/7 PASS. Direct TypeScript compiler (`npx tsc --noEmit --pretty false`): PASS.
- Six unique optimized asset paths checked; zero missing.
- Next.js production build and browser E2E remain unverified in this container because the Linux SWC binary was missing and npm registry resolution failed with `EAI_AGAIN`.
- Public GitHub repository and Vercel Preview are prepared but not yet created/deployed.

## 2026-12-28 — FE-P1 & FE-P2 Public Website & Design System (`@alqaser/web` v0.2.0)

### Added
- Created `apps/web/` (Next.js `16.5.3`, React `19.3.1`, TypeScript strict, Tailwind CSS `4.3.5`, Radix UI RTL primitives, Lucide React, Zod v4, and self-hosted `@fontsource` Arabic/English font dependencies).
- Created `packages/contracts/` with shared DTOs and validation constants for applications, content governance, and future auth routes.
- Built an editorial light-first design system based on the official logo's palette, with WCAG-aware contrast choices, architectural SVG motifs, and `prefers-reduced-motion` support.
- Built reusable accessible components including navigation, language switching, footer, breadcrumbs, buttons, forms, accordion, pagination, gallery lightbox, media frame, empty states, skeletons, and toast feedback.
- Implemented bilingual public routes under `/[locale]`: Home, About, Programs, Program Detail, News, News Detail, Partners, Gallery, Join/Application, Contact, Privacy, localized not-found, and error boundaries.
- Added content-governance registers, API integration contracts, design-system documentation, unit tests, and Playwright E2E/accessibility/responsive test suites.

### Historical source handling
- The original Express/SQLite prototype and its source photography remain available only in the separately supplied legacy archive. They are deliberately excluded from this Git/Vercel deployment repository.
- The original identifiable photos and partnership graphic were initially inspected and optimized during the design work, then removed from the deployable public asset tree pending written consent and rights review.


## v0.2.0 — Public source assets and creative refresh

- Reintroduced the five original public institutional photographs and official logo into the deployable asset pipeline.
- Added a dedicated public media permission state based on the request owner’s explicit authorization to reuse the previously published materials.
- Enabled public rendering of original gallery, team, partner-documentation, contact, and impact items from the source website.
- Kept impact figures separate by original labels and units; no synthetic total or additional metric is created.
- Published the historical 100-hour “Building Digital Presence” program record with registration closed; no active cohort is implied.
- Refined the hero photo frame and reduced-motion-aware reveal treatment.
- Updated media optimization and publication documentation.

## Public repository and deployment preparation

- Changed GitHub publication workflow from Private to Public at the request owner’s direction.
- Added a public-publishing script that keeps local databases, credentials, environment files, build artifacts, and browser captures out of Git while allowing the authorized public institutional photos.
- Updated Preview-branch checks and Vercel setup instructions for public Git integration.


## 0.2.1 — Public editorial refinement

- Restored all five previously published institutional photographs and generated optimized WebP derivatives.
- Restored the four public impact figures as independent metrics with original labels and units; no combined figure is inferred.
- Restored the published partner references and contact information.
- Reworked the About-page vision composition to avoid presenting proposed mission copy as an official statement.
- Exposed the published 100-hour program duration while keeping current registration closed.
- Removed inactive program application CTAs in favor of contact inquiries.
- Replaced prior privacy placeholder copy with a clearly marked informational page in preparation.
- Added regression checks for included public media, metric separation, and public-content eligibility.
- Moved image optimization reporting outside the public asset directory.
