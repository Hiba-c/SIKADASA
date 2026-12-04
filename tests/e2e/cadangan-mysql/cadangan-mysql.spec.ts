import { expect, test } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import { loginAsKetua } from '../support/session';

test('BAK-03 ketua membuat arsip backup nyata dari MySQL uji terisolasi', async ({ page }) => {
  await loginAsKetua(page);
  await page.goto('/backups');
  await page.getByRole('button', { name: 'Buat backup sekarang' }).click();
  await expect(page.getByRole('status')).toContainText('Backup berhasil dibuat');
  const archiveRow = page.locator('tr').filter({ hasText: /^sikadasa-daily-.*\.zip/ }).first();
  await expect(archiveRow).toBeVisible();
  await expect(archiveRow).toContainText('Harian');
});

test('BAK-04 ketua mengunduh ZIP backup nyata yang dibuat pada MySQL uji', async ({ page }, testInfo) => {
  await loginAsKetua(page);
  await page.goto('/backups');
  const archiveRow = page.locator('tr').filter({ hasText: /^sikadasa-daily-.*\.zip/ }).first();
  await expect(archiveRow).toBeVisible();
  const filename = (await archiveRow.locator('td').first().innerText()).trim();
  const downloadStarted = page.waitForEvent('download');
  await archiveRow.getByRole('link', { name: 'Unduh' }).click();
  const download = await downloadStarted;
  expect(download.suggestedFilename()).toBe(filename);
  const archivePath = testInfo.outputPath(filename);
  await download.saveAs(archivePath);
  const signature = (await readFile(archivePath)).subarray(0, 2).toString('ascii');
  expect(signature).toBe('PK');
});

test('BAK-05 pemulihan MySQL uji mengembalikan data dan membuat backup pengaman', async ({ page }) => {
  test.setTimeout(120_000);
  const marker = `Anggota sesudah backup ${Date.now()}`;
  await loginAsKetua(page);
  await page.goto('/members/create');
  await page.getByLabel('Nama lengkap').fill(marker);
  await page.getByLabel('Alamat', { exact: true }).fill('Data sementara uji pemulihan');
  await page.getByLabel('Tanggal bergabung').fill('2026-01-10');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();
  await expect(page.locator('body')).toContainText(marker);

  await page.goto('/backups');
  const backup = page.locator('select').getByRole('option').filter({ hasText: /^sikadasa-daily-.*\.zip$/ }).first();
  const backupName = await backup.getAttribute('value');
  expect(backupName).toBeTruthy();
  await page.getByLabel('Pilih file backup').selectOption(backupName!);
  await page.getByLabel('Ketik PULIHKAN untuk mengonfirmasi').fill('PULIHKAN');
  await page.getByRole('button', { name: 'Pulihkan' }).click();
  await expect(page).toHaveURL(/\/login/, { timeout: 60_000 });

  await loginAsKetua(page);
  await page.goto(`/members?search=${encodeURIComponent(marker)}`);
  await expect(page.locator('body')).not.toContainText(marker);
  await page.goto('/backups');
  await expect(page.locator('tbody')).toContainText('Sebelum pemulihan');
});
