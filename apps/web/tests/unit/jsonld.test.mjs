import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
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

const { serializeJsonLd } = await import('../../src/lib/seo/jsonLd.ts');

test('serializeJsonLd escapes closing script tags, HTML comments, and line separators', () => {
  const payload = {
    '@context': 'https://schema.org',
    name: 'Test </script><script>alert(1)</script> <!-- comment -->',
    note: 'line\u2028sep\u2029end',
  };

  const serialized = serializeJsonLd(payload);
  assert.ok(!serialized.includes('<'), 'raw `<` must not appear in serialized JSON-LD');
  assert.ok(!serialized.includes('</script>'), 'closing script tag must be escaped');
  assert.ok(!serialized.includes('\u2028'), 'U+2028 must be escaped');
  assert.ok(!serialized.includes('\u2029'), 'U+2029 must be escaped');
  assert.ok(serialized.includes('\\u003c'));
  assert.ok(serialized.includes('\\u2028'));
  assert.ok(serialized.includes('\\u2029'));
  assert.deepEqual(JSON.parse(serialized), payload);
});

test('serializeJsonLd round-trips Arabic and nested objects intact', () => {
  const payload = {
    '@type': 'EducationalOrganization',
    name: 'مساحة القصر التعليمية',
    areaServed: { '@type': 'Place', name: 'غزة، فلسطين' },
  };
  assert.deepEqual(JSON.parse(serializeJsonLd(payload)), payload);
});
