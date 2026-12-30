# Phase 7 Frontend Platform Design

**Date:** 2026-12-29  
**Status:** Approved by product owner — implementation completed in the frontend scope  
**Repository:** `Abdullah-AL-Ghoul/alqaser-digital-platform`  
**Target branch:** `preview/final-development-roadmap`  
**Roadmap phase:** 7 — Advanced Platform Features  
**Scope:** Frontend only. Backend and database work are explicitly deferred.

## 1. Intent

Extend the existing Alqaser public website into a unified frontend experience that supports three distinct surfaces:

1. The public website, where prospective students submit registration applications directly through the website.
2. A comprehensive administration workspace, where authorized staff will eventually manage student-related operations and site/platform settings.
3. A deliberately limited student profile, where an accepted student can view personal profile information, attendance/absence records, and the latest news/announcements.

This is **not an e-learning platform or LMS**. Students do not use this system to study courses, consume lessons, access educational materials, complete assignments, take quizzes, or view grades. The student-facing profile is an information and follow-up area only.

The current phase delivers the complete frontend experience using clearly marked demo data and mock interactions. Real persistence, authentication, authorization, and outbound email are deferred to the later backend/database work.

## 2. Product model and user journeys

### 2.1 Public website and student application

The existing public website remains the public entry point and retains its Arabic/English routes, content, SEO behavior, and visual identity.

The student application flow must be website-native:

1. A prospective student opens the registration page on the Alqaser website.
2. The student completes the registration form and provides a valid email address.
3. The form is submitted through the website interface, not through WhatsApp.
4. The request enters the administrative registration inbox with a pending-review state once the backend exists.
5. An administrator reviews the submitted details and chooses an administrative outcome.
6. When an administrator accepts the applicant, the system sends an acceptance email to the email address supplied in the application.
7. The accepted student can later access the limited student profile after the account-access/activation process is defined and implemented.

The application form should include, at minimum, the existing name and phone fields, a **required email field**, the relevant application/program selection when applicable, optional details, and the existing required acknowledgement. Validation must be localized and accessible.

The existing partner-request path is preserved as a separate public request type unless the product owner explicitly changes that existing behavior. Student admission and partner inquiries must not be conflated in the admin UI.

### 2.2 Administration workspace

The Admin Dashboard is the main operational workspace. It should organize the complete frontend surface for student administration and the current public-site/platform controls.

Core work areas:

- **Overview:** operational summary cards and recent activity. All values in this frontend phase are clearly identified as demo/sample data.
- **Registration inbox:** searchable and filterable incoming applications, status indicators, submission details, and an applicant detail view.
- **Application review:** review the submitted information, update the mock review state, and simulate approve/reject actions. Existing contract statuses may be represented: `PENDING`, `NEEDS_INFO`, `APPROVED`, `REJECTED`, and `WITHDRAWN`. Do not invent institutional review rules or auto-approve criteria.
- **Acceptance email preview:** on a mock approval action, show the recipient and a localized preview of the acceptance email. The interface must say that this is a preview and has not been sent. Actual delivery is a backend/email-provider responsibility.
- **Student directory and profiles:** browse demo student records and inspect a student's administrative profile. Use synthetic records only.
- **Attendance management:** inspect and manage demo attendance/absence records, with date and student filters and clear attendance states. Any scanning or attendance-verification workflow remains a prototype unless its operational rules are approved.
- **News and announcements:** create/edit/preview/publish-state UI for student-facing news. Published items are what the student profile's latest-news view consumes in the frontend mock.
- **Public-site content management:** frontend screens for the existing public content categories that need administrative management, while preserving current content-approval rules and never fabricating institutional copy, partners, news, metrics, or program facts.
- **Settings and administration:** structured screens for platform/site settings and staff/role/permission management. These are visual and interaction prototypes only; they do not enforce security or change real server settings.
- **Reports and activity history:** useful filters, summaries, and demo-only exports/activity records where supported by approved product requirements. Do not invent institutional KPIs or historical events.

The design may group these work areas into a clear sidebar/navigation hierarchy. It should not introduce unapproved operational policies, staff roles, approval matrices, attendance thresholds, or retention rules. Where policy is not documented, represent the setting as unconfigured or leave it out rather than silently deciding it.

### 2.3 Student profile

The Student Profile is intentionally small and focused. Its scope is:

- **My profile:** the student's own basic profile information.
- **Attendance and absence:** a summary and a readable record history for the student's attendance.
- **Latest news:** current student-facing announcements/news.

