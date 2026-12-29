# Phase 7 Student Profile & Account Activation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the deliberately limited Student Profile and the approved demo-only account-activation experience based on a secure, single-use, time-limited activation-link concept.

**Architecture:** Implement Student routes in a separate localized layout with no public or admin navigation. The demo profile reads one synthetic current-student fixture from the shared in-memory store and shows only profile information, attendance/absence, and latest news. The activation page demonstrates password selection and representative token states without accepting or validating a real token or creating an account.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript strict, Tailwind CSS 4, existing form components, Zod 4, Lucide React, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-29-phase-7-frontend-platform-design.md`

## Global Constraints

- Student Profile scope is limited to profile, attendance/absence, and latest news/announcements.
- Do not add courses, lessons, learning materials, assignments, quizzes, grades, certificates, or learning progress.
- Demo student, attendance, and news records must be synthetic and visibly marked as demo.
- No login, session, password persistence, backend, or database is implemented.
- The activation flow is an approved product design, but real token issuance/validation and account creation remain deferred.
- Never send a preset/default password by email.
- Student routes and activation route must be noindex/nofollow.
- Student UI must not expose admin navigation or other students' records.
- No demo password may be stored in state beyond the current form interaction, local storage, cookies, or mock store.

## Review Focus

- Student pages must expose only the current demo student's own profile and not a directory of students; test the rendered links/data.
- No LMS content may appear in the Student navigation or page body; assert forbidden labels/routes are absent.
- Attendance/absence summaries must derive from sample records without inventing policy, percentages, thresholds, or institutional claims; test empty and populated states.
- News cards must be explicitly sample/demo and must not imply real announcements; test badges and content source.
- Valid/expired/invalid/already-used activation examples must be presentation states only; submitting the password form must never call a network endpoint, set a cookie, or claim that an account was created.

---

### Task 1: Build the localized Student Profile shell and navigation

**Files:**
- Create: `apps/web/src/app/[locale]/(student)/student/layout.tsx`
- Create: `apps/web/src/app/[locale]/(student)/student/page.tsx`
- Create: `apps/web/src/features/student/StudentShell.tsx`
- Create: `apps/web/src/features/student/StudentNavigation.tsx`
- Modify: `apps/web/src/content/ar/ui.ts`
- Modify: `apps/web/src/content/en/ui.ts`
- Test: `apps/web/tests/e2e/student-navigation.spec.ts`

**Interfaces:**
- Student layout validates locale, sets noindex/nofollow, and renders `DemoModeBanner`.
- `StudentShell({ locale, children })` provides a calm, minimal top navigation.
- `StudentNavigation({ locale, activePath })` includes only overview, profile, attendance, and news.
- The route has no Admin links or public marketing navigation.

- [ ] **Step 1: Add failing E2E tests** for `/ar/student` and `/en/student`, correct lang/dir, demo notice, no public/admin shell, noindex/nofollow, and only four allowed navigation destinations.
- [ ] **Step 2: Run the targeted test**; expected: FAIL because Student routes do not exist.
- [ ] **Step 3: Implement the Student shell and navigation** using existing visual tokens and localized dictionary entries.
- [ ] **Step 4: Run the navigation suite with `npm run test:e2e:demo` and axe checks** at mobile and desktop widths; expected: no overflow or serious/critical accessibility violations.
- [ ] **Step 5: Commit** with message `feat: add localized student profile shell`.

### Task 2: Implement profile and attendance/absence pages

**Files:**
- Create: `apps/web/src/app/[locale]/(student)/student/profile/page.tsx`
- Create: `apps/web/src/features/student/profile/StudentProfileView.tsx`
- Create: `apps/web/src/app/[locale]/(student)/student/attendance/page.tsx`
- Create: `apps/web/src/features/student/attendance/StudentAttendanceView.tsx`
- Reuse: `getDemoStudentProfile()`, `listDemoAttendance()`.
- Test: `apps/web/tests/e2e/student-profile-attendance.spec.ts`

**Interfaces:**
- Profile view consumes exactly one current synthetic student record.
- Attendance view consumes attendance records for that same demo student only.
- State labels are localized and neutral; no attendance policy, minimum attendance percentage, lateness threshold, or consequences are inferred.

- [ ] **Step 1: Add failing tests** for profile fields, empty/populated attendance history, RTL/LTR, and the demo marker.
- [ ] **Step 2: Implement profile overview** with only known sample fields and omit any field not grounded in the approved data contract.
- [ ] **Step 3: Implement attendance summary/history** using records from the shared demo store; do not calculate policy-based ratings or disciplinary states.
- [ ] **Step 4: Run the focused E2E with `npm run test:e2e:demo` and axe checks**; expected: one synthetic student only, no links to other students, all status/date labels accessible.
- [ ] **Step 5: Commit** with message `feat: add student profile and attendance views`.

### Task 3: Implement latest student news

**Files:**
- Create: `apps/web/src/app/[locale]/(student)/student/news/page.tsx`
- Create: `apps/web/src/features/student/news/StudentNewsFeed.tsx`
- Reuse: `listDemoNews()`.
- Test: `apps/web/tests/e2e/student-news.spec.ts`

**Interfaces:**
- Feed shows only news items published in the demo store for this mock experience.
- Every fixture carries a `Demo` marker and sample copy; it must not read or write unapproved real news.
- Empty state is localized and does not create fabricated announcements.

- [ ] **Step 1: Add failing tests** for demo news items, visible sample markers, and empty state.
- [ ] **Step 2: Implement the feed** with readable date/title/summary hierarchy and no admin edit controls.
- [ ] **Step 3: Run E2E with `npm run test:e2e:demo` and axe checks**; expected: sample content is visibly demo-only and no public news records are fabricated.
- [ ] **Step 4: Commit** with message `feat: add student latest news view`.

### Task 4: Build the demo-only activation page

**Files:**
- Create: `apps/web/src/app/[locale]/(account)/layout.tsx`
- Create: `apps/web/src/app/[locale]/(account)/activate/page.tsx`
- Create: `apps/web/src/features/account-activation/AccountActivationForm.tsx`
- Create: `apps/web/src/features/account-activation/ActivationStatePanel.tsx`
- Modify: `apps/web/src/content/ar/ui.ts`
- Modify: `apps/web/src/content/en/ui.ts`
- Reuse: `DemoModeBanner`, `FormField`, `TextInput`, `Button`.
- Test: `apps/web/tests/e2e/account-activation.spec.ts`

**Interfaces:**
- Route: `/[locale]/activate?demoState=valid|expired|invalid|used`; absent/unknown state defaults to an explicit demo placeholder, not valid-token assumption.
- `ActivationStatePanel({ state, locale })` displays localized representative states.
- `AccountActivationForm` validates password and confirmation for presentation only. On submit it displays a demo completion acknowledgement such as `Demo only — no account was created`.
- Do not send activation tokens/passwords over network, place secrets in query strings, set cookies, or persist the password.

- [ ] **Step 1: Add failing tests** for valid/expired/invalid/used visual states, required password fields, password mismatch, and absence of network/cookie/session side effects.
- [ ] **Step 2: Run the targeted activation test**; expected: FAIL because the route does not exist.
- [ ] **Step 3: Implement the Account route-group layout** with a skip link and one main landmark, then implement the noindex activation route with a clear demo banner and query-controlled sample states only.
- [ ] **Step 4: Implement password and confirmation fields** with accessible labels/errors; on submit, clear the password fields and show a non-account-creation demo acknowledgment.
- [ ] **Step 5: Assert no fetch/XHR request, cookie write, or authentication redirect occurs** during activation form submission.
- [ ] **Step 6: Run E2E with `npm run test:e2e:demo` and axe checks** in Arabic and English; expected: all four sample states and validation behaviors pass with no serious/critical accessibility violations.
- [ ] **Step 7: Commit** with message `feat: add demo account activation experience`.

---

## Completion check

- [ ] Student navigation contains only overview, profile, attendance, and news.
- [ ] Student profile shows only one synthetic student's own profile.
- [ ] Attendance and absence are displayed without invented thresholds or policy.
- [ ] Latest news is explicitly demo-only and no fabricated real announcement is published.
- [ ] No LMS functionality appears anywhere in the Student Profile.
- [ ] Activation email preview uses the approved link concept; activation UI never validates real tokens or creates accounts.
- [ ] No password/token is persisted or sent.
- [ ] All routes support Arabic RTL, English LTR, noindex/nofollow, responsive layouts, keyboard accessibility, and reduced motion.
- [ ] Run `npm run typecheck && npm run lint && npm run test:unit && npm run build && npm run test:e2e` from `apps/web`; expected: all pass.
