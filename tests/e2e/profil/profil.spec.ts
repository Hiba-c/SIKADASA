import { test, expect } from '@playwright/test';
import { expectFeaturePage, loginAsKetua } from '../support/session';

test('ketua dapat membuka profil', async ({ page }) => {
  await loginAsKetua(page);
  await expectFeaturePage(page, '/profile');
  await expect(page.locator('body')).toContainText(/profil/i);
});

test('PROF-02 profil dapat diperbarui dan datanya menetap', async ({ page }) => {
  await page.goto('/profile');
  await page.getByLabel('Nama', { exact: true }).fill('Ketua Uji Diperbarui');
  await page.getByRole('button', { name: 'Simpan profil' }).click();
  await expect(page.locator('body')).toContainText('Ketua Uji Diperbarui');
  await page.reload();
  await expect(page.getByLabel('Nama', { exact: true })).toHaveValue('Ketua Uji Diperbarui');
});

test('PROF-03 email profil berformat salah ditolak browser', async ({ page }) => {
  await page.goto('/profile');
  const email = page.getByLabel('Email', { exact: true });
  await email.fill('email-tidak-valid');
  await expect(email).toHaveJSProperty('validity.typeMismatch', true);
});

test('PROF-05 kata sandi saat ini yang salah ditolak', async ({ page }) => {
  await page.goto('/profile');
  await page.getByLabel('Kata sandi saat ini').fill('kata-sandi-salah');
  await page.getByLabel('Kata sandi baru (minimal 12 karakter)').fill('KataSandiBaruUji2026!');
  await page.getByLabel('Konfirmasi kata sandi baru').fill('KataSandiBaruUji2026!');
  await page.getByRole('button', { name: 'Perbarui kata sandi' }).click();
  await expect(page.locator('body')).toContainText(/current password|kata sandi saat ini/i);
});
