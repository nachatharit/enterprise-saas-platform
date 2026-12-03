import { flushPromises, mount } from '@vue/test-utils';
import { createVuetify } from 'vuetify';
import { ApiError } from '@/api/http';
import { healthApi } from '@/api/health.api';
import SystemStatusPage from './SystemStatusPage.vue';

vi.mock('@/api/health.api', () => ({ healthApi: { get: vi.fn() } }));

const vuetify = createVuetify();

function mountPage() {
  return mount(SystemStatusPage, { global: { plugins: [vuetify] } });
}

describe('SystemStatusPage', () => {
  beforeAll(() => {
    // Vuetify layout components rely on ResizeObserver, which happy-dom may lack.
    globalThis.ResizeObserver ??= class {
      observe(): void {}
      unobserve(): void {}
      disconnect(): void {}
    };
  });

  beforeEach(() => {
    vi.mocked(healthApi.get).mockReset();
  });

  it('shows each dependency when the API is healthy', async () => {
    vi.mocked(healthApi.get).mockResolvedValue({
      status: 'ok',
      info: { database: { status: 'up' }, redis: { status: 'up' } },
    });

    const wrapper = mountPage();
    await flushPromises();

    expect(wrapper.get('[data-testid="overall-status"]').text()).toBe('Operational');
    expect(wrapper.text()).toContain('database');
    expect(wrapper.text()).toContain('redis');
  });

  it('marks the API as degraded when a dependency is down', async () => {
    vi.mocked(healthApi.get).mockResolvedValue({
      status: 'error',
      info: { redis: { status: 'up' } },
      error: { database: { status: 'down', message: 'connection refused' } },
    });

    const wrapper = mountPage();
    await flushPromises();

    expect(wrapper.get('[data-testid="overall-status"]').text()).toBe('Degraded');
    expect(wrapper.text()).toContain('connection refused');
  });

  it('shows an error when the API is unreachable', async () => {
    vi.mocked(healthApi.get).mockRejectedValue(new ApiError('Unable to reach the server.', null));

    const wrapper = mountPage();
    await flushPromises();

    expect(wrapper.get('[data-testid="error"]').text()).toContain('Unable to reach the server.');
  });
});
