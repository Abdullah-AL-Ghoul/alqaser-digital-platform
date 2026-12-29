import { AUTH_ENDPOINTS, type AuthenticatedUserSummary } from '@alqaser/contracts';
import { apiRequest } from '@/lib/api/client';

/**
 * Architectural foundation for future Student Portal and Staff/Admin dashboards.
 * Routes match SRS v1.0 §12.2 (opaque HttpOnly cookies + CSRF token).
 * No login UI is exposed in the public website until the backend auth module is verified.
 */

export async function fetchCsrfToken(): Promise<{ csrfToken: string }> {
  return apiRequest<{ csrfToken: string }>(AUTH_ENDPOINTS.csrf, { method: 'GET' });
}

export async function fetchCurrentUser(): Promise<{ data: AuthenticatedUserSummary }> {
  return apiRequest<{ data: AuthenticatedUserSummary }>(AUTH_ENDPOINTS.me, { method: 'GET' });
}
