import { test, expect } from '@playwright/test';
import { expectFeaturePage, loginAsKetua } from '../support/session';

async function createMemberAndOpenSavings(page: import('@playwright/test').Page): Promise<string> {
  const name = `Anggota Tabungan ${Date.now()}`;
  await page.goto('/members/create');
  await page.getByLabel('Nama lengkap').fill(name);
  await page.getByLabel('Alamat', { exact: true }).fill('Alamat uji tabungan');
  await page.getByLabel('Tanggal bergabung').fill('2026-01-10');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();
  await page.goto('/savings');
  await page.getByRole('link', { name: new RegExp(name) }).click();
  await expect(page.getByRole('heading', { name })).toBeVisible();
  return name;
}

test('daftar tabungan dapat dibuka', async ({ page }) => {
  await loginAsKetua(page);
  await expectFeaturePage(page, '/savings');
  await expect(page.locator('body')).toContainText(/tabungan/i);
});

test('SAV-05 dan SAV-11 setoran menambah saldo tabungan', async ({ page }) => {
  await createMemberAndOpenSavings(page);
  await page.getByRole('link', { name: 'Setor' }).click();
  await page.getByLabel('Jumlah (Rp)').fill('100000');
  await page.getByLabel('Keterangan').fill('Setoran uji Playwright');
  await page.getByRole('button', { name: 'Simpan setoran' }).click();
  await expect(page).toHaveURL(/savings/);
  await page.getByRole('link', { name: /Anggota Tabungan/ }).first().click();
  await expect(page.locator('body')).toContainText('Setoran uji Playwright');
  await expect(page.locator('body')).toContainText('Rp100.000');
  const receiptUrl = await page.locator('a[href^="/receipts/savings/"]').first().getAttribute('href');
  const response = await page.goto(receiptUrl!);
  expect(response?.status()).toBe(200);
  await expect(page.locator('body')).toContainText('KUITANSI SETORAN TABUNGAN');
  await expect(page.locator('body')).toContainText('Anggota Tabungan');
  await page.goto('/reports/savings?from=2026-01-01&to=2026-12-31');
  await expect(page.locator('body')).toContainText('Setoran uji Playwright');
  await expect(page.locator('body')).toContainText('Rp100.000');
});

test('penarikan melebihi saldo dicegah pada formulir', async ({ page }) => {
  await createMemberAndOpenSavings(page);
  await page.getByRole('link', { name: 'Tarik' }).click();
  const amount = page.getByLabel('Jumlah (Rp)');
  await amount.fill('10');
  await expect(amount).toHaveJSProperty('validity.rangeOverflow', true);
});

test('SAV-06/10/12 penarikan sah mengurangi saldo dan tampil di riwayat', async ({ page }) => {
  const name = `Anggota Tarik ${Date.now()}`;
  await page.goto('/members/create');
  await page.getByLabel('Nama lengkap').fill(name);
  await page.getByLabel('Alamat', { exact: true }).fill('Alamat uji penarikan');
  await page.getByLabel('Tanggal bergabung').fill('2026-01-10');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();
  await page.goto('/savings');
  await page.getByRole('link', { name: new RegExp(name) }).click();
  await page.getByRole('link', { name: 'Setor' }).click();
  await page.getByLabel('Jumlah (Rp)').fill('100000');
  await page.getByLabel('Keterangan').fill('Saldo awal uji penarikan');
  await page.getByRole('button', { name: 'Simpan setoran' }).click();
  await page.goto('/savings');
  await page.getByRole('link', { name: new RegExp(name) }).click();
  await expect(page.getByRole('heading', { name })).toBeVisible();
  const withdrawalUrl = await page.getByRole('link', { name: 'Tarik' }).getAttribute('href');
  await page.goto(withdrawalUrl!);
  await expect(page.getByRole('heading', { name: 'Tarik Tabungan' })).toBeVisible();
  await page.getByLabel('Jumlah (Rp)').fill('25000');
  await page.getByLabel('Keterangan').fill('Penarikan uji Playwright');
  await page.getByRole('button', { name: 'Simpan penarikan' }).click();
  await expect(page.locator('body')).toContainText('Rp75.000');
  await page.getByRole('link', { name: new RegExp(name) }).click();
  await expect(page.locator('body')).toContainText('Penarikan uji Playwright');
  await expect(page.locator('body')).toContainText('Tarik');
});

test('SAV-02/03 pencarian rekening menemukan anggota berdasarkan nama dan kode', async ({ page }) => {
  const name = `Anggota Cari Tabungan ${Date.now()}`;
  await page.goto('/members/create');
  await page.getByLabel('Nama lengkap').fill(name);
  await page.getByLabel('Alamat', { exact: true }).fill('Alamat uji pencarian');
  await page.getByLabel('Tanggal bergabung').fill('2026-01-10');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();
  await page.goto('/savings');
  const memberLink = page.getByRole('link', { name: new RegExp(name) });
  const registrationCode = (await memberLink.locator('span').nth(1).textContent())?.trim();
  expect(registrationCode).toBeTruthy();
  await page.getByPlaceholder('Cari nama atau kode anggota').fill(name);
  await page.getByRole('button', { name: 'Cari' }).click();
  await expect(page.getByRole('link', { name: new RegExp(name) })).toBeVisible();
  await expect(page.locator('body')).not.toContainText('Belum ada rekening tabungan.');
  await page.getByPlaceholder('Cari nama atau kode anggota').fill(registrationCode!);
  await page.getByRole('button', { name: 'Cari' }).click();
  await expect(page.getByRole('link', { name: new RegExp(registrationCode!) })).toBeVisible();
});

test('SAV-07/08 setoran dan penarikan menolak kosong nol negatif desimal dan tanggal kosong', async ({ page }) => {
  const memberName = await createMemberAndOpenSavings(page);
  await page.getByRole('link', { name: 'Setor' }).click();
  const amount = page.getByLabel('Jumlah (Rp)');
  const date = page.getByLabel('Tanggal');
  await amount.fill('');
  await expect(amount).toHaveJSProperty('validity.valueMissing', true);
  await amount.fill('0');
  await expect(amount).toHaveJSProperty('validity.rangeUnderflow', true);
  await amount.fill('-1');
  await expect(amount).toHaveJSProperty('validity.rangeUnderflow', true);
  await amount.fill('1.001');
  await expect(amount).toHaveJSProperty('validity.stepMismatch', true);
  await date.fill('');
  await expect(date).toHaveJSProperty('validity.valueMissing', true);

  await page.goto('/savings');
  const accountHref = await page.getByRole('link', { name: new RegExp(memberName) }).getAttribute('href');
  await page.goto(`${accountHref}/withdrawal`);
  const withdrawalAmount = page.getByLabel('Jumlah (Rp)');
  await withdrawalAmount.fill('0');
  await expect(withdrawalAmount).toHaveJSProperty('validity.rangeUnderflow', true);
  await withdrawalAmount.fill('1.001');
  await expect(withdrawalAmount).toHaveJSProperty('validity.stepMismatch', true);
});

test('SAV-09 pengunjung tanpa login tidak dapat membuka form transaksi rekening', async ({ page }) => {
  await createMemberAndOpenSavings(page);
  const withdrawalHref = await page.getByRole('link', { name: 'Tarik' }).getAttribute('href');
  await page.context().clearCookies();
  await page.goto(withdrawalHref!);
  await expect(page).toHaveURL(/\/login/);
});
