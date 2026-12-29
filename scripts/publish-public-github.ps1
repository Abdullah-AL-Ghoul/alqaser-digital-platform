[CmdletBinding()]
param(
  [string]$Repository = "Abdullah-AL-Ghoul/alqaser-digital-platform",
  [string]$Description = "Official public website for Alqaser Educational Space"
)

$ErrorActionPreference = "Stop"

function Assert-Command([string]$Name, [string]$InstallHint) {
  if (-not (Get-Command $Name -ErrorAction SilentlyContinue)) { throw "$Name is required. $InstallHint" }
}

Assert-Command "git" "Install Git for Windows first."
Assert-Command "gh" "Install GitHub CLI: winget install --id GitHub.cli -e --source winget; then run gh auth login."

$parts = $Repository.Split('/')
if ($parts.Count -ne 2 -or $parts[0] -ne "Abdullah-AL-Ghoul" -or $parts[1] -ne "alqaser-digital-platform") {
  throw "This publication script is intentionally locked to Abdullah-AL-Ghoul/alqaser-digital-platform."
}

$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
Set-Location $root

gh auth status | Out-Host
if ($LASTEXITCODE -ne 0) { throw "GitHub CLI is not authenticated. Run: gh auth login" }
$login = (gh api user --jq .login).Trim()
if ($LASTEXITCODE -ne 0 -or $login -ne "Abdullah-AL-Ghoul") {
  throw "Authenticated GitHub account is '$login', not the expected repository owner. No files were published."
}

$gitName = git config user.name 2>$null
$gitEmail = git config user.email 2>$null
if ([string]::IsNullOrWhiteSpace($gitName) -or [string]::IsNullOrWhiteSpace($gitEmail)) {
  throw "Configure Git identity first using your preferred display name and GitHub noreply email."
}

cmd /c "gh repo view $Repository >nul 2>&1"if ($LASTEXITCODE -eq 0) {
  $existing = gh repo view $Repository --json nameWithOwner,visibility,url | ConvertFrom-Json
  throw "Repository already exists ($($existing.visibility)): $($existing.url). This script never changes visibility or overwrites a repository."
}

if (Test-Path (Join-Path $root ".git")) {
  throw "A .git directory already exists. Inspect its history/remotes first; this script will not overwrite existing history."
}

# Only secrets, local databases, runtime artifacts, and machine-specific QA output are excluded.
$forbiddenPatterns = @(
  '\.env($|\.)',
  '(^|/)node_modules(/|$)',
  '(^|/)\.next(/|$)',
  '(^|/)\.vercel(/|$)',
  '(^|/)(alqaser|dev|local)[^/]*\.(db|sqlite|sqlite3)$',
  '(^|/)backups?(/|$)',
  '(^|/)(test-results|playwright-report|coverage|reports/screenshots)(/|$)'
)
foreach ($pattern in $forbiddenPatterns) {
  $matches = Get-ChildItem -Path $root -Recurse -Force -File -ErrorAction SilentlyContinue |
    Where-Object {
      $relative = $_.FullName.Substring($root.Length + 1).Replace('\','/')
      if ($relative -match '\.env\.example$') { return $false }
      return $relative -match $pattern
    }
  if ($matches) { throw "Blocked local or sensitive files matching '$pattern': $($matches[0].FullName)" }
}

foreach ($required in @("apps/web/package.json", "apps/web/package-lock.json", "packages/contracts/package.json", "assets/source-media/focus.jpg", "assets/source-media/hall.jpg", "assets/source-media/workshop.jpg", "assets/source-media/team.jpg", "assets/source-media/pita.jpg")) {
  if (-not (Test-Path (Join-Path $root $required))) { throw "Required source file is missing: $required" }
}

git init --initial-branch=main
if ($LASTEXITCODE -ne 0) { throw "git init failed." }
git add --all
if ($LASTEXITCODE -ne 0) { throw "git add failed." }
git diff --cached --quiet
if ($LASTEXITCODE -eq 0) { throw "No staged source files found." }

# Re-check staged paths, not just the filesystem, before public publication.
$staged = @(git diff --cached --name-only)
foreach ($file in $staged) {
  if ($file -match '(^|/)\.env($|\.)' -and $file -ne 'apps/web/.env.example') { throw "Blocked environment file in Git index: $file" }
  if ($file -match '\.(db|sqlite|sqlite3)$' -or $file -match '(^|/)node_modules(/|$)' -or $file -match '(^|/)\.next(/|$)') { throw "Blocked runtime/database artifact in Git index: $file" }
}

Write-Host "`nFiles staged for PUBLICATION:" -ForegroundColor Cyan
git status --short
Write-Host "`nStaged size summary:" -ForegroundColor Cyan
git diff --cached --stat
Write-Host "`nThe repository will be PUBLIC. Source photos and published institutional content are included as requested. Local databases, credentials, and environment files are excluded." -ForegroundColor Yellow
$confirmation = Read-Host "Type PUBLISH PUBLIC ALQASER REPOSITORY to create and push the public repository"
if ($confirmation -cne "PUBLISH PUBLIC ALQASER REPOSITORY") {
  throw "Publication cancelled. No commit or remote push was performed. The local .git folder remains for inspection."
}

git commit -m "chore: publish Alqaser public website source"
if ($LASTEXITCODE -ne 0) { throw "git commit failed; no remote push attempted." }

gh repo create $Repository --public --description $Description --source . --remote origin --push
if ($LASTEXITCODE -ne 0) { throw "GitHub repository creation/push failed. The local commit is preserved; inspect gh output and do not force-push." }

$created = gh repo view $Repository --json visibility,url | ConvertFrom-Json
if ($LASTEXITCODE -ne 0 -or $created.visibility -ne "PUBLIC") { throw "Post-create verification did not confirm a public repository. Stop and inspect GitHub settings." }

Write-Host "`nPUBLIC REPOSITORY CREATED AND PUSHED:" -ForegroundColor Green
Write-Host $created.url -ForegroundColor Green
Write-Host "Next: link this repository to Vercel as a Preview-first monorepo project." -ForegroundColor Cyan
