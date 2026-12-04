import { test, expect } from '@playwright/test';
import { expectFeaturePage, loginAsKetua } from '../support/session';

test('halaman cadangan dapat dibuka oleh ketua', async ({ page }) => {
  await loginAsKetua(page);
  await expectFeaturePage(page, '/backups');
  await expect(page.getByRole('heading', { name: 'Backup dan pemulihan' })).toBeVisible();
  await expect(page.getByText('Belum ada file backup.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Pulihkan' })).toBeDisabled();
});

test('BAK-03 pembuatan backup di database SQLite uji gagal dengan aman dan menjelaskan alasannya', async ({ page }) => {
  await loginAsKetua(page);
  await page.goto('/backups');
  await page.getByRole('button', { name: 'Buat backup sekarang' }).click();
  await expect(page.getByRole('alert')).toContainText('Backup gagal dibuat.');
  await expect(page.locator('body')).toContainText('Belum ada file backup.');
  await expect(page.getByRole('button', { name: 'Pulihkan' })).toBeDisabled();
});

test('BAK-06 formulir pemulihan meminta file dan frasa konfirmasi', async ({ page }) => {
  await loginAsKetua(page);
  await page.goto('/backups');
  const backup = page.getByLabel('Pilih file backup');
  const confirmation = page.getByLabel('Ketik PULIHKAN untuk mengonfirmasi');
  await expect(backup).toHaveJSProperty('validity.valueMissing', true);
  await expect(confirmation).toHaveJSProperty('validity.valueMissing', true);
  await expect(page.getByRole('button', { name: 'Pulihkan' })).toBeDisabled();
});

test('BAK-02 Bendahara ditolak pada halaman dan unduhan cadangan', async ({ page }) => {
  await page.context().clearCookies();
  await page.goto('/login');
  await page.getByLabel('Nama pengguna atau email').fill('bendahara');
  await page.getByRole('textbox', { name: 'Kata sandi' }).fill('Playwright-Bendahara-2026!');
  await page.getByRole('button', { name: 'Masuk' }).click();
  await expect(page).toHaveURL(/dashboard/);

  const pageResponse = await page.goto('/backups');
  expect(pageResponse?.status()).toBe(403);
  await expect(page.locator('body')).toContainText('Akses ditolak');
  const downloadResponse = await page.goto('/backups/sikadasa-daily-20261129-000000.zip/download');
  expect(downloadResponse?.status()).toBe(403);
});
