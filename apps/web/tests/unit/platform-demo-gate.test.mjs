import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const WEB_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const envModule = pathToFileURL(path.join(WEB_ROOT, 'src/lib/config/env.ts')).href;

test('platform demo gate is explicit, preview-aware, and fail-closed in production', () => {
  const script = `
    const env = await import(${JSON.stringify(envModule)});
    const cases = [
      {
        name: 'unset flag in local development',
        values: { NODE_ENV: 'development', NEXT_PUBLIC_ENABLE_DEV_MOCK_API: undefined, NEXT_PUBLIC_PLATFORM_DEPLOYMENT_ENV: 'local' },
        expected: false,
      },
      {
        name: 'false flag in local development',
        values: { NODE_ENV: 'development', NEXT_PUBLIC_ENABLE_DEV_MOCK_API: 'false', NEXT_PUBLIC_PLATFORM_DEPLOYMENT_ENV: 'local' },
        expected: false,
      },
      {
        name: 'explicit local development opt-in',
        values: { NODE_ENV: 'development', NEXT_PUBLIC_ENABLE_DEV_MOCK_API: 'true', NEXT_PUBLIC_PLATFORM_DEPLOYMENT_ENV: 'local' },
        expected: true,
      },
      {
        name: 'explicit Vercel Preview opt-in despite production NODE_ENV',
        values: { NODE_ENV: 'production', NEXT_PUBLIC_ENABLE_DEV_MOCK_API: 'true', NEXT_PUBLIC_PLATFORM_DEPLOYMENT_ENV: 'preview' },
        expected: true,
      },
      {
        name: 'Vercel Production remains disabled',
        values: { NODE_ENV: 'production', NEXT_PUBLIC_ENABLE_DEV_MOCK_API: 'true', NEXT_PUBLIC_PLATFORM_DEPLOYMENT_ENV: 'production' },
        expected: false,
      },
      {
        name: 'non-preview hosted production remains disabled',
        values: { NODE_ENV: 'production', NEXT_PUBLIC_ENABLE_DEV_MOCK_API: 'true', NEXT_PUBLIC_PLATFORM_DEPLOYMENT_ENV: undefined },
        expected: false,
      },
      {
        name: 'non-preview deployment environment remains disabled in production',
        values: { NODE_ENV: 'production', NEXT_PUBLIC_ENABLE_DEV_MOCK_API: 'true', NEXT_PUBLIC_PLATFORM_DEPLOYMENT_ENV: 'development' },
        expected: false,
      },
      {
        name: 'production deployment marker disables even a development process',
        values: { NODE_ENV: 'development', NEXT_PUBLIC_ENABLE_DEV_MOCK_API: 'true', NEXT_PUBLIC_PLATFORM_DEPLOYMENT_ENV: 'production' },
        expected: false,
      },
    ];

    for (const item of cases) {
      for (const key of ['NODE_ENV', 'NEXT_PUBLIC_ENABLE_DEV_MOCK_API', 'NEXT_PUBLIC_PLATFORM_DEPLOYMENT_ENV']) {
        if (item.values[key] === undefined) delete process.env[key];
        else process.env[key] = item.values[key];
      }

      const actual = env.isPlatformDemoEnabled();
      if (actual !== item.expected) {
        throw new Error(item.name + ': expected ' + item.expected + ', received ' + actual);
      }

      const legacyAlias = env.isDevMockApiEnabled();
      if (legacyAlias !== item.expected) {
        throw new Error(item.name + ': legacy alias expected ' + item.expected + ', received ' + legacyAlias);
      }
    }

    console.log('Passed ' + cases.length + ' platform demo gate cases and legacy alias checks.');
  `;

  const result = spawnSync(
    process.execPath,
    ['--experimental-strip-types', '--input-type=module', '-e', script],
    {
      encoding: 'utf8',
      env: { ...process.env, NODE_NO_WARNINGS: '1' },
    },
  );

  assert.equal(
    result.status,
    0,
    [result.stdout, result.stderr].filter(Boolean).join('\\n') || 'Platform demo gate subprocess failed.',
  );
  assert.match(result.stdout, /Passed 8 platform demo gate cases/);
});

test('Next config exposes only the public deployment tier needed by the client demo gate', async () => {
  const config = await readFile(path.join(WEB_ROOT, 'next.config.ts'), 'utf8');
  assert.ok(
    config.includes("NEXT_PUBLIC_PLATFORM_DEPLOYMENT_ENV: process.env.VERCEL_ENV ?? 'local'"),
    'Next config must expose the Vercel deployment tier as safe public metadata.',
  );
});
