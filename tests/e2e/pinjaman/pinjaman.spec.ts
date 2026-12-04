import { test, expect } from '@playwright/test';
import { expectFeaturePage, loginAsKetua } from '../support/session';

test('daftar dan form pengajuan pinjaman dapat dibuka', async ({ page }) => {
  await loginAsKetua(page);
  await expectFeaturePage(page, '/loans');
  await expect(page.locator('body')).toContainText(/pinjaman/i);
  await expectFeaturePage(page, '/loans/create');
});

test('LOAN-03/09/10/13/15 dan INST-03/04/05/12 alur pinjaman dan pembayaran', async ({ page }) => {
  const memberName = `Anggota Pinjaman ${Date.now()}`;
  await page.goto('/members/create');
  await page.getByLabel('Nama lengkap').fill(memberName);
  await page.getByLabel('Alamat', { exact: true }).fill('Alamat uji pinjaman');
  await page.getByLabel('Tanggal bergabung').fill('2026-01-10');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();

  await page.goto('/loans/create');
  const memberOption = await page.getByLabel('Anggota').locator('option').filter({ hasText: memberName }).getAttribute('value');
  await page.getByLabel('Anggota').selectOption(memberOption!);
  await page.getByLabel('Pokok pinjaman (Rp)').fill('100000');
  await page.getByLabel('Jumlah angsuran').fill('2');
  await page.getByRole('button', { name: 'Simpan pengajuan' }).click();
  await expect(page.locator('body')).toContainText(memberName);
  await page.locator('tr').filter({ hasText: memberName }).getByRole('link').click();
  await page.getByRole('button', { name: 'Setujui' }).click();
  await expect(page.locator('body')).toContainText('Disetujui');
  await page.getByLabel('Tanggal pencairan').fill('2026-01-10');
  await page.getByRole('button', { name: 'Cairkan pinjaman' }).click();
  await expect(page.locator('body')).toContainText('Berjalan');
  await page.getByLabel('Angsuran').selectOption({ index: 1 });
  await page.getByLabel('Nominal diterima').fill('10000');
  await page.getByLabel('Tanggal pembayaran').fill('2026-11-29');
  await page.getByRole('button', { name: 'Bayar angsuran' }).click();
  await expect(page.locator('body')).toContainText(/ANG-/);
  await expect(page.locator('body')).toContainText('Sebagian');
  const loanPath = new URL(page.url()).pathname;
  const loanReceiptUrl = await page.locator('a[href^="/receipts/loan-payment/"]').first().getAttribute('href');
  const receiptResponse = await page.goto(loanReceiptUrl!);
  expect(receiptResponse?.status()).toBe(200);
  await expect(page.locator('body')).toContainText('KUITANSI PEMBAYARAN ANGSURAN');
  await expect(page.locator('body')).toContainText(memberName);

  await page.goto('/installments');
  await expect(page.locator('body')).toContainText(memberName);
  await expect(page.locator('body')).toContainText('Sebagian');
  await page.goto('/installments/payments');
  await expect(page.locator('body')).toContainText(memberName);
  await expect(page.locator('body')).toContainText('Rp10.000');

  await page.goto(loanPath);
  await page.getByRole('button', { name: 'Bayar angsuran' }).click();
  await expect(page.locator('body')).toContainText('Lunas');
  await expect(page.locator('body')).toContainText('Belum bayar');
  await page.goto('/installments');
  await expect(page.locator('tr').filter({ hasText: memberName })).toHaveCount(1);

  await page.goto('/loans');
  await page.locator('tr').filter({ hasText: memberName }).getByRole('link').click();
  await page.getByLabel('Angsuran').selectOption('full');
  await page.getByRole('button', { name: 'Bayar angsuran' }).click();
  await expect(page.locator('body')).toContainText('Lunas');
  await expect(page.locator('body')).toContainText('3 pembayaran tercatat');
  await page.goto('/reports/loans?from=2026-01-01&to=2026-12-31');
  await expect(page.locator('body')).toContainText(memberName);
  await expect(page.locator('body')).toContainText('Rp100.000');
});

test('LOAN-04/06/07 pengajuan kosong dan batas nominal atau jumlah angsuran divalidasi browser', async ({ page }) => {
  const memberName = `Anggota Validasi Pinjaman ${Date.now()}`;
  await page.goto('/members/create');
  await page.getByLabel('Nama lengkap').fill(memberName);
  await page.getByLabel('Alamat', { exact: true }).fill('Alamat uji validasi pinjaman');
  await page.getByLabel('Tanggal bergabung').fill('2026-01-10');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();
  await page.goto('/loans/create');

  const member = page.getByLabel('Anggota');
  const amount = page.getByLabel('Pokok pinjaman (Rp)');
  const count = page.getByLabel('Jumlah angsuran');
  const applicationDate = page.getByLabel('Tanggal pengajuan');
  await expect(member).toHaveJSProperty('validity.valueMissing', true);
  await amount.fill('');
  await expect(amount).toHaveJSProperty('validity.valueMissing', true);
  await amount.fill('0');
  await expect(amount).toHaveJSProperty('validity.rangeUnderflow', true);
  await amount.fill('-1');
  await expect(amount).toHaveJSProperty('validity.rangeUnderflow', true);
  await amount.fill('100.123');
  await expect(amount).toHaveJSProperty('validity.stepMismatch', true);
  await count.fill('0');
  await expect(count).toHaveJSProperty('validity.rangeUnderflow', true);
  await count.fill('61');
  await expect(count).toHaveJSProperty('validity.rangeOverflow', true);
  await applicationDate.fill('');
  await expect(applicationDate).toHaveJSProperty('validity.valueMissing', true);
});

test('LOAN-01/02/09/11 daftar persetujuan filter status dan penolakan tampil benar', async ({ page }) => {
  const memberName = `Anggota Ditolak ${Date.now()}`;
  await page.goto('/members/create');
  await page.getByLabel('Nama lengkap').fill(memberName);
  await page.getByLabel('Alamat', { exact: true }).fill('Alamat uji penolakan pinjaman');
  await page.getByLabel('Tanggal bergabung').fill('2026-01-10');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();

  await page.goto('/loans/create');
  const memberOption = await page.getByLabel('Anggota').locator('option').filter({ hasText: memberName }).getAttribute('value');
  await page.getByLabel('Anggota').selectOption(memberOption!);
  await page.getByLabel('Pokok pinjaman (Rp)').fill('40000');
  await page.getByLabel('Jumlah angsuran').fill('2');
  await page.getByRole('button', { name: 'Simpan pengajuan' }).click();
  const loanRow = page.locator('tr').filter({ hasText: memberName });
  await expect(loanRow).toContainText('Menunggu');
  await page.goto('/loans/approvals');
  await expect(page.locator('tbody')).toContainText(memberName);
  await page.locator('tr').filter({ hasText: memberName }).getByRole('link', { name: /Tanggapi/ }).click();
  await page.getByRole('button', { name: 'Tolak' }).click();
  await expect(page.locator('body')).toContainText('Ditolak');
  await page.goto('/loans?status=rejected');
  await expect(page.locator('tr').filter({ hasText: memberName })).toContainText('Ditolak');
  await expect(page.locator('select')).toHaveValue('rejected');
});
