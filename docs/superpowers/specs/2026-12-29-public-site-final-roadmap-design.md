# Public Site Final Development Roadmap — Design

**Date:** 2026-12-29  
**Baseline:** `release/2026-12-29` at `3581d94c8efd0b4b929b23f1e0aab89ea4ca64ee`  
**Execution branch:** `preview/final-development-roadmap`

## Intent

Complete the next quality-and-polish increment for the Alqaser public website. The site already has its core bilingual editorial redesign, an institutional photo story, a typed content registry, accessible gallery/lightbox behavior, a progressive CSS motion system, and production-build Playwright checks. This increment should close specific issues from the recorded audit without rewriting stable parts of the site or inventing institutional content.

The intended experience remains a student-first, bilingual (Arabic RTL / English LTR) institutional website. Its visual language continues to combine cinematic documentary photography, editorial typography, asymmetric Bento compositions, and purposeful interaction. Motion can feel richer through composition, sequence, and responsive transitions, but it must remain progressive enhancement rather than a dependency-heavy spectacle.

## Goals

1. Emit a separate sitemap `<url>` entry for every published Arabic and English URL, including visible programme and news detail routes. Each localized URL must list itself and its alternate language.
2. Make the localized catch-all 404 route explicitly `noindex, nofollow` without duplicate robots metadata.
3. Extend automated browser coverage to both localized programme-detail routes and assert the actual 404 indexing policy.
4. Correct the News empty-state heading hierarchy without changing the shared component's defaults on unrelated pages.
5. Prevent duplicated metric label/unit text in the rendered card when the localized values are identical.
6. Derive the footer copyright year from the current build/runtime year rather than a hardcoded constant.
7. Preserve the existing motion and image-performance guardrails, RTL/LTR behavior, and truthful content policy.

## Non-goals

- No backend, CMS, student portal, admin dashboard, or application persistence is introduced.
- No news article, programme syllabus, cohort date, staff biography, testimonial, current partnership, impact figure, location coordinate, or opening-hours claim is invented.
- No custom domain, production deployment, production configuration, or existing release branch is changed.
- No new animation runtime or other dependency is added for changes that can be achieved with the current stack.
- Draft English translations remain editorial review items; they are not silently promoted to institution-approved copy.

## Approaches considered

### A. Rewrite the public site and replace the motion stack
This could create a larger visual change, but it would reopen stable pages, increase regression surface, and add weight without addressing the concrete audit defects more directly.

### B. Add approved content and expand the site catalogue
This is valuable only after the institution supplies reviewed programme details, news, photography, hours, and any new partner information. Those inputs are not part of the current approved source set.

### C. Surgical final-roadmap refinement on the existing design system — selected
Keep the existing Next.js 16 / React 19 / Tailwind CSS v4 structure and the current photo/motion foundations. Fix crawl correctness, route coverage, semantics, duplicate presentation, and date maintenance. This offers the highest measurable quality gain with the smallest regression and performance risk.

## Constraints and decisions

- Preserve the established stack: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Node 26 in CI.
- Preserve all Arabic and English route equivalents and the established locale-aware route helpers.
- Keep the production sitemap limited to public, approved routes and visible content records; keep the draft privacy page excluded.
- Never infer `lastModified` from build time, publication time, or a repository date.
- Continue to use the existing five documentary source photographs and their registry metadata. New image records require approved source assets, localized alt text/captions, dimensions, and review.
- Keep all motion disabled or reduced under `prefers-reduced-motion`; content must remain readable when JavaScript or IntersectionObserver is unavailable.
- Existing production and `main` are out of scope. All changes land on the isolated preview branch and are evaluated through CI.

## Acceptance criteria

- Sitemap `<loc>` entries include both `/ar` and `/en` variants for every static public route, visible programme, and visible news item; each entry has the same alternate-language pair.
- The draft privacy route remains absent from the sitemap, and no unsupported `lastmod` values are emitted.
- A localized catch-all 404 response has exactly one robots meta element whose directives include `noindex` and `nofollow`.
- Both `/ar/programs/digital-presence` and `/en/programs/digital-presence` are part of the public-route CI sweep and pass existing metadata, image, language, direction, and accessibility assertions.
- The News empty-state title is an `h2`; the shared empty-state component retains its existing default heading level.
- Identical localized metric label/unit text is rendered once, without altering source values.
- Footer copyright output includes the current year.
- Typecheck, lint, unit/governance tests, production build, Playwright E2E, accessibility checks, and existing performance budgets pass in a fresh CI run.
