import { http } from './http';

export type DependencyStatus = 'up' | 'down';

export interface HealthReport {
  status: 'ok' | 'error' | 'shutting_down';
  info?: Record<string, { status: DependencyStatus; message?: string }>;
  error?: Record<string, { status: DependencyStatus; message?: string }>;
}

export const healthApi = {
  /** The health endpoint answers 503 with a full report when a dependency is down. */
  async get(): Promise<HealthReport> {
    const { data } = await http.get<HealthReport>('/health', {
      validateStatus: (status) => status === 200 || status === 503,
    });
    return data;
  },
};
