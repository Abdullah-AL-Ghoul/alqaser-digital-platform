import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(__dirname, '../..');
const REPO_ROOT = path.resolve(WEB_ROOT, '../..');

const exists = async (file) => {
  try { await access(file); return true; } catch { return false; }
};

test('public institutional media is included while legacy runtime and local database stay excluded', async () => {
  for (const rel of ['server.js', 'alqaser.db', 'dev.db', 'local.sqlite']) {
    assert.equal(await exists(path.join(REPO_ROOT, rel)), false, `${rel} must not be present in the public website repository`);
  }
  const assets = ['logo.jpg', 'focus.jpg', 'hall.jpg', 'workshop.jpg', 'team.jpg', 'pita.jpg'];
  for (const file of assets) {
    const source = path.join(REPO_ROOT, 'assets/source-media', file);
    assert.equal(await exists(source), true, `Expected original public source image ${file}`);
    assert.ok((await stat(source)).size > 5_000, `${file} should contain actual image data`);
  }
  for (const file of ['focus.webp', 'hall.webp', 'workshop.webp', 'team.webp', 'pita.webp', 'logo-512.webp']) {
    const optimized = path.join(WEB_ROOT, 'public/images/alqaser', file);
    assert.equal(await exists(optimized), true, `Expected optimized public image ${file}`);
    assert.ok((await stat(optimized)).size < 350_000, `${file} should be optimized for web delivery`);
  }
});

test('published institutional metrics remain separate and are never aggregated', async () => {
  const regSrc = await readFile(path.join(WEB_ROOT, 'src/content/registry.ts'), 'utf8');
  for (const fig of ['+31,000', '+18,500', '+45,000', '+140']) {
    assert.ok(regSrc.includes(fig), `Expected published source metric ${fig}`);
  }
  const metricBlock = regSrc.slice(regSrc.indexOf('export const IMPACT_METRICS'), regSrc.indexOf('export const CORE_SERVICES'));
  assert.equal((metricBlock.match(/status: 'approved'/g) ?? []).length, 4, 'All four published metrics should be visible as separate source figures');
  assert.doesNotMatch(metricBlock, /94,?640|94640|49,?500|49500/);
  assert.match(regSrc, /no aggregated total is inferred/i);
});

test('published photographs are eligible in production without an internal review flag', async () => {
  const regSrc = await readFile(path.join(WEB_ROOT, 'src/content/registry.ts'), 'utf8');
  assert.match(regSrc, /publicly_published_institutional_media/);
  assert.match(regSrc, /asset\.approvalStatus === 'approved'/);
  assert.match(regSrc, /g\.permissionStatus === 'approved_brand_asset' \|\| g\.permissionStatus === 'publicly_published_institutional_media'/);
});

test('application API never fabricates success in production', async () => {
  const apiSrc = await readFile(path.join(WEB_ROOT, 'src/lib/api/applicationsApi.ts'), 'utf8');
  assert.match(apiSrc, /ENDPOINT_UNAVAILABLE/);
  assert.doesNotMatch(apiSrc, /localStorage/);
});

test('no Kashida/tatweel characters appear in Arabic dictionary copy', async () => {
  const ar = await readFile(path.join(WEB_ROOT, 'src/content/ar/ui.ts'), 'utf8');
  assert.ok(!ar.includes('\u0640'), 'Kashida character found in Arabic UI dictionary');
});

test('Arabic dictionary contains no robotic "قم بـ" calques', async () => {
  const ar = await readFile(path.join(WEB_ROOT, 'src/content/ar/ui.ts'), 'utf8');
  assert.ok(!ar.includes('قم ب'), 'Robotic "قم بـ" phrasing found in Arabic UI dictionary');
});

test('Vercel Preview deployments are noindex and blocked from robots crawling', async () => {
  const robotsSrc = await readFile(path.join(WEB_ROOT, 'src/app/robots.ts'), 'utf8');
  const layoutSrc = await readFile(path.join(WEB_ROOT, 'src/app/[locale]/layout.tsx'), 'utf8');
  const metadataSrc = await readFile(path.join(WEB_ROOT, 'src/lib/seo/metadata.ts'), 'utf8');
  assert.match(robotsSrc, /VERCEL_ENV === 'production'/);
  assert.ok(robotsSrc.includes("disallow: '/'"));
  assert.match(layoutSrc, /index: false, follow: false/);
  assert.match(metadataSrc, /isPreviewDeployment = process\.env\.VERCEL_ENV === 'preview'/);
  assert.match(metadataSrc, /shouldNoIndex = noIndex \|\| isPreviewDeployment \|\| isNonProductionDeployment/);
});

test('sitemap omits unsupported last-modified timestamps and excludes the draft privacy route', async () => {
  const sitemapSrc = await readFile(path.join(WEB_ROOT, 'src/app/sitemap.ts'), 'utf8');
  const routesSrc = await readFile(path.join(WEB_ROOT, 'src/lib/localization/routes.ts'), 'utf8');
  const staticRoutes = routesSrc.slice(routesSrc.indexOf('export const STATIC_SITEMAP_ROUTES'));

  assert.doesNotMatch(sitemapSrc, /^\s*lastModified(?:\s*:|,)/m);
  assert.doesNotMatch(sitemapSrc, /2026-12-28/);
  assert.doesNotMatch(staticRoutes, /'privacy'/);
});

test('Playwright CI runs against the production build and keeps preview indexing disabled', async () => {
  const configSrc = await readFile(path.join(WEB_ROOT, 'playwright.config.ts'), 'utf8');
  const workflowSrc = await readFile(path.join(REPO_ROOT, '.github/workflows/quality.yml'), 'utf8');

  assert.match(configSrc, /PLAYWRIGHT_USE_PRODUCTION/);
  assert.match(configSrc, /npm run start -- --hostname 127\.0\.0\.1/);
  assert.match(configSrc, /VERCEL_ENV: 'preview'/);
  assert.match(workflowSrc, /PLAYWRIGHT_USE_PRODUCTION: 'true'/);
  assert.match(workflowSrc, /next analyze --output --snapshot alqaser-preview/);
});
