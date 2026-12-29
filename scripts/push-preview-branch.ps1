[CmdletBinding()]
param(
  [string]$Repository = "Abdullah-AL-Ghoul/alqaser-digital-platform",
  [string]$Branch = "preview/initial-public-site"
)

$ErrorActionPreference = "Stop"
foreach ($command in @("git", "gh")) {
  if (-not (Get-Command $command -ErrorAction SilentlyContinue)) { throw "$command is required." }
}

$root = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path
Set-Location $root

$repo = gh repo view $Repository --json visibility,url | ConvertFrom-Json
if ($LASTEXITCODE -ne 0) { throw "GitHub repository cannot be read. Complete public repository creation first." }
if ($repo.visibility -ne "PUBLIC") { throw "Expected a PUBLIC repository; found $($repo.visibility). No branch was pushed." }

$remote = (git remote get-url origin 2>$null)
if ($LASTEXITCODE -ne 0 -or [string]::IsNullOrWhiteSpace($remote)) { throw "No origin remote is configured." }
if ($remote -notmatch "github\.com[:/]Abdullah-AL-Ghoul/alqaser-digital-platform(?:\.git)?$") {
  throw "Origin does not match the intended Alqaser repository. No push performed."
}

$status = git status --porcelain
if ($LASTEXITCODE -ne 0) { throw "Unable to inspect Git working tree." }
if (-not [string]::IsNullOrWhiteSpace(($status -join ""))) { throw "Working tree is not clean. Commit or stash reviewed changes before creating the Preview branch." }

$existing = git ls-remote --heads origin $Branch
if ($LASTEXITCODE -ne 0) { throw "Unable to inspect remote branch state." }
if (-not [string]::IsNullOrWhiteSpace(($existing -join ""))) { throw "Remote branch '$Branch' already exists. This script will not overwrite it." }

# This branch is intentionally created only AFTER the Vercel Git project is linked.
git switch -c $Branch
if ($LASTEXITCODE -ne 0) { throw "Unable to create Preview branch." }
git push -u origin $Branch
if ($LASTEXITCODE -ne 0) { throw "Preview branch push failed. Do not force-push; inspect Git status and remote state." }

Write-Host "Preview branch pushed successfully: $Branch" -ForegroundColor Green
Write-Host "Vercel should now create a Preview deployment for this branch." -ForegroundColor Cyan
