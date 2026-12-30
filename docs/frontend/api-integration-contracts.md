# API Integration Contracts — Frontend Boundary (`FE-P1` / `FE-P2`)

**Architecture:** Next.js frontend communicates exclusively with the future NestJS REST API (`/api/v1`) via the centralized client in `apps/web/src/lib/api/client.ts`. Direct browser-to-PostgreSQL connections are prohibited.  
**Shared DTOs:** `packages/contracts/src/` (`applications.ts`, `content.ts`, `auth.ts`).  
**Current repository state:** The legacy Express/SQLite prototype (`server.js`, static `public/`, and `alqaser.db`) was intentionally excluded from this deployment repository. It is retained only in the separately supplied original archive and **is NOT part of the Next.js production platform** per SRS v1.0 §2.1.

## 1. Environment Configuration

| Variable | Scope | Purpose | Default |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public | Canonical origin for metadata, hreflang, sitemap, OG | unset on Preview (uses `VERCEL_URL`); set approved domain for Production |
| `NEXT_PUBLIC_API_BASE_URL` | Public | Base URL for NestJS API (e.g. `https://api.alqaser.org`) | unset (`unconfigured`) |
| `NEXT_PUBLIC_ENABLE_DEV_MOCK_API` | Dev only | Enables labeled mock submission receipt when `NODE_ENV !== 'production'` | `false` |
| `NEXT_PUBLIC_PREVIEW_UNAPPROVED` | Review only | Shows flagged source content/photos with review badges for QA | `false` |

> Never store server secrets, session secrets, database credentials, or `ADMIN_TOKEN` in any `NEXT_PUBLIC_*` variable.

## 2. Proposed / Required Public Endpoints (SRS v1.0 §12.3 & §12.5)

| Method & Path | Status in Repo | Frontend Adapter / Dependency | Notes |
|---|---|---|---|
| `POST /api/v1/public/registration-requests` | **Not implemented** (backend dependency) | `apps/web/src/lib/api/applicationsApi.ts` | Requires `Idempotency-Key` header, rate limiting, server-side Zod/DTO validation (`name: 3..80`, `phone: /^\+?\d{9,15}$/`, `details: <=600`, `privacyAcknowledged: true`). Returns `201 Created` with `{ data: { id, referenceCode, status: "PENDING", submittedAt }, meta: { requestId } }`. |
| `GET /api/v1/public/programs` | **Not implemented** | `packages/contracts/src/content.ts` | Returns published & approved programs only (`FR-PUB-002`). |
| `GET /api/v1/public/programs/:slug` | **Not implemented** | `ProgramSummaryDto` | Returns `404` for drafts/archived items. |
| `GET /api/v1/public/news` | **Not implemented** | `NewsPostSummaryDto` | Paginated (`?page=1&limit=20`). |
| `GET /api/v1/public/partners` | **Not implemented** | `PartnerDto` | Approved partners with verified logo rights only. |
| `GET /api/v1/public/content/:slug` | **Not implemented** | CMS pages (`privacy`, `about`) | Published locale translations only. |

### Production Safety Behavior for `POST /api/v1/public/registration-requests`
- **Current interim decision (`2026-12-30`, Decision #6):** `NEXT_PUBLIC_API_BASE_URL` remains unset, so `ApplicationFormClient.tsx` operates in `unconfigured` mode and hands the visitor off to the institution's published WhatsApp channel (`wa.me/972567793668`). No backend receipt or database save is claimed; the visitor must press Send in WhatsApp.
- When `NEXT_PUBLIC_API_BASE_URL` is unset, `next.config.ts` keeps CSP `connect-src` scoped strictly to `'self'`. When an HTTPS API origin is later configured, `next.config.ts` adds only that origin to `connect-src`.
- At the adapter boundary (`submitApplicationRequest()`), calling without a configured API in production throws `ApiClientError(503, 'ENDPOINT_UNAVAILABLE', ...)`. **No `localStorage` fallback and no fake success state exist in production.**
- When `NEXT_PUBLIC_ENABLE_DEV_MOCK_API=true` in development (`NODE_ENV !== 'production'`), the UI displays an explicit `DEV MOCK` warning banner and tags the mock receipt clearly.

## 3. Reserved Future Auth Endpoints (Student Portal & Admin — SRS v1.0 §12.2)

Defined in `apps/web/src/lib/api/authContracts.ts` and `packages/contracts/src/auth.ts` for future FE-P3 phases (opaque HttpOnly cookies + CSRF token, zero browser-side JWT storage):

- `GET /api/v1/auth/csrf`
- `POST /api/v1/auth/login`
- `GET /api/v1/auth/me`
- `POST /api/v1/auth/logout`
- `POST /api/v1/auth/activate`
- `POST /api/v1/auth/password/forgot`
- `POST /api/v1/auth/password/reset`

No portal/login UI is exposed on the public website until the NestJS authentication module is implemented and security-tested.

## 4. Standard Error Envelope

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
