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

- [x] **Step 1: Add/retain route-shell regression coverage** for `/ar`, `/en`, `/ar/join`, and `/en/join`, including the expected language/direction and public navigation.
- [x] **Step 2: Verify the existing route-group extraction** with the complete public route and shell Playwright suites; this work was already present in the branch before the current CI pass.
- [x] **Step 3: Move the public route modules into the `(public)` route group** without changing their route segments or page implementations.
- [x] **Step 4: Extract the public shell** into `(public)/layout.tsx`; the locale root layout now owns HTML, direction, and shared providers, while the public layout owns one main landmark and the public header/footer.
- [x] **Step 5: Run the public route tests**; the full Playwright suite passed in CI #93 and CI #94, with public URLs unchanged.
- [x] **Step 6: Run `npm run typecheck && npm run lint`** from `apps/web`; both passed in CI #94.
- [x] **Step 7: Commit** the route-shell extraction; the route-group implementation is part of the existing Phase 7 branch history.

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

- [x] **Step 1: Write tests** for unset flag, false flag, true flag in development, true flag in Vercel Preview, and true flag in Vercel Production; the completed suite covers eight deployment/process cases.
- [x] **Step 2: Run the focused unit test** with the Node test runner; the test first exposed the missing `isPlatformDemoEnabled` helper and then passed after implementation.
- [x] **Step 3: Implement `isPlatformDemoEnabled(): boolean`** in `src/lib/config/env.ts`; Vercel Production remains disabled, explicit Vercel Preview opt-in is supported despite `NODE_ENV === 'production'`, and local development requires an explicit flag.
- [x] **Step 4: Run the focused unit test**; all eight gate cases and backwards-compatible alias checks passed in CI #93.
- [x] **Step 5: Add `playwright.demo.config.ts`** with an explicit demo flag and a development server so the client bundle receives the opted-in value; keep the default Playwright flag false.
- [x] **Step 6: Add the `test:e2e:demo` package script**; default CI continues to test the non-demo state and the dedicated demo suite is available for later cross-feature flows.
- [x] **Step 7: Run `npm run typecheck && npm run lint`**; both passed in CI #93 and CI #94.
- [x] **Step 8: Commit** the fail-closed platform demo gate as `7e89b491`.

### Task 3: Define demo-only frontend records and shared in-memory store

**Files:**
- Create: `apps/web/src/mocks/platformDemoTypes.ts`
- Create: `apps/web/src/mocks/platformDemoStore.ts`
- Test: `apps/web/tests/unit/platform-demo-store.test.mjs` (Node test runner; exercises the module directly without browser persistence).

**Interfaces:**
- `DemoApplication`: `id`, `referenceCode`, `type`, `fullName`, `email`, `phone`, `details`, optional `programSlug`, `privacyAcknowledged`, `status`, `submittedAt`, and literal `mode: 'dev_mock'`.
- `DemoStudentProfile`: one synthetic student's profile fields needed by the Student Profile; no real identifiers or private data.
- `DemoAttendanceRecord`: synthetic date and attendance state; do not encode unapproved attendance policy.
- `DemoNewsItem`: synthetic headline/body/date records with an explicit demo marker.
- Store API:
  - `listDemoApplications(): DemoApplication[]`
  - `createDemoApplication(input: CreateRegistrationRequestDto): DemoApplication`
  - `getDemoApplication(id: string): DemoApplication | null`
  - `updateDemoApplicationStatus(id: string, status: ApplicationStatus): DemoApplication | null`
  - `listDemoStudents(): DemoStudentProfile[]`
  - `getDemoStudentProfile(): DemoStudentProfile | null`
  - `listDemoAttendance(): DemoAttendanceRecord[]`
  - `updateDemoAttendanceRecord(id: string, status: DemoAttendanceRecord['status']): DemoAttendanceRecord | null`
  - `listDemoNews(): DemoNewsItem[]`
  - `createDemoNews(input: CreateDemoNewsInput): DemoNewsItem`
  - `updateDemoNews(id: string, input: UpdateDemoNewsInput): DemoNewsItem | null`

  `CreateDemoApplicationInput` requires an applicant email. Missing records return `null` rather than `undefined`.
  - `resetPlatformDemoStoreForTests(): void` (test-only usage; never expose as a user action).

- [x] **Step 1: Add tests** for seeded synthetic records, application creation with `PENDING` status, status changes, missing IDs, deep-copy behavior, and reset/isolation.
- [x] **Step 2: Run the focused tests**; they failed as expected while the store module was absent.
- [x] **Step 3: Implement the types and store** using module memory only; no localStorage, IndexedDB, cookies, or network calls are used.
- [x] **Step 4: Ensure all seed records are unmistakably synthetic** and that all list/get methods return safe copies; mutations remain in module memory only.
- [x] **Step 5: Run the store tests and typecheck**; all store assertions and `npm run typecheck` passed in CI #93 and CI #94.
- [x] **Step 6: Commit** the in-memory platform demo store as `68b162d1`.

### Task 4: Add shared platform UI primitives

**Files:**
- Create: `apps/web/src/components/platform/DemoModeBanner.tsx`
- Create: `apps/web/src/components/platform/PlatformPageHeader.tsx`
- Create: `apps/web/src/components/platform/PlatformStatusBadge.tsx`
- Reuse: `apps/web/src/components/buttons/Button.tsx`, `apps/web/src/components/forms/FormFields.tsx`, `apps/web/src/components/feedback/Toast.tsx`.
- Test: `apps/web/tests/e2e/platform-shared-ui.spec.ts`.

**Interfaces:**
- `DemoModeBanner({ dict }): JSX.Element` renders the localized demo-only warning using the existing UI dictionary.
- `PlatformPageHeader({ eyebrow, title, description?, actions? }): JSX.Element` provides semantic page heading structure.
- `PlatformStatusBadge({ children, tone? }): JSX.Element` displays caller-provided localized labels and a caller-selected neutral/success/warning/danger tone; it does not invent status policy.

- [x] **Step 1: Write browser assertions** for the visible demo warning, semantic page heading, status label, and correct RTL/LTR metadata on Admin and Student routes.
- [x] **Step 2: Confirm the shared primitives are present**; they were already included in the existing platform shells before this regression-test commit, so no artificial duplicate component was introduced.
- [x] **Step 3: Reuse the three focused primitives** with the existing design tokens and Lucide icons; no dependency or duplicate implementation was required.
- [x] **Step 4: Run the browser tests plus axe checks**; all four Arabic/English Admin/Student cases passed with no serious or critical violations in CI #94.
- [x] **Step 5: Commit** the cross-locale accessibility regression tests in `4100db69`.

---

## Completion check

- [x] All public routes still pass existing E2E, metadata, and sitemap tests.
- [x] Admin and Student route groups render their own shell, skip link, and main landmark without public navigation/footer; the separate Account/Activation route is intentionally delivered in Plan 4.
- [x] Demo gate fails closed in production.
- [x] Demo store is typed, synthetic, in-memory only, and test-resettable.
- [x] No dependency was added.
- [x] Run `npm run typecheck && npm run lint && npm run test:unit && npm run build` from `apps/web`; all pass in CI #94.
