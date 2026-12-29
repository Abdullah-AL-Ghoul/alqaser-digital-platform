# Phase 7 Admin Dashboard Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the comprehensive Arabic-first, English-ready administration frontend for registration review, students, attendance, news, public content, reports, staff/role UI, and platform settings.

**Architecture:** Implement the Admin area as a separate localized route layout inside the existing Next.js app. All views consume typed synthetic fixtures and the shared in-memory demo store. Application review actions mutate only demo state; approval opens a localized acceptance-email preview marked not sent.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4, existing Radix Dialog/Tabs primitives, Lucide React, existing forms/toast, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-29-phase-7-frontend-platform-design.md`

## Global Constraints

- Admin UI is a frontend prototype, not authentication or security.
- Demo routes and screens must show an unmistakable demo notice and use only synthetic records.
- Keep Admin pages noindex/nofollow.
- Use the shared in-memory demo store; never claim durable persistence.
- Application status values are the existing `PENDING`, `NEEDS_INFO`, `APPROVED`, `REJECTED`, and `WITHDRAWN`.
- Approval only changes mock state and creates an email preview; it does not send mail.
- Do not invent admission criteria, staff role matrices, attendance thresholds, KPI totals, or institutional activity history.
- Keep news/content mock records explicitly marked as examples; do not publish them to the real public content registry.
- No backend, database, authentication, file storage, QR validation, or email provider work.

## Review Focus

- Direct URL access must not imply that the admin route is protected; test the demo notice and noindex metadata.
- A demo registration must appear in the inbox with its actual submitted name/email and `PENDING` state; test same-tab shared-store flow.
- Approval must not imply email delivery; assert preview label and `not sent` state.
- Empty search/filter results must show a useful localized empty state without stale table rows.
- No real or unsourced student names, institutional counts, news, permissions, or attendance policy may appear; test that only labelled fixtures are rendered.

---

### Task 1: Build the Admin route layout and navigation

**Files:**
- Create: `apps/web/src/app/[locale]/(admin)/admin/layout.tsx`
- Create: `apps/web/src/app/[locale]/(admin)/admin/page.tsx`
- Create: `apps/web/src/features/admin/AdminShell.tsx`
- Create: `apps/web/src/features/admin/AdminNavigation.tsx`
- Modify: `apps/web/src/content/ar/ui.ts`
- Modify: `apps/web/src/content/en/ui.ts`
- Test: `apps/web/tests/e2e/admin-navigation.spec.ts`

**Interfaces:**
- Admin layout validates locale with existing `isLocale`, uses localized dictionary, and sets `robots: { index: false, follow: false }`.
- `AdminShell({ locale, children })` owns admin sidebar/topbar and `DemoModeBanner`.
- `AdminNavigation({ locale, activePath })` links to overview, applications, students, attendance, news, content, reports, staff, and settings.
- Navigation labels are supplied through Arabic/English dictionary namespaces; no role-based access is inferred.

- [ ] **Step 1: Add failing E2E tests** for `/ar/admin` and `/en/admin`, correct lang/dir, visible demo banner, admin navigation, and no public SiteHeader/SiteFooter.
- [ ] **Step 2: Run the targeted test**; expected: FAIL because the Admin route does not exist.
- [ ] **Step 3: Implement the Admin layout and shell** in the route group established by Plan 1.
- [ ] **Step 4: Add responsive sidebar behavior** with an accessible mobile navigation button/dialog; use installed Radix components if needed.
- [ ] **Step 5: Add localized navigation dictionaries** and noindex metadata.
- [ ] **Step 6: Run E2E plus axe checks** with `npm run test:e2e:demo` at 390px, 768px, and 1440px; expected: no overflow, keyboard-operable navigation, and no serious/critical accessibility violations.
- [ ] **Step 7: Commit** with message `feat: add localized admin application shell`.

### Task 2: Build the registration inbox and application detail/review flow

**Files:**
- Create: `apps/web/src/app/[locale]/(admin)/admin/applications/page.tsx`
- Create: `apps/web/src/app/[locale]/(admin)/admin/applications/[id]/page.tsx`
- Create: `apps/web/src/features/admin/applications/ApplicationInbox.tsx`
- Create: `apps/web/src/features/admin/applications/ApplicationDetail.tsx`
- Create: `apps/web/src/features/admin/applications/AcceptanceEmailPreview.tsx`
- Reuse: `apps/web/src/mocks/platformDemoStore.ts`, `PlatformStatusBadge`, existing form/dialog/toast primitives.
- Test: `apps/web/tests/e2e/admin-applications.spec.ts`

**Interfaces:**
- Inbox consumes `listDemoApplications()`.
- Detail consumes `getDemoApplication(id)`.
- Review action calls `updateDemoApplicationStatus(id, status)`.
- Approval opens `AcceptanceEmailPreview({ application, locale })` with recipient from `application.email`, localized subject/body, a demo activation URL, and a persistent visible `Preview only — not sent` marker.
- `AcceptanceEmailPreview` must not call fetch, `mailto:`, or any email provider.

- [ ] **Step 1: Add failing browser tests** for an empty inbox, seeded demo rows, search/status filtering, detail view, `NEEDS_INFO`, rejection, and approval.
- [ ] **Step 2: Run the focused E2E test**; expected: FAIL until inbox/detail screens exist.
- [ ] **Step 3: Implement the inbox table/list** with applicant name, request type, supplied email, submission date, and current status; mark all demo data clearly.
- [ ] **Step 4: Implement the detail/review view** with the exact existing status values and a confirmation step for approve/reject.
- [ ] **Step 5: Implement the localized acceptance email preview** using the submitted email and a placeholder activation route; make it explicit that no email is sent.
- [ ] **Step 6: Verify shared application flow** with `npm run test:e2e:demo`: submit a local demo application from `/[locale]/join`, click the mock receipt's “Open Admin inbox” link for client-side navigation, and find the same reference in the inbox.
- [ ] **Step 7: Verify reload behavior**: reloading the browser clears in-memory changes and the UI returns to seeded demo records; it must not claim the applicant record was persisted.
- [ ] **Step 8: Run E2E and accessibility checks** with `npm run test:e2e:demo`; expected: all review actions update visible mock state and no email network request is made.
- [ ] **Step 9: Commit** with message `feat: add admin application review and email preview`.

### Task 3: Build the student directory and student detail screen

**Files:**
- Create: `apps/web/src/app/[locale]/(admin)/admin/students/page.tsx`
- Create: `apps/web/src/app/[locale]/(admin)/admin/students/[id]/page.tsx`
- Create: `apps/web/src/features/admin/students/StudentDirectory.tsx`
- Create: `apps/web/src/features/admin/students/StudentAdminDetail.tsx`
- Reuse: `listDemoStudents()`, `getDemoStudentProfile()`.
- Test: `apps/web/tests/e2e/admin-students.spec.ts`

**Interfaces:**
- Directory consumes only synthetic student records from the demo store.
- Detail exposes the selected synthetic student's profile and summary fields only; use neutral placeholders for unresolved fields.
- Do not create or imply a real student record from an approved mock application unless the demo store explicitly models the relationship.

- [ ] **Step 1: Add failing E2E tests** for directory display, search, detail navigation, and the visible demo marker.
- [ ] **Step 2: Implement the student directory** with clear empty/search states and no unverified KPI summary.
- [ ] **Step 3: Implement the administrative student detail page** with profile overview and links to attendance history.
- [ ] **Step 4: Run E2E and responsive checks**; expected: all displayed identities are synthetic and the detail route works in both locales.
- [ ] **Step 5: Commit** with message `feat: add admin student directory`.

### Task 4: Build the attendance management interface

**Files:**
- Create: `apps/web/src/app/[locale]/(admin)/admin/attendance/page.tsx`
- Create: `apps/web/src/features/admin/attendance/AttendanceManagement.tsx`
- Reuse: `listDemoAttendance()`, `listDemoStudents()`.
- Test: `apps/web/tests/e2e/admin-attendance.spec.ts`

**Interfaces:**
- Attendance list is typed demo data with synthetic date/student and status fields.
- Filters may include student and date; do not introduce attendance thresholds, lateness calculations, or policy automation unless documented.
- Manual status changes update only the in-memory demo store and display a demo state marker.

- [ ] **Step 1: Add failing E2E tests** for seeded attendance records, student/date filters, empty results, and a mock status edit.
- [ ] **Step 2: Implement the attendance table/list** and accessible filter controls.
- [ ] **Step 3: Implement manual demo-only status update** with confirmation and visible feedback.
- [ ] **Step 4: Run E2E and axe checks** with `npm run test:e2e:demo`; expected: status changes are local, clearly demo-labelled, and reset after reload.
- [ ] **Step 5: Commit** with message `feat: add demo attendance management UI`.

### Task 5: Build news and public-content management screens

**Files:**
- Create: `apps/web/src/app/[locale]/(admin)/admin/news/page.tsx`
- Create: `apps/web/src/features/admin/news/NewsManagement.tsx`
- Create: `apps/web/src/features/admin/news/NewsEditor.tsx`
- Create: `apps/web/src/app/[locale]/(admin)/admin/content/page.tsx`
- Create: `apps/web/src/features/admin/content/ContentManagement.tsx`
- Reuse: `listDemoNews()` and current public content registry only for read-only reference where appropriate.
- Test: `apps/web/tests/e2e/admin-content.spec.ts`

**Interfaces:**
- News editor creates/edits mock records only; all fixtures and created examples carry a demo marker.
- Content management lists existing content categories and displays preview/edit affordances, but it must not write to `apps/web/src/content/registry.ts` or publish live institutional content.
- No fabricated real news, events, dates, partner claims, statistics, or program facts.

- [ ] **Step 1: Add failing E2E tests** for demo news list, edit/create form validation, preview state, and content category navigation.
- [ ] **Step 2: Implement news management** against the in-memory store; keep current real news collection empty unless source content exists.
- [ ] **Step 3: Implement a content-management overview** whose controls are labelled demo-only and do not mutate the public content registry.
- [ ] **Step 4: Run E2E and accessibility checks** with `npm run test:e2e:demo`; expected: demo-created announcements appear only in demo views and are not exposed as real public news.
- [ ] **Step 5: Commit** with message `feat: add admin news and content management UI`.

### Task 6: Build settings, staff, reports, activity, and overview screens

**Files:**
- Create: `apps/web/src/app/[locale]/(admin)/admin/settings/page.tsx`
- Create: `apps/web/src/features/admin/settings/PlatformSettings.tsx`
- Create: `apps/web/src/app/[locale]/(admin)/admin/staff/page.tsx`
- Create: `apps/web/src/features/admin/staff/StaffAndRoles.tsx`
- Create: `apps/web/src/app/[locale]/(admin)/admin/reports/page.tsx`
- Create: `apps/web/src/features/admin/reports/DemoReports.tsx`
- Create: `apps/web/src/app/[locale]/(admin)/admin/activity/page.tsx`
- Create: `apps/web/src/features/admin/activity/DemoActivity.tsx`
- Modify: `apps/web/src/app/[locale]/(admin)/admin/page.tsx`
- Test: `apps/web/tests/e2e/admin-overview-settings.spec.ts`

**Interfaces:**
- Settings controls represent UI preferences and non-policy demo examples only.
- Staff/roles screen must display unresolved role matrix as not configured; do not invent real roles or permission assignments.
- Reports use only clearly labelled sample records. CSV export, if added, must carry a demo filename/banner and synthetic data only.
- Activity history contains only generated mock actions, not invented institutional events.

- [ ] **Step 1: Add failing tests** for overview cards marked demo, settings display, unconfigured role matrix, and reports/activity empty or demo states.
- [ ] **Step 2: Implement overview cards** with labels such as `Demo data`; do not show invented live institution-wide totals.
- [ ] **Step 3: Implement settings and staff screens** using explicit `Not configured` states for open institutional decisions.
- [ ] **Step 4: Implement reports/activity views** with synthetic data, safe empty states, and optional clearly named demo-only export.
- [ ] **Step 5: Run all Admin E2E tests** with `npm run test:e2e:demo` across Arabic/English and mobile/desktop; expected: all routes render, no horizontal overflow, no serious/critical axe violations.
- [ ] **Step 6: Run typecheck, lint, unit tests, and production build**; expected: all pass.
- [ ] **Step 7: Commit** with message `feat: complete admin management frontend surfaces`.

---

## Completion check

- [ ] Admin navigation covers overview, applications, students, attendance, news, content, reports, staff, and settings.
- [ ] Application review uses only the approved status values.
- [ ] Approval leads only to a localized acceptance-email preview, never real sending.
- [ ] Student directory, attendance, news, content, staff, and settings use only synthetic/demo data or explicit unconfigured states.
- [ ] No protected-access or security claim appears before backend authorization exists.
- [ ] Every route is localized, responsive, keyboard operable, and noindex/nofollow.
- [ ] Run `npm run typecheck && npm run lint && npm run test:unit && npm run build && npm run test:e2e` from `apps/web`; expected: all pass.
