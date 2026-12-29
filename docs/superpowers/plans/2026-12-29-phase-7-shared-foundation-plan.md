# Phase 7 Shared Frontend Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Establish distinct public/admin/student/account frontend shells and a safe shared in-memory demo data boundary without changing existing public URLs.

**Architecture:** Keep one Next.js App Router application. Move existing public pages behind a route group without changing their URLs; leave the locale root layout responsible for HTML locale/direction and providers; add sibling layouts for public, admin, student, and account activation. Add a typed in-memory mock store consumed by later plans.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4, existing Radix/Lucide components, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-29-phase-7-frontend-platform-design.md`

## Global Constraints

- Existing public URLs such as `/[locale]`, `/[locale]/join`, `/[locale]/news`, and `/[locale]/programs/[slug]` must not change.
- Arabic is the default locale; Arabic must render RTL and English LTR.
- Do not add an authentication or authorization claim to any frontend-only route.
- Only synthetic records may be returned by the demo store.
- Demo state is in-memory only and may reset on reload; no browser storage persistence.
- Disable demo mode on Vercel Production and on any non-preview production deployment. The existing `NEXT_PUBLIC_ENABLE_DEV_MOCK_API` flag may enable the demo locally or on a separately approved Preview environment; Preview demo records remain synthetic and non-persistent. Do not change hosted environment variables or deployment protection as part of this plan.
- Admin, Student, and Activation surfaces must emit noindex/nofollow metadata.
- No new dependency is required for routing, tables, dialogs, or icons.

## Review Focus

- Route-group moves can accidentally change the URL or break localized metadata; test all existing public URL smoke checks after the move.
- The root locale layout can accidentally retain the public header/footer on Admin/Student routes; test that only the intended shell is rendered.
- A demo feature flag can be true in a production build if the environment helper is not fail-closed; test the production branch explicitly.
- Shared demo records can leak between tests; use explicit reset/seed controls available only to tests and assert test isolation.
- In-memory state can be mistaken for persistent storage; every mock surface must show a demo marker and a reload test must show that no durability is claimed.

---

### Task 1: Separate locale root layout from the public website shell

**Files:**
- Modify: `apps/web/src/app/[locale]/layout.tsx`
- Create: `apps/web/src/app/[locale]/(public)/layout.tsx`
- Move without URL changes: existing public route files from `apps/web/src/app/[locale]/` into `(public)/`: `page.tsx`, `about/page.tsx`, `programs/page.tsx`, `programs/[slug]/page.tsx`, `news/page.tsx`, `news/[slug]/page.tsx`, `partners/page.tsx`, `gallery/page.tsx`, `join/page.tsx`, `contact/page.tsx`, and `privacy/page.tsx`.
- Keep: locale `error.tsx` and `not-found.tsx` at the locale root unless Next.js route resolution requires the public group to own a matching boundary.
- Test: `apps/web/tests/e2e/public-site.spec.ts`

**Interfaces:**
- Root locale layout continues to validate `params.locale` and render `<html lang dir>`, `DirectionShell`, and `ToastProvider`; it does not render a route-specific `<main>` landmark.
- Public layout owns `SkipLink`, `ReviewModeBanner`, `SiteHeader`, one `<main id="main-content">`, and `SiteFooter`.
- Admin, Student, and Account layouts each own their own `SkipLink` and exactly one `<main id="main-content">`; they must not import or render `SiteHeader` or `SiteFooter`.

- [ ] **Step 1: Add a route-shell regression test** asserting `/ar`, `/en`, `/ar/join`, and `/en/join` still return 200 with the expected language/direction and public navigation.
- [ ] **Step 2: Run the targeted browser test** with `cd apps/web && npm run test:e2e -- --grep "root redirects|all public routes"`; capture any current baseline failure before moving files.
- [ ] **Step 3: Move the public route modules into the `(public)` route group** without changing their route segments or page implementations.
- [ ] **Step 4: Extract the public shell** into `(public)/layout.tsx`; reduce the locale root layout to HTML, direction, and shared providers. Put the public header/footer around a single route-specific main landmark in the public layout.
- [ ] **Step 5: Run the public route tests** with `cd apps/web && npm run test:e2e -- --grep "root redirects|all public routes|language switcher"`; expected: all targeted routes pass and URLs are unchanged.
- [ ] **Step 6: Run `npm run typecheck && npm run lint`** from `apps/web`; expected: both pass.
- [ ] **Step 7: Commit** the route-shell extraction with message `refactor: separate localized public route shell`.

### Task 2: Add a fail-closed platform demo gate

**Files:**
- Modify: `apps/web/src/lib/config/env.ts`
- Modify: `apps/web/.env.example` only if the existing mock flag needs clearer documentation.
- Create: `apps/web/playwright.demo.config.ts`
- Modify: `apps/web/package.json` to add `test:e2e:demo`.
- Test: `apps/web/tests/unit/platform-demo-gate.test.mjs` (new; follow the existing Node test runner conventions).

**Interfaces:**
- Produce: `isPlatformDemoEnabled(): boolean`.
- The helper may return true only when `NEXT_PUBLIC_ENABLE_DEV_MOCK_API === 'true'` and the deployment is not Vercel Production. A Vercel Preview build may run with `NODE_ENV === 'production'`, so explicitly allow Preview only when the flag is true; local `NODE_ENV !== 'production'` may also allow it.
- Keep `isDevMockApiEnabled()` as a backwards-compatible alias or delegate to the new helper; do not change production fail-closed behavior.

- [ ] **Step 1: Write tests** for unset flag, false flag, true flag in development, true flag in Vercel Preview, and true flag in Vercel Production.
- [ ] **Step 2: Run the focused unit test** with `cd apps/web && node --test tests/unit/platform-demo-gate.test.mjs`; expected: FAIL before implementation.
- [ ] **Step 3: Implement `isPlatformDemoEnabled(): boolean` in `src/lib/config/env.ts`; return false for `VERCEL_ENV === 'production'`, allow explicit true in `VERCEL_ENV === 'preview'`, and allow explicit true in local development.
- [ ] **Step 4: Run the focused unit test**; expected: PASS for all four environment cases.
- [ ] **Step 5: Add `playwright.demo.config.ts`** by extending the existing Playwright config and overriding only `webServer.env.NEXT_PUBLIC_ENABLE_DEV_MOCK_API` to `true`; keep the default `playwright.config.ts` flag false so unconfigured-path tests remain honest.
- [ ] **Step 6: Add the `test:e2e:demo` package script** that runs Playwright with the demo config.
- [ ] **Step 7: Run `npm run typecheck && npm run lint`**; expected: both pass.
- [ ] **Step 8: Commit** with message `feat: add fail-closed platform demo gate`.

### Task 3: Define demo-only frontend records and shared in-memory store

**Files:**
- Create: `apps/web/src/mocks/platformDemoTypes.ts`
- Create: `apps/web/src/mocks/platformDemoStore.ts`
- Test: `apps/web/tests/e2e/platform-demo-store.spec.ts` (new; exercise via a small local demo harness or later feature surfaces).

**Interfaces:**
- `DemoApplication`: `id`, `referenceCode`, `type`, `fullName`, `email`, `phone`, `details`, optional `programSlug`, `privacyAcknowledged`, `status`, `submittedAt`, and literal `mode: 'dev_mock'`.
- `DemoStudentProfile`: one synthetic student's profile fields needed by the Student Profile; no real identifiers or private data.
- `DemoAttendanceRecord`: synthetic date and attendance state; do not encode unapproved attendance policy.
- `DemoNewsItem`: synthetic headline/body/date records with an explicit demo marker.
- Store API:
  - `listDemoApplications(): DemoApplication[]`
  - `createDemoApplication(input: CreateRegistrationRequestDto): DemoApplication`
  - `getDemoApplication(id: string): DemoApplication | undefined`
  - `updateDemoApplicationStatus(id: string, status: ApplicationStatus): DemoApplication | undefined`
  - `listDemoStudents(): DemoStudentProfile[]`
  - `getDemoStudentProfile(): DemoStudentProfile`
  - `listDemoAttendance(): DemoAttendanceRecord[]`
  - `updateDemoAttendanceRecord(id: string, status: DemoAttendanceRecord['status']): DemoAttendanceRecord | undefined`
  - `listDemoNews(): DemoNewsItem[]`
  - `createDemoNews(input: Omit<DemoNewsItem, 'id' | 'isDemo'>): DemoNewsItem`
  - `updateDemoNews(id: string, input: Partial<Omit<DemoNewsItem, 'id' | 'isDemo'>>): DemoNewsItem | undefined`
  - `resetPlatformDemoStoreForTests(): void` (test-only usage; never expose as a user action).

- [ ] **Step 1: Add tests** for seeded synthetic records, application creation with `PENDING` status, status changes, missing IDs, and reset/isolation behavior.
- [ ] **Step 2: Run the focused tests**; expected: FAIL because the store is not implemented.
- [ ] **Step 3: Implement the types and store** using module memory only; do not write to localStorage, IndexedDB, cookies, or network.
- [ ] **Step 4: Ensure all seed records are unmistakably synthetic** (e.g., names and copy explicitly labelled as demo fixtures) and that list methods return safe copies; mutations must stay in module memory only.
- [ ] **Step 5: Run the store tests and typecheck**; expected: all store assertions and `npm run typecheck` pass.
- [ ] **Step 6: Commit** with message `feat: add in-memory platform demo store`.

### Task 4: Add shared platform UI primitives

**Files:**
- Create: `apps/web/src/components/platform/DemoModeBanner.tsx`
- Create: `apps/web/src/components/platform/PlatformPageHeader.tsx`
- Create: `apps/web/src/components/platform/PlatformStatusBadge.tsx`
- Reuse: `apps/web/src/components/buttons/Button.tsx`, `apps/web/src/components/forms/FormFields.tsx`, `apps/web/src/components/feedback/Toast.tsx`.
- Test: `apps/web/tests/e2e/platform-shared-ui.spec.ts`.

**Interfaces:**
- `DemoModeBanner({ locale, message }): JSX.Element` renders an always-visible, localized demo-only warning.
- `PlatformPageHeader({ eyebrow, title, description?, actions? }): JSX.Element` provides semantic page heading structure.
- `PlatformStatusBadge({ status, label }): JSX.Element` displays caller-provided localized labels; it does not invent status policy.

- [ ] **Step 1: Write browser assertions** for visible demo warning, semantic heading, and status label in RTL/LTR.
- [ ] **Step 2: Run the focused test**; expected: FAIL before component creation.
- [ ] **Step 3: Implement the three focused primitives** using existing tokens and icon library only.
- [ ] **Step 4: Run the focused browser test plus axe checks**; expected: no serious/critical violations in the tested components.
- [ ] **Step 5: Commit** with message `feat: add shared platform frontend primitives`.

---

## Completion check

- [ ] All public routes still pass existing E2E, metadata, and sitemap tests.
- [ ] Admin/student/account route groups can render their own shell, skip link, and main landmark without public navigation/footer.
- [ ] Demo gate fails closed in production.
- [ ] Demo store is typed, synthetic, in-memory only, and test-resettable.
- [ ] No dependency was added.
- [ ] Run `npm run typecheck && npm run lint && npm run test:unit && npm run build` from `apps/web`; expected: all pass.
