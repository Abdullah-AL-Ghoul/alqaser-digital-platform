param(
  [ValidateSet('production', 'preview')]
  [string]$Mode = 'production',
  [int]$Port = 3100
)

$ErrorActionPreference = 'Stop'
$env:CI = 'true'
$WebDir = Resolve-Path (Join-Path $PSScriptRoot '..')

if ($Mode -eq 'preview') {
  $env:NEXT_PUBLIC_PREVIEW_UNAPPROVED = 'true'
  $env:EXPECT_PREVIEW = 'true'
  $env:SCREENSHOT_PREFIX = 'preview'
} else {
  $env:NEXT_PUBLIC_PREVIEW_UNAPPROVED = 'false'
  $env:EXPECT_PREVIEW = 'false'
  $env:SCREENSHOT_PREFIX = ''
}

$env:E2E_BASE_URL = "http://127.0.0.1:$Port"

# Reuse installed Playwright Chromium cache if exact revision isn't present yet
if (-not $env:PLAYWRIGHT_CHROMIUM_PATH) {
  $candidate = Get-ChildItem "$env:LOCALAPPDATA\ms-playwright" -Directory -Filter "chromium-*" -ErrorAction SilentlyContinue |
    Sort-Object Name -Descending |
    Select-Object -First 1
  if ($candidate) {
    $exe = Join-Path $candidate.FullName "chrome-win64\chrome.exe"
    if (Test-Path $exe) { $env:PLAYWRIGHT_CHROMIUM_PATH = $exe }
  }
}

Write-Output "=== Building @alqaser/web in $Mode mode ==="
Push-Location $WebDir
try {
  npm run build
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

  Write-Output "=== Starting Next.js server on port $Port ==="
  $proc = Start-Process -FilePath "node" -ArgumentList @("node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", "$Port") -PassThru -NoNewWindow
  try {
    $ready = $false
    for ($i = 0; $i -lt 40; $i++) {
      Start-Sleep -Milliseconds 500
      try {
        $resp = Invoke-WebRequest -Uri "http://127.0.0.1:$Port/ar" -UseBasicParsing -TimeoutSec 3
        if ($resp.StatusCode -eq 200) { $ready = $true; break }
      } catch { }
    }
    if (-not $ready) {
      throw "Server failed to become ready on http://127.0.0.1:$Port/ar"
    }

    Write-Output "=== Probing sitemap.xml, robots.txt, and / redirect ==="
    $rootRes = Invoke-WebRequest -Uri "http://127.0.0.1:$Port/" -MaximumRedirection 0 -UseBasicParsing -ErrorAction SilentlyContinue
    Write-Output "ROOT_STATUS=$($rootRes.StatusCode) LOCATION=$($rootRes.Headers.Location)"
    $sm = Invoke-WebRequest -Uri "http://127.0.0.1:$Port/sitemap.xml" -UseBasicParsing
    Write-Output "SITEMAP_STATUS=$($sm.StatusCode) BYTES=$($sm.Content.Length)"
    $rb = Invoke-WebRequest -Uri "http://127.0.0.1:$Port/robots.txt" -UseBasicParsing
    Write-Output "ROBOTS_STATUS=$($rb.StatusCode)"

    Write-Output "=== Running Playwright QA suite ($Mode) ==="
    if ($Mode -eq 'preview') {
      npx playwright test tests/e2e/screenshots.spec.ts tests/e2e/perf.spec.ts
    } else {
      npx playwright test
    }
    exit $LASTEXITCODE
  } finally {
    if ($proc -and -not $proc.HasExited) {
      Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
      Write-Output "=== Stopped server PID $($proc.Id) ==="
    }
  }
} finally {
  Pop-Location
}
