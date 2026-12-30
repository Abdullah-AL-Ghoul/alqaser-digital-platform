import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { readFile, access, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(__dirname, '../..');
const REPO_ROOT = path.resolve(WEB_ROOT, '../..');

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === '@alqaser/contracts') {
      return {
        url: pathToFileURL(path.join(REPO_ROOT, 'packages/contracts/src/index.ts')).href,
        shortCircuit: true,
      };
    }
    if (specifier.startsWith('@/')) {
      const target = path.join(WEB_ROOT, 'src', specifier.slice(2));
      return nextResolve(`${pathToFileURL(target).href}.ts`, context);
    }
    if (
      context.parentURL?.includes('/packages/contracts/src/') &&
      specifier.startsWith('./') &&
      !specifier.endsWith('.ts')
    ) {
      return nextResolve(`${specifier}.ts`, context);
    }
    return nextResolve(specifier, context);
  },
});

const {
  MEDIA_ASSETS,
  CONTACT_CHANNELS,
  PRIVACY_SECTIONS,
  getVisibleMetrics,
  getVisibleGalleryItems,
  getVisiblePrograms,
  getVisibleNews,
  getVisiblePartners,
  getVisibleContacts,
  getAssetIfAllowed,
} = await import('../../src/content/registry.ts');
const { arDictionary } = await import('../../src/content/ar/ui.ts');
const { submitApplicationRequest } = await import('../../src/lib/api/applicationsApi.ts');
const { isProductionIndexingEnabled } = await import('../../src/lib/seo/indexing.ts');

const exists = async (file) => {
  try { await access(file); return true; } catch { return false; }
};

function collectStrings(value, out = []) {
  if (typeof value === 'string') {
    out.push(value);
  } else if (value && typeof value === 'object') {
    for (const entry of Object.values(value)) collectStrings(entry, out);
  }
  return out;
}

