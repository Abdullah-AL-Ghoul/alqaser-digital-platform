/**
 * Shared public application request & partnership request contracts.
 * Aligned with SRS v1.0 §6.2 (FR-REG-001..005), §12.3, and legacy source validation hints.
 */

export type ApplicationRequestType = 'student' | 'partner';

export type ApplicationStatus =
  | 'PENDING'
  | 'NEEDS_INFO'
  | 'APPROVED'
  | 'REJECTED'
  | 'WITHDRAWN';

export interface CreateRegistrationRequestDto {
  type: ApplicationRequestType;
  fullName: string;
  /** Required applicant email; future acceptance communication is sent here after approval. */
  email: string;
  phone: string;
  details: string;
  /** Optional program slug when applying from a specific program detail page. */
  programSlug?: string;
  /** Required explicit acknowledgement that submission is not final admission. */
  privacyAcknowledged: boolean;
  /** Optional client-generated idempotency key (SRS §12.1). */
  idempotencyKey?: string;
}

export interface CreateRegistrationRequestResponse {
  data: {
    id: string;
    referenceCode: string;
    status: 'PENDING';
    submittedAt: string;
    /** Explicit mode marker so development mocks are never mistaken for live persistence. */
    mode: 'live' | 'dev_mock';
  };
  meta: {
    requestId: string;
  };
}

export interface ApiFieldError {
  field: string;
  code:
    | 'REQUIRED'
    | 'TOO_SHORT'
    | 'TOO_LONG'
    | 'INVALID_FORMAT'
    | 'INVALID_VALUE'
    | 'CONSENT_REQUIRED';
  message?: string;
}

export interface ApiErrorEnvelope {
  error: {
    code:
      | 'VALIDATION_ERROR'
      | 'RATE_LIMITED'
      | 'ENDPOINT_UNAVAILABLE'
      | 'NETWORK_ERROR'
      | 'TIMEOUT'
      | 'SERVER_ERROR'
      | 'UNAUTHORIZED'
      | 'FORBIDDEN'
      | 'NOT_FOUND'
      | 'CONFLICT';
    message: string;
    fields?: ApiFieldError[];
  };
  meta?: {
    requestId?: string;
  };
}

/**
 * Legacy prototype validation rules preserved strictly as shared constants:
 * - fullName: 3–80 chars
 * - phone: 9–15 digits, optional leading '+'
 * - details: max 600 chars
 */
export const APPLICATION_VALIDATION = {
  fullNameMin: 3,
  fullNameMax: 80,
  phonePattern: /^\+?\d{9,15}$/,
  detailsMax: 600,
} as const;
