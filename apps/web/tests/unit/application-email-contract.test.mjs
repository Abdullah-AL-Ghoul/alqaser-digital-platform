import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const WEB_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const REPO_ROOT = path.resolve(WEB_ROOT, '../..');

test('shared registration request contract requires applicant email', async () => {
  const contract = await readFile(
    path.join(REPO_ROOT, 'packages/contracts/src/applications.ts'),
    'utf8',
  );

  assert.match(contract, /^\s+email:\s*string;/m);
  assert.doesNotMatch(contract, /^\s+email\?:\s*string;/m);
});

test('frontend integration documentation defines applicant email as required', async () => {
  const docs = await readFile(
    path.join(REPO_ROOT, 'docs/frontend/api-integration-contracts.md'),
    'utf8',
  );

  assert.match(docs, /required applicant email/i);
  assert.match(docs, /email validation/i);
});