No courses, course catalogues, learning materials, lesson pages, video lessons, assignments, exams, quizzes, grades, certificates, or LMS-style learning progress are part of this student experience.

The student interface should not expose administrative data, other students' records, or administration settings. In this frontend-only phase, this is a UI boundary rather than a security guarantee; true access control must be implemented and tested in the deferred backend.

## 3. Goals

- Preserve and extend the current Next.js public website rather than replace it.
- Build a coherent Arabic-first, English-ready experience with correct RTL/LTR behavior.
- Deliver a complete, responsive, accessible frontend for the public site, Admin Dashboard, and limited Student Profile.
- Replace the current WhatsApp handoff in the student registration journey with a website-native application experience.
- Add a required email field to the student registration interface so the future acceptance notification has a verified destination supplied by the applicant.
- Demonstrate the application-to-review-to-acceptance-email-preview journey without pretending that data is saved centrally or that an email was sent.
- Keep the frontend boundaries and DTO/API contracts ready for later backend integration.
- Preserve the current public-site content integrity, design tokens, SEO behavior, and working public routes.

## 4. Non-goals

The following are explicitly outside this frontend phase:

- Implementing NestJS or any other backend service.
- Creating, migrating, or operating PostgreSQL or another database.
- Implementing real login, account activation, sessions, password management, role-based authorization, or security enforcement.
- Persisting application, student, attendance, news, settings, or audit data on a server.
- Sending actual acceptance/rejection emails or connecting an email provider.
- Uploading files to real object storage.
- Implementing real QR attendance validation or server-authoritative attendance changes.
- Building an LMS or adding learning-delivery features to the Student Profile.
- Deploying or promoting changes to Production, merging into protected branches, or changing deployment protection.

## 5. Anti-goals and integrity rules

- Do not redirect a student application to WhatsApp.
- Do not show a real submission receipt when the backend is unavailable.
- Do not label a mock application as institutionally received, accepted, rejected, or persisted.
- Do not label an email as sent when it is only a preview.
- Do not use real students' personal data in mock fixtures or screenshots.
- Do not imply that a public demo route is protected by authentication.
- Do not add courses, lessons, materials, assessments, grades, certificates, or other LMS features to the student profile.
- Do not invent admission criteria, attendance policy, institutional roles, notification policy, program facts, current partnerships, or unverified statistics.
- Do not weaken the existing public site's privacy, SEO, accessibility, or content-governance behavior.

## 6. Approaches considered

### Option A — Extend the existing Next.js application (selected)

Keep the current Next.js App Router application as the single frontend deployment. Add separate route layouts and feature modules for Admin and Student while reusing the existing design tokens, localization, shared components, and public-site shell where appropriate.

**Trade-off:** the repository must maintain clear boundaries between public, admin, and student features inside one application. In return, routing, deployment, localization, shared UI, and the future integration boundary remain simpler.

### Option B — Create separate frontend applications

Create distinct Next.js applications for public website, administration, and student profile.

**Trade-off:** this gives stronger application-level separation, but introduces additional deployment, shared-library, localization, and integration overhead before the backend exists. It duplicates work that can be shared safely at the frontend layer.

### Option C — Build the administration and student areas inside the public page shell

Add both experiences as ordinary public-site pages without distinct application layouts.

**Trade-off:** this is quickest initially, but it weakens navigation hierarchy, layout separation, and future auth boundaries. It is not suitable for a comprehensive administration workspace.

**Decision:** Option A is selected. It extends the working application while keeping each experience visually and structurally distinct. Options B and C do not fit the current single-repository, frontend-first goal as well.

## 7. Frontend architecture

### 7.1 Application and route structure

Retain the existing Next.js 16 / React 19 / TypeScript application in `apps/web` and the shared contracts package in `packages/contracts`.

Add locale-scoped routes alongside the current public routes:

- `/[locale]/admin` — administration overview and sub-routes.
- `/[locale]/student` — student profile and its sub-routes.
- Existing public URLs such as `/[locale]/join`, news, gallery, programs, and other current pages remain stable.

Use distinct layouts for the admin and student areas. Do not move or rename existing public routes merely to fit the new structure.

Suggested feature boundaries:

```text
apps/web/src/
├── app/[locale]/
│   ├── ...existing public routes
│   ├── admin/
│   │   ├── layout.tsx
│   │   └── ...admin routes
│   └── student/
│       ├── layout.tsx
│       └── ...student routes
├── features/
│   ├── applications/
│   ├── admin/
│   └── student/
├── components/
│   └── shared/
├── mocks/
└── lib/
    ├── api/
    └── ...
```

