import { test, expect } from '@playwright/test';
import { expectFeaturePage, loginAsKetua } from '../support/session';

test('halaman batch pencairan tabungan dapat dibuka', async ({ page }) => {
  await loginAsKetua(page);
  await expectFeaturePage(page, '/savings/payouts');
  await expect(page.locator('body')).toContainText(/pencairan|tabungan/i);
});

test('PAY-01 pratinjau batch pencairan dapat dibuat dan rincian anggota tampil', async ({ page }) => {
  const memberName = `Anggota Pencairan ${Date.now()}`;
  await page.goto('/members/create');
  await page.getByLabel('Nama lengkap').fill(memberName);
  await page.getByLabel('Alamat', { exact: true }).fill('Alamat uji pencairan');
  await page.getByLabel('Tanggal bergabung').fill('2026-01-10');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();

  await page.goto('/savings');
  await page.getByRole('link', { name: new RegExp(memberName) }).click();
  await page.getByRole('link', { name: 'Setor' }).click();
  await page.getByLabel('Jumlah (Rp)').fill('125000');
  await page.getByLabel('Keterangan').fill('Saldo untuk pratinjau pencairan');
  await page.getByRole('button', { name: 'Simpan setoran' }).click();

  await page.goto('/savings/payouts');
  await expect(page.getByRole('heading', { name: 'Pencairan Tabungan Idulfitri' })).toBeVisible();
  await page.getByRole('button', { name: 'Buat pratinjau batch' }).click();
  await expect(page).toHaveURL(/\/savings\/payouts\/\d+$/);
  await expect(page.locator('body')).toContainText(memberName);
  await expect(page.locator('body')).toContainText('Rp125.000');
  await expect(page.locator('body')).toContainText('Menunggu persetujuan Ketua');
});
