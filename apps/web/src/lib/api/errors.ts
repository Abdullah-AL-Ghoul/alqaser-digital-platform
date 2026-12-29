import type { ApiErrorEnvelope } from '@alqaser/contracts';

export class ApiClientError extends Error {
  readonly status: number;
  readonly code: ApiErrorEnvelope['error']['code'];
  readonly fields?: ApiErrorEnvelope['error']['fields'];
  readonly requestId?: string;

  constructor(
    status: number,
    code: ApiErrorEnvelope['error']['code'],
    message: string,
    fields?: ApiErrorEnvelope['error']['fields'],
    requestId?: string,
  ) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
    this.fields = fields;
    this.requestId = requestId;
  }
}

export function isApiClientError(value: unknown): value is ApiClientError {
  return value instanceof ApiClientError;
}