This is a logical boundary proposal, not a requirement to create empty folders or duplicate components. The builder should follow established repository conventions and keep dependencies flowing in one direction.

### 7.2 Shared experience system

Reuse the existing Alqaser design system: deep navy, warm ivory, restrained gold, official cyan as a supporting accent, Alexandria and IBM Plex Sans Arabic for Arabic, and Inter for English.

The public site should retain its current editorial/cinematic character. The Admin Dashboard may use a denser, task-oriented layout with a sidebar, top bar, tables, filters, status labels, detail panels, and forms. The Student Profile should be calmer and simpler, with a small navigation surface and prominent attendance/news summaries.

All areas must support:
- Arabic as the default language and correct RTL layout.
- English-ready localization and correct LTR layout.
- Responsive desktop, tablet, and mobile behavior.
- Keyboard navigation, visible focus, semantic structure, and accessible labels.
- Reduced-motion preferences.
- Consistent loading, empty, error, success, and confirmation states.

### 7.3 Mock data and interaction layer

Use synthetic fixtures and a clearly isolated mock service/adapter boundary. The frontend may simulate navigation, filters, form validation, review decisions, attendance display, content editing, and email preview.

Mock state is temporary and browser-local to the running frontend session; it is not a source of truth and must not be described as durable persistence. A refresh may reset demo changes. Do not use real applicant/student information in fixtures.

Every demo surface must display an unambiguous demo indicator. The UI should distinguish at least:
- Demo data.
- A mock action completed locally.
- A real backend action (not available in this phase).
- Email preview (not sent).

For the deployed public registration page, when no verified backend is connected, do not accept or claim a real application. Show a clear localized unavailable/preview state. In a local or explicitly enabled demo environment, the form may demonstrate the end-to-end mock path and add a synthetic/mock request to the in-memory administration inbox. It must not silently submit a visitor's personal information to a fake store.

### 7.4 Future API boundary

Keep all future server communication behind typed service adapters. The existing `packages/contracts/src/applications.ts` currently defines application fields for name, phone, details, optional program, and acknowledgement, but **does not define an applicant email field**. The current frontend form also does not request the email address and contains a WhatsApp fallback when the API base URL is absent.

The later integration work must:
- Add and validate a required applicant email field in the shared request contract and frontend form.
- Replace the WhatsApp fallback with the real website-to-API submission flow.
- Make the backend create the pending application and return an authoritative reference/status.
- On administrator approval, trigger a backend-managed acceptance email to the applicant's submitted email.
- Make email delivery status and failures observable to administrators without falsely equating approval with successful delivery.
- Define account activation/access to the Student Profile before exposing personal data to a real student.

No API endpoint, database schema, authentication design, email provider, or infrastructure is implemented or selected by this document.

## 8. Applicant review and acceptance interaction model

The frontend prototype should communicate the following distinct states:

1. **Draft / form validation:** applicant is completing the website form.
2. **Pending review:** the request appears in the admin inbox in demo mode only.
3. **Needs information:** an administrator can demonstrate the existing review state, without inventing an outbound communication channel.
4. **Approved:** the administrative decision is shown in the mock application record.
5. **Acceptance email preview:** recipient, subject, localized body, and application reference are displayed for review, with an explicit "not sent" status.
6. **Rejected / withdrawn:** the record can display the corresponding status. Automated rejection email is not part of the approved requirement in this document.

The actual email is sent only by the future backend after a confirmed approval action. The backend should own delivery, retry, de-duplication, and audit behavior. The frontend prototype must not fake those responsibilities.

## 9. Accessibility, privacy, and content integrity

- Use only synthetic student/applicant records in demo views.
- Avoid personal data in logs, sample exports, screenshots, and repository fixtures.
- Use proper form labels, validation summaries, field-level errors, and screen-reader announcements.
- Tables must have semantic headers and usable mobile alternatives.
- Destructive or consequential mock actions (approval, rejection, deletion) must require a clear confirmation step.
- Distinguish institutional facts from demonstration data.
- Preserve all existing approved public content and previously established governance rules.
- The Student Profile must not expose cross-student search or records.

This phase does not deliver security. Any real deployment of student/admin functionality with personal records requires server-side authentication, authorization, validation, and access controls in the deferred backend work.

## 10. Work sequence inside Phase 7

These are implementation workstreams within the existing roadmap phase, not new numbered roadmap phases:

