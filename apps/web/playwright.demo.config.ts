import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config';

const baseWebServer = baseConfig.webServer;
if (!baseWebServer || Array.isArray(baseWebServer)) {
  throw new Error('The demo Playwright config expects one shared web server.');
}

export default defineConfig({
  ...baseConfig,
  grep: /@demo/,
  grepInvert: undefined,
  webServer: {
    ...baseWebServer,
    // NEXT_PUBLIC_* values are build-time constants. Run a dev server so the
    // explicit demo flag is present when Next compiles the client bundle.
    command: 'npm run dev -- --hostname 127.0.0.1',
    env: {
      ...baseWebServer.env,
      NEXT_PUBLIC_ENABLE_DEV_MOCK_API: 'true',
      VERCEL_ENV: 'preview',
    },
  },
});
