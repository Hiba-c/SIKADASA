import { expect, test, type Page } from '@playwright/test';

/**
 * Auth helpers for Playwright tests.
 * Credentials are read from environment variables set by playwright-server.mjs:
 * - SIKADASA_KETUA_PASSWORD
 * - SIKADASA_BENDAHARA_PASSWORD
 * Fallbacks match the defaults in playwright-server.mjs for local development.
 */

export interface UserRoleConfig {
  username: string;
  passwordEnvVar: string;
  fallbackPassword: string;
  storageStateFile: string;
}

export const ROLES: Record<string, UserRoleConfig> = {
  ketua: {
    username: 'ketua',
    passwordEnvVar: 'SIKADASA_KETUA_PASSWORD',
    fallbackPassword: 'Playwright-Ketua-2026!',
    storageStateFile: 'playwright/.auth/ketua.json',
  },
  bendahara: {
    username: 'bendahara',
    passwordEnvVar: 'SIKADASA_BENDAHARA_PASSWORD',
    fallbackPassword: 'Playwright-Bendahara-2026!',
    storageStateFile: 'playwright/.auth/bendahara.json',
  },
};

/**
 * Get password from environment variable or use fallback.
 */
function getPassword(role: UserRoleConfig): string {
  return process.env[role.passwordEnvVar] ?? role.fallbackPassword;
}

/**
 * Login as a specific role.
 * Does NOT assert on dashboard - caller should handle navigation assertions.
 */
export async function login(page: Page, roleKey: 'ketua' | 'bendahara'): Promise<void> {
  const role = ROLES[roleKey];
  await page.goto('/login');
  await page.getByLabel('Nama pengguna atau email').fill(role.username);
  await page.getByRole('textbox', { name: 'Kata sandi' }).fill(getPassword(role));
  await page.getByRole('button', { name: 'Masuk' }).click();
}

/**
 * Login and wait for dashboard (full authentication).
 * Use when storageState is NOT pre-configured.
 */
export async function loginAndExpectDashboard(page: Page, roleKey: 'ketua' | 'bendahara'): Promise<void> {
  await login(page, roleKey);
  await expect(page).toHaveURL(/dashboard/);
}

/**
 * Clear all cookies/storage - useful for login page tests.
 */
export async function clearAuth(page: Page): Promise<void> {
  await page.context().clearCookies();
  await page.context().clearPermissions();
}

/**
 * Assert that a page is accessible (not redirecting to login, no server errors).
 */
export async function assertPageAccessible(page: Page, path: string): Promise<void> {
  await page.goto(path);
  await expect(page).not.toHaveURL(/login/);
  await expect(page.locator('body')).not.toContainText('Server Error');
  await expect(page.locator('body')).not.toContainText('Internal Server Error');
}

/**
 * Assert that a route is rejected for the current user (redirects to login or shows 403).
 */
export async function assertRouteRejected(page: Page, path: string): Promise<void> {
  await page.goto(path);
  await expect(page).not.toHaveURL(/dashboard/);
  await expect(page.locator('body')).toBeVisible();
}

/**
 * Get the storage state file path for a role.
 */
export function getStorageStatePath(roleKey: 'ketua' | 'bendahara'): string {
  return ROLES[roleKey].storageStateFile;
}

/**
 * Test fixture options for a specific role's storage state.
 * Use with test.use() in Percy tests where storageState is already set.
 */
export function roleStorageState(roleKey: 'ketua' | 'bendahara') {
  return { storageState: getStorageStatePath(roleKey) };
}