1. Audit the current frontend, routing, shared UI, and API boundaries for the new surfaces.
2. Establish shared admin/student shells and reusable interaction primitives.
3. Implement the Admin Dashboard, prioritizing registration review and student management.
4. Implement the limited Student Profile (profile, attendance/absence, latest news only).
5. Update the public registration form for the website-native, email-required journey and remove WhatsApp handoff behavior.
6. Connect the mock application flow to the mock admin inbox and acceptance-email preview, including the approved activation-link message.
7. Implement the demo-only student account activation page and representative token-state screens.
8. Complete the remaining admin settings/content/news/attendance UI using documented requirements and synthetic data.
9. Document the future API/DTO integration points and explicitly mark unresolved institutional policies.
10. Hand off the completed frontend scope to **Phase 8 — Full QA & Release** for full route, interaction, responsive, accessibility, and performance verification.

Backend, database, real auth, and real email remain deferred and are not hidden prerequisites being implemented in parallel.

## 11. Acceptance criteria

The Phase 7 frontend scope is ready for Phase 8 only when:

- Existing public routes and bilingual behavior remain intact.
- The public registration form includes a required, validated email address.
- Student registration no longer redirects to WhatsApp.
- The actual deployed form never reports successful institutional receipt without a connected backend.
- The acceptance email design includes a secure, single-use, time-limited account-activation link; it never contains a pre-set password.
- A demo-only activation page lets the student enter and confirm a password and displays representative valid/expired/invalid/already-used link states without claiming to validate a real token or create an account.
- In an explicitly labelled local demo, a mock registration can be viewed in the admin inbox without using real personal data or claiming durable persistence.
- An administrator can open an application detail view and simulate an approval decision.
- Approval leads to a localized acceptance-email preview addressed to the applicant's supplied email, clearly marked **not sent**.
- The Admin Dashboard includes coherent UI for student records, attendance, news, content, and administrative settings within the approved product scope.
- The Student Profile contains only profile information, attendance/absence, and latest news/announcements.
- No LMS/course-delivery features appear in the Student Profile.
- No real login, data persistence, database writes, email sending, or security enforcement is claimed.
- Arabic RTL, English LTR, responsive layouts, keyboard accessibility, and reduced motion are verified.
- Unit, component, and browser tests cover the main public application, admin review, email preview, and student profile journeys.

## 12. Approved activation policy and remaining open decisions

**Student Profile activation:** after the administrator accepts an applicant, how should the student receive access to the profile?

Approved approach: the acceptance email contains a secure, single-use, time-limited account-activation link. The student opens the link and chooses their own password; the institution must never send a pre-set or default password in email. The frontend phase will implement the activation-page experience as a clearly labelled demo, including password-entry/confirmation UI and token-state screens (valid, expired, invalid, and already-used examples). It will not issue or validate real activation tokens, create accounts, or establish sessions. The deferred backend/auth implementation must generate, deliver, expire, and consume the activation token server-side, then enable the newly activated student to sign in to the Student Profile. This policy is approved by the product owner on 2026-12-29.

Other institutional policies that remain unresolved in the SRS/backlog—such as exact student data fields, staff role matrix, attendance rules, and retention settings—must remain explicit open decisions. The frontend may use neutral placeholder labels or omit unknown fields; it must not invent policy.

## 13. Builder decisions

Unless a choice changes product behavior or an institutional policy, the builder may choose the component composition, exact page breakdown, responsive breakpoints, table primitives, mock fixture format, and test organization. Prefer the repository's existing libraries and conventions. Add dependencies only when a clear requirement cannot be met with the current stack.

## 14. Approval boundary

This document is a design proposal only. Approval authorizes the next step—writing a detailed implementation plan—not implementation itself. No source code, dependencies, backend, database, or deployment behavior should be changed until this design is approved and the implementation plan is reviewed.


## 11. Implementation and verification record

- Product-owner approval was given on 2026-12-29.
- The frontend implementation is recorded on branch `preview/phase7-final-coverage`.
- GitHub Actions run [#148](https://github.com/Abdullah-AL-Ghoul/alqaser-digital-platform/actions/runs/52743166400) passed TypeScript, ESLint, unit/governance tests, production build, bundle analysis, Chromium installation, 51 standard browser E2E tests, 6 demo browser E2E tests, and QA artifact upload.
- QA artifact: `alqaser-preview-qa-148`.
- This does not implement or imply real authentication, authorization, persistence, database/API integration, or outbound email. Those remain deferred as specified.
