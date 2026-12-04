import { test, expect } from '@playwright/test';
import { expectFeaturePage, loginAsKetua } from '../support/session';

test('indeks laporan dan laporan tiap bidang dapat dibuka', async ({ page }) => {
  await loginAsKetua(page);
  await expectFeaturePage(page, '/reports');
  for (const type of ['cash', 'savings', 'loans', 'arisan', 'financial']) {
    await expectFeaturePage(page, `/reports/${type}`);
    await expect(page.getByLabel('Dari tanggal')).toBeVisible();
    await expect(page.getByLabel('Sampai tanggal')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Unduh PDF' })).toBeVisible();
  }
});

test('REP-08/09/10 laporan mengikuti rentang dan PDF dapat diunduh', async ({ page }) => {
  await loginAsKetua(page);
  await page.goto('/reports/cash?from=2000-01-01&to=2000-01-02');
  await expect(page.getByLabel('Dari tanggal')).toHaveValue('2000-01-01');
  await expect(page.getByLabel('Sampai tanggal')).toHaveValue('2000-01-02');
  await expect(page.locator('body')).toContainText('Tidak ada transaksi pada rentang tanggal ini.');

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Unduh PDF' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
});
