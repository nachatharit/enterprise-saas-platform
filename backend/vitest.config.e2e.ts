import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['test/**/*.e2e-spec.ts'],
    // Integration suites share one database — run files sequentially.
    fileParallelism: false,
    env: { LOG_LEVEL: 'warn' },
    testTimeout: 20_000,
    hookTimeout: 30_000,
  },
});
