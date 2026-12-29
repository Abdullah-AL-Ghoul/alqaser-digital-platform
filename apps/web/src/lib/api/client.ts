import type { ApiErrorEnvelope } from '@alqaser/contracts';
import { getApiBaseUrl } from '@/lib/config/env';
import { ApiClientError } from '@/lib/api/errors';

const DEFAULT_TIMEOUT_MS = 10_000;

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
  body?: unknown;
  headers?: Record<string, string>;
  timeoutMs?: number;
  signal?: AbortSignal;
}

/**
 * Centralized typed HTTP client for communicating with the NestJS API (/api/v1).
 * Uses explicit base URL, safe credential handling, AbortController timeouts,
 * and normalized error envelopes. Never connects to PostgreSQL directly.
 */
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    throw new ApiClientError(
      503,
      'ENDPOINT_UNAVAILABLE',
      'Backend API endpoint is not configured for this environment.',
    );
  }

  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const url = `${baseUrl}${normalizedPath}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? DEFAULT_TIMEOUT_MS);

  const onExternalAbort = () => controller.abort();
  options.signal?.addEventListener('abort', onExternalAbort);

  try {
    const response = await fetch(url, {
      method: options.method ?? 'GET',
      credentials: 'include',
      headers: {
        Accept: 'application/json',
        ...(options.body !== undefined ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
      signal: controller.signal,
    });

    const contentType = response.headers.get('content-type') ?? '';
    const isJson = contentType.includes('application/json');
    const payload: unknown = isJson ? await response.json().catch(() => null) : null;

    if (!response.ok) {
      const envelope = payload as Partial<ApiErrorEnvelope> | null;
      const err = envelope?.error;
      const code =
        err?.code ??
        (response.status === 429
          ? 'RATE_LIMITED'
          : response.status === 401
            ? 'UNAUTHORIZED'
            : response.status === 403
              ? 'FORBIDDEN'
              : response.status === 404
                ? 'NOT_FOUND'
                : response.status === 409
                  ? 'CONFLICT'
                  : response.status === 400 || response.status === 422
                    ? 'VALIDATION_ERROR'
                    : 'SERVER_ERROR');

      throw new ApiClientError(
        response.status,
        code,
        err?.message ?? `Request failed with status ${response.status}.`,
        err?.fields,
        envelope?.meta?.requestId ?? response.headers.get('x-request-id') ?? undefined,
      );
    }

    return payload as T;
  } catch (error) {
    if (error instanceof ApiClientError) {
      throw error;
    }
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new ApiClientError(408, 'TIMEOUT', 'The request timed out. Please try again.');
    }
    throw new ApiClientError(0, 'NETWORK_ERROR', 'Unable to reach the server. Check your connection.');
  } finally {
    clearTimeout(timeout);
    options.signal?.removeEventListener('abort', onExternalAbort);
  }
}
