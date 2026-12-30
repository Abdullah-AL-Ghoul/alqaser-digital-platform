# Phase 7 Website Registration & Application Intake Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the existing WhatsApp handoff with a bilingual website-native registration request that requires an email address and can create a clearly labelled in-memory demo application for the Admin Dashboard.

**Architecture:** Keep `ApplicationFormClient` and the current API adapter boundary. Add email to the shared request DTO and localized validation. With a real configured API, submit through the existing typed client; with the explicitly enabled local demo flag, add a synthetic/demo request to the shared in-memory store; otherwise show a localized unavailable error and never report success.

**Tech Stack:** Next.js 16, React 19, TypeScript strict, Zod 4, existing form components, shared contracts package, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-29-phase-7-frontend-platform-design.md`

## Global Constraints

- Student registration happens on the website; do not redirect to WhatsApp.
- Applicant email is required and must be validated before submission.
- Keep partner requests distinct from student applications.
- Only an explicitly enabled non-production demo may generate a mock receipt.
- A live request requires a configured API; a missing endpoint must produce an honest unavailable state.
- Never claim that a mock request was saved by Alqaser or received by the institution.
- Do not store applicant form contents in localStorage, IndexedDB, cookies, or any persistent browser store.

## Review Focus

- Empty or whitespace-only email must fail before submission; test field-level validation.
- Invalid email formats must fail for both Arabic and English; test equivalent localized error.
- The no-API/no-demo path must remain on the website and show an unavailable state; intercept and fail any request/navigation to `wa.me`.
- The demo path must return a `DEV-MOCK` reference and add the same record visible to Admin during same-tab client navigation; test the shared store integration.
- A partner inquiry must preserve its existing request type and must not be rendered as a student admission; test the type field and admin inbox filter.

---

### Task 1: Extend the registration DTO with email

**Files:**
- Modify: `packages/contracts/src/applications.ts`
- Verify exports: `packages/contracts/src/index.ts`
- Modify documentation: `docs/frontend/api-integration-contracts.md`
- Compile-time assertion: `apps/web/src/lib/api/application-contracts.type-test.ts`

**Interfaces:**
- Add required `email: string` to `CreateRegistrationRequestDto`.
- Keep `ApplicationRequestType` and `ApplicationStatus` unchanged.
- Do not invent backend implementation or database fields; document the required future API contract field only.

- [x] **Step 1: Write a contract test** that confirms the exported TypeScript contract requires an email property and the integration document describes it as required.
- [x] **Step 2: Run the focused contract test**; expected: FAIL until the contract and integration document are updated.
- [x] **Step 3: Add `email: string`** to `CreateRegistrationRequestDto` and document the future endpoint's email validation/response expectations without claiming the endpoint exists.
- [x] **Step 4: Run `npm run typecheck`** from `apps/web`; expected: report all call sites that must now supply email, then fix only those frontend call sites in subsequent steps.
- [x] **Step 5: Commit** with message `feat: require applicant email in registration contract`.

### Task 2: Add bilingual email field and validation

**Files:**
- Modify: `apps/web/src/features/applications/ApplicationFormClient.tsx`
- Modify: `apps/web/src/content/ar/ui.ts`
- Modify: `apps/web/src/content/en/ui.ts`
- Reuse: `apps/web/src/components/forms/FormFields.tsx`
- Test: `apps/web/tests/e2e/public-site.spec.ts`

**Interfaces:**
- Add component state `email: string`.
- Add a required Zod email rule using localized dictionary messages.
- Add a visible required `FormField` with `TextInput type="email"`, autocomplete `email`, and proper error association.
- Keep `type`, `fullName`, `phone`, `details`, `programSlug`, and acknowledgement behavior intact.

- [x] **Step 1: Add failing Playwright cases** for empty email, whitespace email, invalid email, and valid email on `/ar/join` and `/en/join`.
- [x] **Step 2: Run the targeted tests** with `cd apps/web && npm run test:e2e -- --grep "email validation"`; expected: FAIL before the field exists.
- [x] **Step 3: Add Arabic and English labels/errors** to the dictionary shape and render the email field before the phone/details fields.
- [x] **Step 4: Extend the Zod schema** so `email.trim()` is required and passes `z.string().email()`; whitespace must not pass.
- [x] **Step 5: Run the focused E2E suite**; expected: all email validation cases pass in both locales.
- [x] **Step 6: Run `npm run typecheck && npm run lint`**; expected: both pass.
- [x] **Step 7: Commit** with message `feat: add required email to student application form`.

### Task 3: Remove WhatsApp handoff and integrate the shared demo store

**Files:**
- Modify: `apps/web/src/lib/api/applicationsApi.ts`
- Modify: `apps/web/src/features/applications/ApplicationFormClient.tsx`
- Reuse: `apps/web/src/lib/config/env.ts` (`isPlatformDemoEnabled`)
- Reuse: `apps/web/src/mocks/platformDemoStore.ts`
- Test: `apps/web/tests/e2e/public-site.spec.ts`
- Test: `apps/web/tests/e2e/registration-demo-flow.spec.ts` (new)

**Interfaces:**
- `getApplicationSubmissionMode(): 'live' | 'dev_mock' | 'unconfigured'`.
- `submitApplicationRequest(dto): Promise<CreateRegistrationRequestResponse>`.
- In `dev_mock`, call `createDemoApplication(dto)` and return the created record's reference/status with `mode: 'dev_mock'`.
- In `unconfigured`, throw the existing `ENDPOINT_UNAVAILABLE` error.
- In `live`, continue to call `POST /api/v1/public/registration-requests` through `apiRequest`.

- [x] **Step 1: Replace the existing WhatsApp E2E test** with a regression test asserting submission does not navigate to `wa.me`, does not emit a `wa.me` request, and remains on the website.
- [x] **Step 2: Run the replaced test**; expected: it fails against the current WhatsApp fallback, proving the regression is covered.
- [x] **Step 3: Remove the WhatsApp URL/message construction branch** from `ApplicationFormClient.tsx`; route all valid submissions through `submitApplicationRequest`.
- [x] **Step 4: Wire the dev-mock adapter to `createDemoApplication`** so the mock receipt and Admin inbox refer to the same in-memory record.
- [x] **Step 5: Keep the unconfigured path honest**: show the existing localized unavailable state; never show receipt/success when no API and demo flag are present.
- [x] **Step 6: Add a demo-only “Open Admin inbox” link to the mock receipt** (never render it for a live receipt or an unavailable submission); verify that its destination is `/${locale}/admin/applications`. The Admin route and cross-feature journey are tested in Plan 3 after that route exists.
- [x] **Step 7: Run the default Playwright suite** with `npm run test:e2e`; expected: the no-backend/no-demo flow stays on the website, shows the unavailable state, and emits no `wa.me` request.
- [x] **Step 8: Run the demo Playwright suite** with `npm run test:e2e:demo -- --grep "registration demo"`; expected: a labelled mock receipt is produced and the shared store contains the new `PENDING` application.
- [x] **Step 9: Run `npm run typecheck && npm run lint && npm run test:unit`**; expected: all pass.
- [x] **Step 10: Commit** with message `feat: submit student applications through website`.

### Task 4: Update public-facing copy and integration documentation

**Files:**
- Modify: `apps/web/src/content/ar/ui.ts`
- Modify: `apps/web/src/content/en/ui.ts`
- Modify: `docs/frontend/api-integration-contracts.md`
- Modify: `README.md` (its current registration section documents the WhatsApp fallback and must be corrected)
- Test: `apps/web/tests/e2e/public-site.spec.ts`

- [x] **Step 1: Add assertions** that the student form CTA and form description describe website submission and no longer refer to sending through WhatsApp.
- [x] **Step 2: Update Arabic and English copy** so the applicant understands that submitting an application is not final acceptance and that the supplied email is the address for future status/acceptance communication.
- [x] **Step 3: Update the integration contract documentation** with required `email`, pending review, and the future acceptance-email responsibility; explicitly say that the endpoint and email delivery are not implemented in this frontend phase.
- [x] **Step 4: Run public route E2E and axe checks**; expected: no WhatsApp handoff copy or behavior, both localized pages remain accessible.
- [x] **Step 5: Commit** with message `docs: clarify website registration and email integration`.

---

## Completion check

- [x] The form requests name, email, phone, relevant application type/program, optional details, and acknowledgement.
- [x] Email is required, localized, and validated.
- [x] No code path redirects to WhatsApp.
- [x] Missing backend + disabled demo returns an unavailable state without a false receipt.
- [x] Enabled local demo creates an in-memory `PENDING` application shared with Admin.
- [x] Partner requests remain separate.
- [x] Arabic and English browser tests pass.
- [x] Run `npm run typecheck && npm run lint && npm run test:unit && npm run build` from `apps/web`; expected: all pass.


## Phase 7 verification record

- GitHub Actions run [#148](https://github.com/Abdullah-AL-Ghoul/alqaser-digital-platform/actions/runs/52743166400): TypeScript, ESLint, unit/governance tests, production build, bundle analysis, 51 standard browser E2E tests, 6 demo browser E2E tests, and QA artifact upload all passed.
- The demo receipt displays the generated `DEMO-APP-####` reference; the same value is verified in the Admin inbox.
- The demo request and acceptance-email preview are in-memory only. The preview is not sent, and reloading clears the submitted demo application.
- Real API/database integration and email delivery are deferred.
