import { AxiosError, AxiosHeaders, type AxiosResponse } from 'axios';
import { ApiError, toApiError } from './http';

function axiosErrorWith(status: number, data: unknown): AxiosError {
  const response = {
    status,
    data,
    statusText: '',
    headers: {},
    config: { headers: new AxiosHeaders() },
  } as AxiosResponse;
  return new AxiosError('Request failed', 'ERR_BAD_REQUEST', undefined, undefined, response);
}

describe('toApiError', () => {
  it('uses the server message and status', () => {
    const error = toApiError(axiosErrorWith(403, { message: 'Forbidden resource' }));

    expect(error).toBeInstanceOf(ApiError);
    expect(error.status).toBe(403);
    expect(error.message).toBe('Forbidden resource');
  });

  it('joins validation messages returned as an array', () => {
    const error = toApiError(
      axiosErrorWith(400, { message: ['email must be an email', 'name is required'] }),
    );

    expect(error.message).toBe('email must be an email, name is required');
  });

  it('marks failures without a response as network errors', () => {
    const error = toApiError(new AxiosError('Network Error', 'ERR_NETWORK'));

    expect(error.isNetworkError).toBe(true);
    expect(error.message).toMatch(/unable to reach the server/i);
  });

  it('wraps unknown values', () => {
    expect(toApiError('boom').message).toBe('Unexpected error');
  });
});
