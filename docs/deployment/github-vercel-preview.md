# GitHub + Vercel Preview Deployment

## 1. GitHub repository

The repository target is `Abdullah-AL-Ghoul/alqaser-digital-platform` and the requested visibility is **Public**. Public institutional text and source photographs from the previously published website are included. Environment files, local databases, credentials, dependencies, build outputs, and local browser captures remain excluded.

Install GitHub CLI if needed:

```powershell
winget install --id GitHub.cli -e --source winget
gh auth login
```

Configure Git identity with your preferred display name and GitHub noreply email:

```powershell
git config --global user.name "Abdullah Al-Ghoul"
git config --global user.email "<your-github-noreply-email>"
```

From PowerShell at the repository root, run:

```powershell
.\scripts\publish-public-github.ps1
```

The script verifies the account, refuses to reuse an existing repository, scans staged paths for secrets/databases/runtime artifacts, displays the staged file list, and asks for the exact confirmation phrase before creating and pushing a public repository.

## 2. Vercel Git project (Preview-first)

Use team `abdallhalghoul200-1055s-projects` and import `Abdullah-AL-Ghoul/alqaser-digital-platform`. Create/link the project without assigning a custom domain.

Recommended settings:
- Project name: `alqaser-digital-platform`
- Framework: Next.js
- Root Directory: `apps/web`
- Include source files outside Root Directory: enabled (the app imports `packages/contracts`)
- Install Command: `npm ci`
- Build Command: `npm run build`
- Node.js: `26.x` (Vercel default for new projects; app engine accepts 24.x+)
- No custom domain for Preview

If the import wizard offers an immediate Production deployment, do not promote it. Link the project and use the dedicated Preview branch first.

## 3. Environment variables

Set the following for Preview and Production:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_PREVIEW_UNAPPROVED` | `false` |
| `NEXT_PUBLIC_ENABLE_DEV_MOCK_API` | `false` |
| `NEXT_PUBLIC_API_BASE_URL` | Leave unset until the real HTTPS NestJS API is deployed |
| `NEXT_PUBLIC_SITE_URL` | Leave unset on Preview; Vercel URL metadata is used |

Never place API secrets, session secrets, database URLs, or administrative tokens in `NEXT_PUBLIC_*` variables.

## 4. Push Preview branch

After the Git repository is connected to Vercel, run from the repository root:

```powershell
.\scripts\push-preview-branch.ps1
```

The script checks that the repository is public, the `origin` URL matches the expected repository, the working tree is clean, and the branch does not already exist. It never force-pushes.

Vercel should create a Preview deployment after it receives `preview/initial-public-site`.

## 5. Preview validation

- Confirm target is Preview, not Production.
- Verify `/ar` and `/en`.
- Verify `robots.txt` and `noindex` metadata for Preview.
- Verify original source photos load in hero, About, Partners, and Gallery.
- Verify all public source metrics remain separate and are not aggregated.
- Verify registration does not report success while the real API endpoint is unavailable.
- Inspect build logs, broken images, and browser console errors.

## 6. Security headers, CSP rollout & rollback

`apps/web/next.config.ts` serves:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`
- `Content-Security-Policy-Report-Only` (with `connect-src` scoped to `'self'` plus `NEXT_PUBLIC_API_BASE_URL` origin when set, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`, `frame-ancestors 'none'`).

**Promotion / rollback:**
1. Verify zero CSP violations in browser DevTools across `/ar` and `/en` routes on Vercel Preview.
2. Promote by renaming `Content-Security-Policy-Report-Only` to `Content-Security-Policy` in `apps/web/next.config.ts`.
3. Roll back immediately by renaming it back to `Content-Security-Policy-Report-Only` and redeploying.

## 7. Production gate & custom domain checklist (deferred pending decisions)

Production launch remains gated on explicit approval of:
1. **Final institutional domain** (currently deferred — leave `NEXT_PUBLIC_SITE_URL` unset on Preview).
   - Configure `NEXT_PUBLIC_SITE_URL=https://<approved-domain>` in Vercel Production env vars.
   - Add apex (`A`) / `www` (`CNAME`) DNS records in Vercel Domains and configure canonical host redirect (e.g., `www` → apex or vice versa).
   - Verify live `https://<approved-domain>/robots.txt` (`Allow: /`, `Disallow: /api/`, `Disallow: /*/privacy` while privacy remains a draft) and `/sitemap.xml` (both `/ar` and `/en` with `hreflang="x-default"`).
   - Verify HTTP → HTTPS redirect, `www` → canonical redirect, and localized 404 responses on `/ar/nonexistent` and `/en/nonexistent`.
2. **Approved privacy policy text** (`PRIVACY_SECTIONS` in `apps/web/src/content/registry.ts`; draft banner hides automatically once zero sections remain `pending_review`).
3. **English translation review** (remove the `/en` `Draft translation` notice banner once reviewed).
4. **Live NestJS registration API** (optional — WhatsApp handoff remains the approved interim default).
5. **Remote GitHub Actions CI green on `main`** after pushing local commits.

## 8. Rollback reference

- Pre-Phase-1 local `main` baseline: `ca6093a`.
- FAQ E2E merge commit: `622f782`.
- After launch, roll back in Vercel Deployments (`Promote to Production` on the prior verified deployment) or revert the release commit on `main`.
