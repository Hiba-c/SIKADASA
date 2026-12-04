import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

test('halaman login menampilkan kolom masuk', async ({ page }) => {
  await page.goto('/login');
  await expect(page.getByRole('heading', { name: 'Selamat Datang!' })).toBeVisible();
  await expect(page.getByLabel('Nama pengguna atau email')).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Kata sandi' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Masuk' })).toBeVisible();
});

test('ketua uji dapat masuk dan keluar', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Nama pengguna atau email').fill('ketua');
  await page.getByRole('textbox', { name: 'Kata sandi' }).fill('Playwright-Ketua-2026!');
  await page.getByRole('button', { name: 'Masuk' }).click();
  await expect(page).toHaveURL(/dashboard/);
  await page.getByRole('button', { name: 'Keluar' }).click();
  await expect(page).toHaveURL(/login/);
});

test('form login menolak kredensial yang tidak valid', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Nama pengguna atau email').fill('playwright.invalid@example.test');
  await page.getByRole('textbox', { name: 'Kata sandi' }).fill('password-tidak-valid');
  await page.getByRole('button', { name: 'Masuk' }).click();
  await expect(page.getByRole('alert').first()).toBeVisible();
  await expect(page).toHaveURL(/login/);
});
