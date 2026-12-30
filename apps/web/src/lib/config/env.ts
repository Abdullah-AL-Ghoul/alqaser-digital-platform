/**
 * Validated runtime environment configuration for the public web application.
 * Never expose server secrets in NEXT_PUBLIC_* variables.
 */

const LOCAL_SITE_URL = 'http://localhost:3100';

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const deploymentHost = process.env.VERCEL_URL?.trim();
  const hostFallback =
    process.env.VERCEL_ENV === 'production' && productionHost
      ? productionHost
      : deploymentHost;
  const raw = explicit || (hostFallback ? `https://${hostFallback}` : '');

  if (!raw && process.env.NODE_ENV === 'development') return LOCAL_SITE_URL;
  if (!raw) {
    throw new Error(
      'Site origin is not configured. Set NEXT_PUBLIC_SITE_URL or deploy with Vercel system URL variables.',
    );
  }

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:' && process.env.NODE_ENV === 'production') {
      throw new Error('Production site origin must use HTTPS.');
    }
    return parsed.origin;
  } catch (error) {
    if (error instanceof Error && error.message.includes('Production site origin')) throw error;
    throw new Error('NEXT_PUBLIC_SITE_URL / Vercel deployment URL is invalid.');
  }
}

export function getApiBaseUrl(): string | null {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (process.env.NODE_ENV === 'production' && parsed.protocol !== 'https:') return null;
    return parsed.toString().replace(/\/+$/, '');
  } catch {
    return null;
  }
}

/**
 * Unapproved material is never permitted in any production build, including
 * Vercel Preview builds (which also run with NODE_ENV=production).
 * Local development may opt in for an internal review on a developer machine.
 */
export function isPreviewUnapprovedEnabled(): boolean {
  if (process.env.NODE_ENV === 'production') return false;
  return process.env.NEXT_PUBLIC_PREVIEW_UNAPPROVED === 'true';
}

/**
 * Explicit frontend demo gate for platform-only mock interactions.
 *
 * NEXT_PUBLIC_PLATFORM_DEPLOYMENT_ENV is injected by next.config.ts from
 * VERCEL_ENV at build time because this helper is also used by client code.
 * The environment label is public metadata, not a secret or security control.
 */
export function isPlatformDemoEnabled(): boolean {
  if (process.env.NEXT_PUBLIC_ENABLE_DEV_MOCK_API !== 'true') return false;

  const deploymentEnvironment = process.env.NEXT_PUBLIC_PLATFORM_DEPLOYMENT_ENV;
  if (deploymentEnvironment === 'production') return false;

  // Vercel Preview builds use NODE_ENV=production; only explicit Preview
  // builds may opt in. Other hosted production builds fail closed.
  if (process.env.NODE_ENV === 'production') {
    return deploymentEnvironment === 'preview';
  }

  return true;
}

/** Backwards-compatible alias for the existing registration adapter. */
export function isDevMockApiEnabled(): boolean {
  return isPlatformDemoEnabled();
}
