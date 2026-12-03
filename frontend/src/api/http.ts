import axios, { AxiosError, type AxiosInstance } from 'axios';

/** Error shape every page/store can rely on, regardless of what went wrong on the wire. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number | null,
    readonly details?: unknown,
  ) {
    super(message);
    this.name = 'ApiError';
  }

  get isNetworkError(): boolean {
    return this.status === null;
  }
}

interface ErrorBody {
  message?: string | string[];
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  if (error instanceof AxiosError) {
    if (!error.response) {
      return new ApiError('Unable to reach the server. Check your connection.', null);
    }
    const body = error.response.data as ErrorBody | undefined;
    const message = Array.isArray(body?.message)
      ? body.message.join(', ')
      : (body?.message ?? error.message);
    return new ApiError(message, error.response.status, body);
  }
  return new ApiError(error instanceof Error ? error.message : 'Unexpected error', null);
}

/** Centralised HTTP client — every API module goes through this instance. */
export const http: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL ?? '/api/v1',
  withCredentials: true,
  timeout: 15_000,
});

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(toApiError(error)),
);
