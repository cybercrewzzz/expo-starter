import { AxiosError, AxiosHeaders, type AxiosResponse } from 'axios';
import { z } from 'zod';

import { ApiError, toApiError } from './errors';

function httpError(status: number, data: unknown) {
  const response = {
    status,
    data,
    statusText: '',
    headers: {},
    config: { headers: new AxiosHeaders() },
  } as AxiosResponse;
  return new AxiosError('Request failed', 'ERR_BAD_RESPONSE', response.config, {}, response);
}

describe('toApiError', () => {
  it('maps a lost connection to offline (status 0)', () => {
    const error = toApiError(new AxiosError('Network Error', 'ERR_NETWORK'));
    expect([error.status, error.code]).toEqual([0, 'offline']);
  });

  it('maps a timeout', () => {
    expect(toApiError(new AxiosError('timeout', 'ECONNABORTED')).code).toBe('timeout');
  });

  it.each([
    [401, 'unauthorized'],
    [403, 'forbidden'],
    [404, 'not_found'],
    [422, 'validation'],
    [503, 'server'],
  ])('maps HTTP %i to %s', (status, code) => {
    expect(toApiError(httpError(status, {})).code).toBe(code);
  });

  it('keeps field errors from a validation response', () => {
    const error = toApiError(
      httpError(422, { message: ['email is invalid'], fields: { email: 'Enter a valid email' } }),
    );
    expect(error.fields).toEqual({ email: 'Enter a valid email' });
    expect(error.message).toBe('email is invalid');
  });

  it('turns a schema mismatch into bad_response', () => {
    const result = z.object({ id: z.string() }).safeParse({ id: 1 });
    expect(result.success).toBe(false);
    if (!result.success) expect(toApiError(result.error).code).toBe('bad_response');
  });

  it('returns an ApiError unchanged', () => {
    const original = new ApiError(403, 'forbidden', 'no');
    expect(toApiError(original)).toBe(original);
  });
});
