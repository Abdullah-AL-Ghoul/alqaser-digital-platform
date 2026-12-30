/**
 * Single production-indexing predicate shared by `robots.ts`, `metadata.ts`,
 * and the root locale layout so crawl policy and meta robots always agree.
 *
 * Fail-closed: indexing is enabled only when `VERCEL_ENV` is explicitly `'production'`.
 */
export function isProductionIndexingEnabled(): boolean {
  return process.env.VERCEL_ENV === 'production';
}