test('public institutional media is included while legacy runtime and local database stay excluded', async () => {
  for (const rel of ['server.js', 'alqaser.db', 'dev.db', 'local.sqlite']) {
    assert.equal(await exists(path.join(REPO_ROOT, rel)), false, `${rel} must not be present in the public website repository`);
  }
  for (const file of ['logo.jpg', 'focus.jpg', 'hall.jpg', 'workshop.jpg', 'team.jpg', 'pita.jpg']) {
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

test('published institutional metrics remain separate and are never aggregated', () => {
  const metrics = getVisibleMetrics(false);
  assert.equal(metrics.length, 4, 'All four published metrics should be visible as separate source figures');
  const rawValues = metrics.map((m) => m.rawValue);
  for (const fig of ['+31,000', '+18,500', '+45,000', '+140']) {
    assert.ok(rawValues.includes(fig), `Expected published source metric ${fig}`);
  }
  for (const metric of metrics) {
    assert.equal(metric.status, 'approved');
    assert.ok(metric.unit.ar.trim().length > 0);
    assert.ok(metric.unit.en.trim().length > 0);
    assert.doesNotMatch(metric.rawValue, /94,?640|49,?500/);
  }
});

test('published photographs and records enforce approval and permission gating in production mode', () => {
  const allowedStatuses = new Set([
    'approved_brand_asset',
    'publicly_published_institutional_media',
  ]);
  assert.equal(getAssetIfAllowed('nonexistent-asset-id', false), null);
  assert.equal(getAssetIfAllowed('nonexistent-asset-id', true), null);
  for (const [id, asset] of Object.entries(MEDIA_ASSETS)) {
    const resolved = getAssetIfAllowed(id, false);
    const shouldAllow =
      asset.approvalStatus === 'approved' && allowedStatuses.has(asset.permissionStatus);
    assert.equal(Boolean(resolved), shouldAllow, `Unexpected production gating for asset ${id}`);
  }

  for (const item of getVisibleGalleryItems(false)) {
    assert.equal(item.approvalStatus, 'approved');
    assert.ok(allowedStatuses.has(item.permissionStatus));
  }
  for (const program of getVisiblePrograms(false)) {
    assert.equal(program.approvalStatus, 'approved');
    assert.equal(program.status, 'PUBLISHED');
  }
  for (const post of getVisibleNews(false)) {
    assert.equal(post.approvalStatus, 'approved');
    assert.ok(Boolean(post.publishedAt));
  }
  for (const partner of getVisiblePartners(false)) {
    assert.equal(partner.approvalStatus, 'approved');
  }
  for (const channel of getVisibleContacts(false)) {
    assert.equal(channel.status, 'approved');
  }
  assert.ok(CONTACT_CHANNELS.length > 0);
  assert.ok(PRIVACY_SECTIONS.length > 0);
});

test('application API never fabricates success in production without a backend endpoint', async () => {
  const prevNodeEnv = process.env.NODE_ENV;
  const prevApi = process.env.NEXT_PUBLIC_API_BASE_URL;
  const prevMock = process.env.NEXT_PUBLIC_ENABLE_DEV_MOCK_API;
  process.env.NODE_ENV = 'production';
  process.env.NEXT_PUBLIC_API_BASE_URL = '';
  process.env.NEXT_PUBLIC_ENABLE_DEV_MOCK_API = 'true';
  try {
    await assert.rejects(
      () =>
        submitApplicationRequest({
          type: 'student',
          fullName: 'Test Student',
          phone: '+970590000000',
          details: 'Testing unconfigured endpoint',
          privacyAcknowledged: true,
        }),
      (err) => err?.code === 'ENDPOINT_UNAVAILABLE',
    );
  } finally {
    if (prevNodeEnv === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = prevNodeEnv;
    if (prevApi === undefined) delete process.env.NEXT_PUBLIC_API_BASE_URL;
    else process.env.NEXT_PUBLIC_API_BASE_URL = prevApi;
    if (prevMock === undefined) delete process.env.NEXT_PUBLIC_ENABLE_DEV_MOCK_API;
    else process.env.NEXT_PUBLIC_ENABLE_DEV_MOCK_API = prevMock;
  }
});

test('Arabic dictionary copy contains no Kashida/tatweel or robotic "قم بـ" calques', () => {
  for (const text of collectStrings(arDictionary)) {
    assert.ok(!text.includes('\u0640'), `Kashida character found in: ${text}`);
    assert.ok(!text.includes('قم ب'), `Robotic "قم بـ" phrasing found in: ${text}`);
  }
});

test('production indexing predicate is fail-closed across VERCEL_ENV values', () => {
  const prev = process.env.VERCEL_ENV;
  try {
    delete process.env.VERCEL_ENV;
    assert.equal(isProductionIndexingEnabled(), false);
    process.env.VERCEL_ENV = 'preview';
    assert.equal(isProductionIndexingEnabled(), false);
    process.env.VERCEL_ENV = 'development';
    assert.equal(isProductionIndexingEnabled(), false);
    process.env.VERCEL_ENV = 'production';
    assert.equal(isProductionIndexingEnabled(), true);
  } finally {
    if (prev === undefined) delete process.env.VERCEL_ENV;
    else process.env.VERCEL_ENV = prev;
  }
});

// Source-contract check 1 of 3: robots / indexing wiring across entry points
test('source contract: robots, layout, and metadata share the unified indexing predicate', async () => {
  const robotsSrc = await readFile(path.join(WEB_ROOT, 'src/app/robots.ts'), 'utf8');
  const layoutSrc = await readFile(path.join(WEB_ROOT, 'src/app/[locale]/layout.tsx'), 'utf8');
  const metadataSrc = await readFile(path.join(WEB_ROOT, 'src/lib/seo/metadata.ts'), 'utf8');

  assert.match(robotsSrc, /isProductionIndexingEnabled\(\)/);
  assert.ok(robotsSrc.includes("disallow: '/'"));
  assert.ok(robotsSrc.includes("'/*/privacy'"));
  assert.match(layoutSrc, /isProductionIndexingEnabled\(\)/);
  assert.match(layoutSrc, /index: false, follow: false/);
  assert.match(metadataSrc, /isProductionIndexingEnabled\(\)/);
});

// Source-contract check 2 of 3: sitemap rules
test('source contract: sitemap omits unsupported timestamps, excludes privacy, and emits x-default', async () => {
  const sitemapSrc = await readFile(path.join(WEB_ROOT, 'src/app/sitemap.ts'), 'utf8');
  const routesSrc = await readFile(path.join(WEB_ROOT, 'src/lib/localization/routes.ts'), 'utf8');
  const staticRoutes = routesSrc.slice(routesSrc.indexOf('export const STATIC_SITEMAP_ROUTES'));

  assert.doesNotMatch(sitemapSrc, /^\s*lastModified(?:\s*:|,)/m);
  assert.doesNotMatch(sitemapSrc, /2026-12-28/);
  assert.doesNotMatch(staticRoutes, /'privacy'/);
  assert.match(sitemapSrc, /'x-default':/);
});

// Source-contract check 3 of 3: CI quality workflow
test('source contract: Playwright CI runs against the production build and keeps preview indexing disabled', async () => {
  const configSrc = await readFile(path.join(WEB_ROOT, 'playwright.config.ts'), 'utf8');
  const workflowSrc = await readFile(path.join(REPO_ROOT, '.github/workflows/quality.yml'), 'utf8');

  assert.match(configSrc, /PLAYWRIGHT_USE_PRODUCTION/);
  assert.match(configSrc, /npm run start -- --hostname 127\.0\.0\.1/);
  assert.match(configSrc, /VERCEL_ENV: 'preview'/);
  assert.match(workflowSrc, /PLAYWRIGHT_USE_PRODUCTION: 'true'/);
  assert.match(workflowSrc, /next analyze --output --snapshot alqaser-preview/);
});
