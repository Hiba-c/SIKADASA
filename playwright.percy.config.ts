import { defineConfig, devices } from '@playwright/test';

/**
 * Percy Visual Regression Testing Configuration
 *
 * Run with: npx playwright test -c playwright.percy.config.ts
 *
 * IMPORTANT: For Percy.io upload to work, you MUST:
 * 1. Set PERCY_TOKEN environment variable (get from percy.io project settings)
 * 2. Run via Percy CLI wrapper: npx percy exec -- npx playwright test -c playwright.percy.config.ts
 *
 * Alternative: set PERCY_TOKEN and run directly:
 *   PERCY_TOKEN=your_token npx playwright test -c playwright.percy.config.ts
 *
 * This config is separate from the main playwright.config.ts to keep
 * visual tests isolated from functional catalog-160 tests.
 *
 * Two projects are defined:
 * - percy-ketua: runs visual tests as Ketua (chairperson)
 * - percy-bendahara: runs visual tests as Bendahara (treasurer)
 */
export default defineConfig({
  testDir: './tests/e2e',
  testMatch: '**/percy-visual.spec.ts',
  globalSetup: './tests/e2e/global-setup.ts',
  fullyParallel: false,
  workers: 1,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report/percy', open: 'never' }],
  ],
  outputDir: 'test-results/percy',
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || 'http://127.0.0.1:8013',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    ...devices['Desktop Chrome'],
  },
  projects: [
    {
      name: 'percy-ketua',
      use: {
        storageState: 'playwright/.auth/ketua.json',
        viewport: { width: 1280, height: 720 },
      },
    },
    {
      name: 'percy-bendahara',
      use: {
        storageState: 'playwright/.auth/bendahara.json',
        viewport: { width: 1280, height: 720 },
      },
    },
  ],
  webServer: {
    command: 'node scripts/playwright-server.mjs',
    url: 'http://127.0.0.1:8013/login',
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});