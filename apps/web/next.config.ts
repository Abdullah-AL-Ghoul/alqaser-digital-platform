import path from 'node:path';
import type { NextConfig } from 'next';

function getApiConnectOrigin(): string | null {
  const raw = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (process.env.NODE_ENV === 'production' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

const apiOrigin = getApiConnectOrigin();
const connectSrc = apiOrigin ? `'self' ${apiOrigin}` : "'self'";

/**
 * Roll out CSP in Report-Only mode on Preview first to preserve static generation
 * and catch any unexpected resource violations before enforcement.
 *
 * - Promote to enforcement: rename `Content-Security-Policy-Report-Only` to
 *   `Content-Security-Policy` only after Preview reports zero violations.
 * - Roll back: rename `Content-Security-Policy` back to
 *   `Content-Security-Policy-Report-Only` and redeploy.
 * - Note: JSON-LD `<script type="application/ld+json">` is data (not executable JS).
 *   For strict inline-script nonces later, wire per-request nonces in `src/proxy.ts`
 *   (trade-off: opts prerendered routes into dynamic rendering).
 */
const contentSecurityPolicyReportOnly = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  `connect-src ${connectSrc}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains',
  },
  {
    key: 'Content-Security-Policy-Report-Only',
    value: contentSecurityPolicyReportOnly,
  },
];

const nextConfig: NextConfig = {
  outputFileTracingRoot: path.resolve(process.cwd(), '../..'),
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: {
    root: path.resolve(process.cwd(), '../..'),
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [360, 640, 768, 1024, 1280, 1440],
    imageSizes: [48, 64, 96, 128, 256, 384],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: '/ar',
        permanent: false,
      },
    ];
  },
  experimental: {
    globalNotFound: true,
    externalDir: true,
  },
};

export default nextConfig;
