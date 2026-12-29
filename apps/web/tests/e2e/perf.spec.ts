import { test, expect } from '@playwright/test';
import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(__dirname, '../../../../reports/perf-lab-metrics.json');

interface LabMetric {
  route: string;
  viewport: string;
  ttfbMs: number;
  fcpMs: number | null;
  lcpMs: number | null;
  cls: number;
  loadMs: number;
  transferKb: number;
  resourceCount: number;
  mode: string;
}

test('measure laboratory performance metrics (LCP, FCP, CLS, TTFB, payload)', async ({ page }) => {
  const mode = process.env.EXPECT_PREVIEW === 'true' ? 'preview' : 'production_safe';
  const cases = [
    { route: '/ar', viewport: 'desktop', width: 1440, height: 900 },
    { route: '/ar', viewport: 'mobile', width: 390, height: 844 },
    { route: '/en', viewport: 'desktop', width: 1440, height: 900 },
    { route: '/en', viewport: 'mobile', width: 390, height: 844 },
  ];

  const results: LabMetric[] = [];

  for (const c of cases) {
    page.on('console', (msg) => {
      if (msg.text().startsWith('CLS_ENTRY')) console.log(`[${c.route} ${c.viewport}] ${msg.text()}`);
    });
    await page.setViewportSize({ width: c.width, height: c.height });
    await page.addInitScript(() => {
      const w = window as unknown as {
        __alqLcp: number | null;
        __alqCls: number;
      };
      w.__alqLcp = null;
      w.__alqCls = 0;

      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) w.__alqLcp = last.startTime;
      }).observe({ type: 'largest-contentful-paint', buffered: true });

      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & {
            value?: number;
            hadRecentInput?: boolean;
            sources?: Array<{ node?: Node }>;
          };
          if (!shift.hadRecentInput && typeof shift.value === 'number') {
            w.__alqCls += shift.value;
            const srcNames = (shift.sources || [])
              .map((s) => (s.node as Element | undefined)?.tagName + '.' + ((s.node as Element | undefined)?.className || '').toString().slice(0, 40))
              .join(', ');
            console.log(`CLS_ENTRY value=${shift.value.toFixed(4)} time=${Math.round(shift.startTime)} sources=[${srcNames}]`);
          }
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });

    await page.goto(c.route, { waitUntil: 'networkidle' });
    await page.waitForTimeout(600);

    const metrics = await page.evaluate(() => {
      const w = window as unknown as {
        __alqLcp: number | null;
        __alqCls: number;
      };
      const nav = performance.getEntriesByType('navigation')[0] as
        | PerformanceNavigationTiming
        | undefined;
      const paint = performance.getEntriesByType('paint');
      const fcp = paint.find((p) => p.name === 'first-contentful-paint');
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      const bytes = resources.reduce((sum, r) => sum + (r.transferSize || 0), 0);
      return {
        ttfbMs: Math.round(nav ? nav.responseStart - nav.startTime : 0),
        loadMs: Math.round(nav ? nav.loadEventEnd - nav.startTime : 0),
        fcpMs: fcp ? Math.round(fcp.startTime) : null,
        lcpMs: w.__alqLcp !== null ? Math.round(w.__alqLcp) : null,
        cls: Number(w.__alqCls.toFixed(4)),
        transferKb: Number((bytes / 1024).toFixed(1)),
        resourceCount: resources.length,
      };
    });

    results.push({ ...c, ...metrics, mode });
    expect(metrics.cls, `CLS on ${c.route} (${c.viewport})`).toBeLessThanOrEqual(0.1);
  }

  await mkdir(path.dirname(OUT_FILE), { recursive: true });
  const suffix = mode === 'preview' ? 'preview' : 'production';
  await writeFile(
    OUT_FILE.replace('.json', `-${suffix}.json`),
    JSON.stringify({ measuredAt: new Date().toISOString(), environment: 'local_lab_chromium', results }, null, 2) + '\n',
    'utf8',
  );
  console.log(JSON.stringify(results, null, 2));
});
