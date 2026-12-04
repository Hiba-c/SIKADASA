import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e/cadangan-mysql',
  globalSetup: './tests/e2e/global-setup.ts',
  fullyParallel: false,
  workers: 1,
  reporter: [['list'], ['html', { outputFolder: 'playwright-backup-report', open: 'never' }]],
  outputDir: 'test-results-backup',
  use: {
    baseURL: 'http://127.0.0.1:8014',
    storageState: 'playwright/.auth/ketua.json',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    ...devices['Desktop Chrome'],
  },
  webServer: {
    command: 'node scripts/playwright-backup-server.mjs',
    url: 'http://127.0.0.1:8014/login',
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
