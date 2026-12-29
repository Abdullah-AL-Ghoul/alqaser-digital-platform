import {
  PUBLIC_ENDPOINTS,
  type CreateRegistrationRequestDto,
  type CreateRegistrationRequestResponse,
} from '@alqaser/contracts';
import { getApiBaseUrl, isDevMockApiEnabled } from '@/lib/config/env';
import { apiRequest } from '@/lib/api/client';
import { ApiClientError } from '@/lib/api/errors';

export type SubmissionIntegrationMode = 'live' | 'dev_mock' | 'unconfigured';

export function getApplicationSubmissionMode(): SubmissionIntegrationMode {
  if (getApiBaseUrl()) return 'live';
  if (isDevMockApiEnabled()) return 'dev_mock';
  return 'unconfigured';
}

function generateIdempotencyKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `req-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

/**
 * Typed service boundary for submitting public student/partnership requests.
 * - Live mode: calls POST /api/v1/public/registration-requests with Idempotency-Key.
 * - Dev mock mode (non-production ONLY, explicitly flagged): returns a clearly labeled mock response.
 * - Production without backend endpoint: NEVER fabricates success; throws ENDPOINT_UNAVAILABLE.
 */
export async function submitApplicationRequest(
  dto: CreateRegistrationRequestDto,
): Promise<CreateRegistrationRequestResponse> {
  const mode = getApplicationSubmissionMode();
  const idempotencyKey = dto.idempotencyKey ?? generateIdempotencyKey();

  if (mode === 'live') {
    const response = await apiRequest<CreateRegistrationRequestResponse>(
      PUBLIC_ENDPOINTS.registrationRequests,
      {
        method: 'POST',
        body: dto,
        headers: {
          'Idempotency-Key': idempotencyKey,
        },
      },
    );
    return {
      ...response,
      data: {
        ...response.data,
        mode: 'live',
      },
    };
  }

  if (mode === 'dev_mock') {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return {
      data: {
        id: 'dev-mock-00000000',
        referenceCode: `DEV-MOCK-${idempotencyKey.slice(0, 6).toUpperCase()}`,
        status: 'PENDING',
        submittedAt: new Date().toISOString(),
        mode: 'dev_mock',
      },
      meta: {
        requestId: `mock-${idempotencyKey.slice(0, 8)}`,
      },
    };
  }

  throw new ApiClientError(
    503,
    'ENDPOINT_UNAVAILABLE',
    'Public registration endpoint (/api/v1/public/registration-requests) is not connected yet.',
  );
}
