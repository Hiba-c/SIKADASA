import { test, expect } from '@playwright/test';
import { expectFeaturePage, loginAsKetua } from '../support/session';

test('audit log dapat dibuka', async ({ page }) => {
  await loginAsKetua(page);
  await expectFeaturePage(page, '/audit-logs');
});

test('AUD-01/02/04 tindakan pengguna dicatat dan detail audit dapat diperiksa', async ({ page }) => {
  const unique = Date.now();
  const username = `audit-uji-${unique}`;
  await page.goto('/users/create');
  await page.getByLabel('Nama lengkap').fill(`Pengguna Audit ${unique}`);
  await page.getByLabel('Username').fill(username);
  await page.getByLabel('Email').fill(`${username}@example.test`);
  await page.getByLabel('Peran').selectOption('bendahara');
  await page.getByRole('textbox', { name: 'Kata sandi', exact: true }).fill('Password-Audit-2026!');
  await page.getByLabel('Konfirmasi kata sandi').fill('Password-Audit-2026!');
  await page.getByRole('button', { name: /buat pengguna/i }).click();

  await page.goto('/audit-logs');
  await page.getByLabel('Filter modul').selectOption('users');
  await page.getByRole('button', { name: 'Terapkan' }).click();
  const latestLog = page.locator('tbody tr').first();
  await expect(latestLog).toContainText('Pengguna');
  await expect(latestLog).toContainText('Dibuat');
  await latestLog.getByText('Lihat detail').click();
  await expect(latestLog).toContainText(username);
  await expect(latestLog).toContainText('Ketua Dasawisma');
});
