# API Integration Contracts — Frontend Boundary (`FE-P1` / `FE-P2`)

**Architecture:** Next.js frontend communicates exclusively with the future NestJS REST API (`/api/v1`) via the centralized client in `apps/web/src/lib/api/client.ts`. Direct browser-to-PostgreSQL connections are prohibited.  
**Shared DTOs:** `packages/contracts/src/` (`applications.ts`, `content.ts`, `auth.ts`).  
**Current repository state:** The legacy Express/SQLite prototype (`server.js`, static `public/`, and `alqaser.db`) was intentionally excluded from this deployment repository. It is retained only in the separately supplied original archive and **is NOT part of the Next.js production platform** per SRS v1.0 §2.1.

## 1. Environment Configuration

| Variable | Scope | Purpose | Default |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical origin for metadata, hreflang, sitemap, OG | unset on Preview (uses `VERCEL_URL`); set approved domain for Production |
| `NEXT_PUBLIC_API_BASE_URL` | Public | Base URL for NestJS API (e.g. `https://api.alqaser.org`) | unset (`unconfigured`) |
| `NEXT_PUBLIC_ENABLE_DEV_MOCK_API` | Local / explicitly opted-in Preview only | Enables clearly labelled in-memory frontend demo interactions; Vercel Production is always disabled | `false` |
| `NEXT_PUBLIC_PREVIEW_UNAPPROVED` | Review only | Shows flagged source content/photos with review badges for QA | `false` |

> Never store server secrets, session secrets, database credentials, or `ADMIN_TOKEN` in any `NEXT_PUBLIC_*` variable.

## 2. Proposed / Required Public Endpoints (SRS v1.0 §12.3 & §12.5)

| Method & Path | Status in Repo | Frontend Adapter / Dependency | Notes |
|---|---|---|---|
| `POST /api/v1/public/registration-requests` | **Not implemented** (backend dependency) | `apps/web/src/lib/api/applicationsApi.ts` | Requires `Idempotency-Key` header, rate limiting, server-side Zod/DTO validation (`name: 3..80`, required applicant `email` with server-side email validation, `phone: /^\+?\d{9,15}$/`, `details: <=600`, `privacyAcknowledged: true`). Returns `201 Created` with `{ data: { id, referenceCode, status: "PENDING", submittedAt }, meta: { requestId } }`. |
| `GET /api/v1/public/programs` | **Not implemented** | `packages/contracts/src/content.ts` | Returns published & approved programs only (`FR-PUB-002`). |
| `GET /api/v1/public/programs/:slug` | **Not implemented** | `ProgramSummaryDto` | Returns `404` for drafts/archived items. |
| `GET /api/v1/public/news` | **Not implemented** | `NewsPostSummaryDto` | Paginated (`?page=1&limit=20`). |
| `GET /api/v1/public/partners` | **Not implemented** | `PartnerDto` | Approved partners with verified logo rights only. |
| `GET /api/v1/public/content/:slug` | **Not implemented** | CMS pages (`privacy`, `about`) | Published locale translations only. |

### Production Safety Behavior for `POST /api/v1/public/registration-requests`
- When `NEXT_PUBLIC_API_BASE_URL` is unset and demo mode is disabled, submitting a valid form throws `ApiClientError(503, 'ENDPOINT_UNAVAILABLE', ...)`, stays on the website, and displays a localized unavailable state. No WhatsApp handoff, browser-storage fallback, or fake receipt is used.
- When `NEXT_PUBLIC_ENABLE_DEV_MOCK_API=true` in local development or an explicitly opted-in Vercel Preview environment, the frontend creates the request using the shared in-memory demo store and returns that record's `DEMO-APP` reference in a clearly labelled demo receipt. These records reset on reload and are never persisted to browser storage or a database.
- Vercel Production is fail-closed even when the public demo flag is accidentally set to `true`.
- The applicant email is part of the future API contract. It will be the destination for the backend-managed acceptance email after administrative approval. Email delivery, retries, and activation-token issuance are not implemented in this frontend-only phase.

## 3. Required Applicant Email & Future Acceptance Notification

- `CreateRegistrationRequestDto.email` is required and validated by the website form before submission. The client and future API contract both require email validation.
- The supplied email is the future notification destination after an administrator approves a student application.
- The future backend is responsible for sending an acceptance email containing a secure, single-use, time-limited activation link. It must never send a preset/default password.
- The Admin frontend phase displays a localized acceptance-email preview labelled **not sent**. It does not connect an email provider or claim that a message was delivered.
- The registration endpoint and outbound email service remain unimplemented backend dependencies.

## 4. Reserved Future Auth Endpoints (Student Portal & Admin — SRS v1.0 §12.2)

Defined in `apps/web/src/lib/api/authContracts.ts` and `packages/contracts/src/auth.ts` for future FE-P3 phases (opaque HttpOnly cookies + CSRF token, zero browser-side JWT storage):

- `GET /api/v1/auth/csrf`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `POST /api/v1/auth/logout`
- `POST /api/v1/auth/activate`
- `POST /api/v1/auth/password/forgot`
- `POST /api/v1/auth/password/reset`

No portal/login UI is exposed on the public website until the NestJS authentication module is implemented and security-tested.

## 5. Standard Error Envelope

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Safe localized message without stack trace",
    "fields": [{ "field": "phone", "code": "INVALID_FORMAT" }]
  },
  "meta": {
    "requestId": "req_..."
  }
}
```
