# Phase 7 Frontend Execution Plan — Index

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement these plans task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver the approved Phase 7 frontend scope in independently testable increments while keeping backend, database, real authentication, and email delivery deferred.

**Architecture:** Extend the existing Next.js 16 / React 19 application. Preserve public URLs, create distinct public/admin/student/account route layouts, and share typed demo adapters and UI primitives. All demo records are synthetic and in-memory only.

**Tech Stack:** Next.js App Router, React 19, TypeScript strict, Tailwind CSS 4, Zod 4, Radix UI primitives already installed, Lucide React, Playwright, Node test runner.

**Spec:** `docs/superpowers/specs/2026-12-29-phase-7-frontend-platform-design.md`

## Global Constraints

- Implement frontend only; do not scaffold or modify backend, database, migrations, hosting, or email infrastructure.
- Keep the current public website routes and Arabic/English behavior stable.
- Student Profile contains only profile information, attendance/absence, and latest news/announcements.
- Do not build LMS functionality: no courses, lessons, materials, assignments, quizzes, grades, certificates, or learning progress.
- Student registration is website-native and requires a valid email address; never redirect it to WhatsApp.
- A mock submission, approval, activation, or email preview must never be described as a real institutional action.
- Only synthetic demo people and sample data may appear in the demo surfaces.
- Use the existing dependency set unless a concrete requirement cannot be met by the installed stack.
- Keep Admin, Student, and Activation routes noindex/nofollow.
- Do not change `main`, release branches, production deployment settings, Vercel protection, or production environment variables.

## Review Focus

- A hosted production build with no API must never report a registration as received; the owned test is the public form's unavailable state and a production-mode mock-gate test.
- A malformed, empty, or whitespace-only applicant email must fail client validation; the owned test is Task 2's email-validation browser test.
- A demo application must remain visibly marked as demo and must not survive a full page reload as durable storage; the owned test is Task 2's mock-receipt and reload behavior test.
- The activation preview must not claim that a real token was validated or a real account was created; the owned test is Plan 4's token-state and submit behavior tests.
- Arabic RTL and English LTR must work on every admin, student, and activation route without public-site navigation leaking into those layouts; the owned tests are Plans 1, 3, and 4 route/layout suites.

---

## Plan Order

| Order | Plan | Independent deliverable | Depends on |
|---|---|---|---|
| 1 | [Shared Frontend Foundation & Demo Data](2026-12-29-phase-7-shared-foundation-plan.md) | Isolated route shells, safe demo gate, typed mock store, shared UI foundations | Approved design spec |
| 2 | [Website Registration & Application Intake](2026-12-29-phase-7-registration-plan.md) | Website-native email-required form and demo application intake; no WhatsApp handoff | Plan 1 |
| 3 | [Admin Dashboard](2026-12-29-phase-7-admin-plan.md) | Comprehensive admin frontend for application review, students, attendance, news, content, and settings | Plans 1–2 |
| 4 | [Student Profile & Account Activation](2026-12-29-phase-7-student-plan.md) | Limited student profile and demo activation-link experience | Plans 1–3 |

## Dependency and completion rules

1. Complete each plan's tests and commit its tasks before starting the next plan.
2. The registration intake adapter and Admin Dashboard must use the same in-memory demo store so a newly submitted demo request appears in the admin inbox during client-side navigation.
3. Admin approval changes only demo state and opens an acceptance-email preview. The preview contains the approved time-limited activation-link concept but is never sent.
4. Student activation accepts no real token, creates no real account, stores no password, and starts no authenticated session.
5. If browser navigation reloads the page, demo state may reset. Do not add localStorage, IndexedDB, cookies, or another persistence mechanism as a substitute for the deferred backend.
6. After all four plans, run the full repository quality gate and hand the completed Phase 7 frontend to **Phase 8 — Full QA & Release**. Phase 8 remains the official final QA/release phase, not part of a renamed Phase 7.

## Execution handoff

Product-owner approval was given on 2026-12-29. The four plans have now been executed on `preview/phase7-final-coverage`. Registration, Admin, Student, and Activation share the typed in-memory demo store where required. CI run #148 passed all standard and demo browser checks. Two student empty-state browser assertions remain open and are listed in the Student plan; they do not conceal missing UI branches. Backend, database, real authentication/authorization, and outbound email remain deferred. The branch is ready for review against `preview/final-development-roadmap`; no merge or production deployment is implied.
