import { defineConfig, devices } from '@playwright/test';

const useProductionBuild = process.env.PLAYWRIGHT_USE_PRODUCTION === 'true';

export default defineConfig({
  testDir: './tests/e2e',
  grepInvert: /@demo/,
  timeout: 45_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['json', { outputFile: '../../reports/playwright-results.json' }]],
  use: {
    baseURL: process.env.E2E_BASE_URL || 'http://127.0.0.1:3100',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    ...(process.env.PLAYWRIGHT_CHROMIUM_PATH
      ? { launchOptions: { executablePath: process.env.PLAYWRIGHT_CHROMIUM_PATH } }
      : {}),
  },
  webServer: {
    command: useProductionBuild
      ? 'npm run start -- --hostname 127.0.0.1'
      : 'npm run dev -- --hostname 127.0.0.1',
    url: 'http://127.0.0.1:3100/ar',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      NEXT_PUBLIC_SITE_URL: 'http://127.0.0.1:3100',
      NEXT_PUBLIC_API_BASE_URL: '',
      NEXT_PUBLIC_ENABLE_DEV_MOCK_API: 'false',
      NEXT_PUBLIC_PREVIEW_UNAPPROVED: 'false',
      VERCEL_ENV: 'preview',
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
