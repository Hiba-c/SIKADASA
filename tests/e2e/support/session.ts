import { expect, type Page } from '@playwright/test';

export async function loginAsKetua(page: Page) {
  await page.goto('/dashboard');
  if (/dashboard/.test(page.url())) return;
  await page.goto('/login');
  await page.getByLabel('Nama pengguna atau email').fill('ketua');
  await page.getByRole('textbox', { name: 'Kata sandi' }).fill('Playwright-Ketua-2026!');
  await page.getByRole('button', { name: 'Masuk' }).click();
  await expect(page).toHaveURL(/dashboard/);
}

export async function expectFeaturePage(page: Page, path: string) {
  await page.goto(path);
  await expect(page).not.toHaveURL(/login/);
  await expect(page.locator('body')).not.toContainText('Server Error');
  await expect(page.locator('body')).not.toContainText('Internal Server Error');
}
