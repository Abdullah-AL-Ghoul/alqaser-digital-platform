/**
 * Architectural boundary for future Student Portal and Staff/Admin authentication.
 * Matches SRS v1.0 §12.2 (opaque server-side cookies + CSRF protection).
 * NOTE: Not implemented in FE-P1/FE-P2 public website scope.
 */

export const AUTH_ENDPOINTS = {
  login: '/api/v1/auth/login',
  logout: '/api/v1/auth/logout',
  me: '/api/v1/auth/me',
  csrf: '/api/v1/auth/csrf',
  activate: '/api/v1/auth/activate',
  forgotPassword: '/api/v1/auth/password/forgot',
  resetPassword: '/api/v1/auth/password/reset',
} as const;

export const PUBLIC_ENDPOINTS = {
  registrationRequests: '/api/v1/public/registration-requests',
  contentPageBySlug: '/api/v1/public/content',
  programs: '/api/v1/public/programs',
  news: '/api/v1/public/news',
  partners: '/api/v1/public/partners',
} as const;

export interface AuthenticatedUserSummary {
  id: string;
  roles: string[];
  permissions: string[];
  locale: 'ar' | 'en';
}
