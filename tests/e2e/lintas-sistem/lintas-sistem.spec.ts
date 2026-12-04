import { test, expect } from '@playwright/test';
import { loginAsKetua } from '../support/session';

test('SYS-04 filter laporan tetap terpasang setelah halaman dimuat ulang', async ({ page }) => {
  await loginAsKetua(page);
  await page.goto('/reports/cash?from=2000-01-01&to=2000-01-02');
  await expect(page.getByLabel('Dari tanggal')).toHaveValue('2000-01-01');
  await expect(page.getByLabel('Sampai tanggal')).toHaveValue('2000-01-02');
  await page.reload();
  await expect(page.getByLabel('Dari tanggal')).toHaveValue('2000-01-01');
  await expect(page.getByLabel('Sampai tanggal')).toHaveValue('2000-01-02');
  await expect(page.locator('body')).toContainText('Tidak ada transaksi pada rentang tanggal ini.');
});

test('SYS-08 navigasi dan laporan tetap dapat digunakan pada layar ponsel', async ({ page }) => {
  await loginAsKetua(page);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/reports/cash');
  await expect(page.getByRole('heading', { name: 'Laporan Kas', level: 1 })).toBeVisible();
  await expect(page.getByLabel('Dari tanggal')).toBeVisible();
  await expect(page.getByLabel('Sampai tanggal')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Unduh PDF' })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

  await page.getByRole('button', { name: 'Buka menu navigasi' }).click();
  const navigation = page.getByRole('navigation', { name: 'Navigasi utama' });
  await expect(navigation).toBeVisible();
  await navigation.getByRole('link', { name: 'Kas', exact: true }).click();
  await expect(page).toHaveURL(/\/cash/);
  await expect(page.getByRole('heading', { name: 'Kas', level: 1 })).toBeVisible();
  await page.goto('/cash/create');
  await expect(page.getByLabel('Jenis transaksi')).toBeVisible();
  await expect(page.getByLabel('Jumlah (Rp)')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Simpan', exact: true })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.goto('/members');
  await expect(page.getByRole('heading', { name: 'Data Anggota' })).toBeVisible();
  await expect(page.locator('table')).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});
