# Final Public Site Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Close the verified SEO, routing, semantic, and content-presentation defects on the existing Alqaser public website without disturbing its approved visual system or source-of-truth content.

**Architecture:** Keep the existing Next.js App Router, locale route helpers, typed content registry, CSS motion system, and Playwright/governance suite. Make narrow source changes with tests first; ship them only on the isolated preview branch.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS v4, Node 26, Node test runner, Playwright, axe-core.

**Spec:** `docs/superpowers/specs/2026-12-29-public-site-final-roadmap-design.md`

## Global Constraints

- Base commit: `3581d94c8efd0b4b929b23f1e0aab89ea4ca64ee`.
- Branch: `preview/final-development-roadmap`; do not commit to `main` or the release branch.
- Do not add dependencies or update the lockfile.
- Preserve Arabic RTL and English LTR behavior.
- Keep privacy out of the public sitemap and retain preview `noindex, nofollow`.
- Do not add unverified institutional content or sitemap timestamps.
- Respect `prefers-reduced-motion` and the existing performance budgets.

## Review Focus

- A sitemap must expose each locale as an independent URL, including dynamic records: verify the XML in the production-build E2E test.
- A 404 must not inherit an indexable robots declaration: assert one robots meta element and both noindex/nofollow directives.
- Locale detail routes can regress independently from catalogues: include both programme detail URLs in the public route matrix.
- Shared empty states must not create skipped heading levels: assert the News state uses h2 while preserving the component default.
- Metrics may have identical translated labels and units: assert duplicated text is suppressed without mutating registry data.

---

### Task 1: Localized sitemap completeness

**Files:**
- Modify: `apps/web/src/app/sitemap.ts`
- Modify: `apps/web/tests/e2e/public-site.spec.ts`

**Interfaces:**
- Consumes: `STATIC_SITEMAP_ROUTES`, `localePath`, `getVisiblePrograms()`, `getVisibleNews()`.
- Produces: one sitemap row for each localized public URL, with locale alternates `ar` and `en`.

- [ ] **Step 1: Add failing sitemap assertions to the existing Playwright endpoint test.** Assert that the XML has independent `<loc>` entries for `/ar/about`, `/en/about`, `/ar/programs/digital-presence`, and `/en/programs/digital-presence`; retain privacy and lastmod exclusions.
- [ ] **Step 2: Run the focused unit/E2E checks and confirm the new assertions fail against the current sitemap.**
- [ ] **Step 3: Change sitemap generation to add both Arabic and English rows for each static route, visible programme, and visible news item. Keep each row's alternate-language map symmetrical and keep priorities/change frequencies consistent by content type.**
- [ ] **Step 4: Run the focused checks again and confirm they pass.**

### Task 2: 404 indexing policy and route-matrix coverage

**Files:**
- Modify: `apps/web/src/app/[locale]/layout.tsx`
- Modify: `apps/web/tests/unit/governance.test.mjs`
- Modify: `apps/web/tests/e2e/public-site.spec.ts`

**Interfaces:**
- Consumes: Next.js metadata API and the existing `notFound()` route behavior.
- Produces: a noindex/nofollow localized catch-all and explicit Arabic/English programme-detail coverage.

- [ ] **Step 1: Add a failing Playwright assertion that the localized 404 has exactly one robots meta element containing noindex and nofollow. Add both localized programme-detail routes to `PUBLIC_ROUTES`.**
- [ ] **Step 2: Run the focused E2E test and confirm the robots assertion fails against the current response.**
- [ ] **Step 3: Remove the duplicate robots declaration from the locale layout. Every valid page already receives robots policy through `buildPageMetadata`; Next.js supplies the noindex directive for a notFound response.**
- [ ] **Step 4: Update the governance assertion to protect the centralized metadata policy, then run the 404 and full route sweep; confirm detail pages retain correct localized metadata and the 404 robots assertion passes.**

### Task 3: Semantic empty state, metric deduplication, and current copyright year

**Files:**
- Modify: `apps/web/src/components/feedback/EmptyState.tsx`
- Modify: `apps/web/src/app/[locale]/news/page.tsx`
- Modify: `apps/web/src/components/sections/MetricsSection.tsx`
- Modify: `apps/web/src/components/layout/SiteFooter.tsx`
- Modify: `apps/web/tests/e2e/public-site.spec.ts`

**Interfaces:**
- Consumes: existing `EmptyState`, `MetricRecord`, `pickText`, and footer dictionary format `{year}`.
- Produces: opt-in empty-state heading level, localized label/unit de-duplication, and a dynamic footer year.

- [ ] **Step 1: Add failing Playwright assertions for the News empty-state h2, a single exact label in the first metric card, and the current year in the footer.**
- [ ] **Step 2: Run the focused E2E tests and confirm the new assertions fail against the existing presentation.**
- [ ] **Step 3: Add an optional `titleAs?: 'h2' | 'h3'` prop to `EmptyState` with the current h3 as its default; pass h2 only from News. Render a metric unit only when its localized text differs from its label. Derive the footer year with `new Date().getFullYear()`.**
- [ ] **Step 4: Run the focused E2E tests, then the complete unit, lint, typecheck, build, and browser suites.**

### Task 4: Final verification and review

**Files:**
- Review all changed files and the GitHub Actions quality report.

- [ ] **Step 1: Verify the source diff is limited to the planned files and documentation.**
- [ ] **Step 2: Confirm CI reports success for typecheck, lint, unit/governance, production build, bundle analysis, Playwright, and axe checks.**
- [ ] **Step 3: Review the Preview deployment only; do not promote or merge it.**
- [ ] **Step 4: Report the branch, commit, CI run, any unverified visual/manual items, and content dependencies that remain blocked on institutional input.**

