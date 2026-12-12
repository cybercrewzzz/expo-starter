import { isAxiosError } from 'axios';
import { z } from 'zod';

/**
 * The one error type screens see. Every failure (HTTP error, lost connection, a response that
 * doesn't match its schema, a bug) becomes an ApiError; screens never read axios or Zod errors.
 */
export type ApiErrorCode =
  | 'offline'
  | 'timeout'
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'validation'
  | 'server'
  | 'bad_response'
  | 'unknown';

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: ApiErrorCode,
    message: string,
    /** Field errors from a 400 / 422 response, keyed by field name. */
    readonly fields: Record<string, string> = {},
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/** The error body this template expects from the backend. Adjust it to yours. */
const ErrorBodySchema = z.object({
  message: z.union([z.string(), z.array(z.string())]).optional(),
  fields: z.record(z.string(), z.string()).optional(),
});

function codeForStatus(status: number): ApiErrorCode {
  if (status === 401) return 'unauthorized';
  if (status === 403) return 'forbidden';
  if (status === 404) return 'not_found';
  if (status === 400 || status === 422) return 'validation';
  if (status >= 500) return 'server';
  return 'unknown';
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;

  if (error instanceof z.ZodError) {
    // The server answered, but not in the shape the app expects: a contract change.
    return new ApiError(200, 'bad_response', 'The response did not match its schema');
  }

  if (isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') return new ApiError(0, 'timeout', 'The request timed out');
    if (!error.response) return new ApiError(0, 'offline', 'No connection');

    const { status, data } = error.response;
    const body = ErrorBodySchema.safeParse(data);
    const message = body.success && body.data.message ? [body.data.message].flat().join(', ') : error.message;
    return new ApiError(status, codeForStatus(status), message, body.success ? (body.data.fields ?? {}) : {});
  }

  return new ApiError(0, 'unknown', error instanceof Error ? error.message : 'Unknown error');
}
