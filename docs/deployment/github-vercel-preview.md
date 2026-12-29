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

## 6. Production gate

Production launch remains a separate release decision. Before assigning the official domain, connect and verify the NestJS registration endpoint, review the public privacy information, and verify that the deployment uses the intended environment variables.
