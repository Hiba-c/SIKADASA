import { test, expect } from '@playwright/test';
import { expectFeaturePage, loginAsKetua } from '../support/session';

test('daftar siklus arisan dapat dibuka', async ({ page }) => {
  await loginAsKetua(page);
  await expectFeaturePage(page, '/arisan');
  await expect(page.locator('body')).toContainText(/arisan/i);
});

test('ARI-02/08/10 siklus, iuran, dan undian berjalan sesuai urutan', async ({ page }) => {
  const memberName = `Anggota Arisan ${Date.now()}`;
  await page.goto('/members/create');
  await page.getByLabel('Nama lengkap').fill(memberName);
  await page.getByLabel('Alamat', { exact: true }).fill('Alamat uji arisan');
  await page.getByLabel('Tanggal bergabung').fill('2026-01-10');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();

  await page.goto('/arisan/create');
  const cycleName = `Siklus Uji ${Date.now()}`;
  await page.getByLabel('Nama siklus').fill(cycleName);
  await page.getByLabel('Iuran per putaran (Rp)').fill('10000');
  await page.getByLabel('Tanggal putaran pertama').fill('2026-01-10');
  await page.getByRole('checkbox', { name: new RegExp(memberName) }).check();
  await page.getByRole('button', { name: 'Simpan siklus' }).click();
  await expect(page).toHaveURL(/arisan/);
  const cycleRow = page.locator('tr').filter({ hasText: cycleName });
  await expect(cycleRow).toContainText('1');
  await page.getByRole('link', { name: new RegExp(cycleName) }).click();
  await page.getByRole('button', { name: 'Catat iuran' }).click();
  const participantOption = await page.locator('form select').last().locator('option').filter({ hasText: memberName }).getAttribute('value');
  await page.locator('form select').last().selectOption(participantOption!);
  await page.locator('input[type=date]').fill('2026-01-10');
  await page.getByRole('button', { name: 'Simpan iuran' }).click();
  await expect(page.locator('body')).toContainText(memberName);
  await expect(page.locator('body')).toContainText('Rp10.000');
  await expect(page.locator('body')).toContainText('Lunas');
  const cyclePath = new URL(page.url()).pathname;
  const paymentReceiptUrl = await page.locator('a[href^="/receipts/arisan-payment/"]').getAttribute('href');
  const paymentReceiptResponse = await page.goto(paymentReceiptUrl!);
  expect(paymentReceiptResponse?.status()).toBe(200);
  await expect(page.locator('body')).toContainText('KUITANSI IURAN ARISAN');
  await expect(page.locator('body')).toContainText(memberName);
  await page.goto(cyclePath);
  await page.getByRole('button', { name: 'Mulai undian' }).click();
  await expect(page.locator('body')).toContainText('Diundi');
  await expect(page.locator('body')).toContainText(memberName);
  await page.getByRole('button', { name: 'Catat penyaluran' }).click();
  await expect(page.locator('body')).toContainText('Penyaluran telah dicatat');
  const payoutReceiptUrl = await page.locator('a[href^="/receipts/arisan-payout/"]').getAttribute('href');
  const payoutReceiptResponse = await page.goto(payoutReceiptUrl!);
  expect(payoutReceiptResponse?.status()).toBe(200);
  await expect(page.locator('body')).toContainText('KUITANSI PENYALURAN ARISAN');
  await expect(page.locator('body')).toContainText(memberName);
  await page.goto('/reports/arisan?from=2026-01-01&to=2026-12-31');
  await expect(page.locator('body')).toContainText(cycleName);
  await expect(page.locator('body')).toContainText(memberName);
});

test('ARI-03/04/05 form siklus memvalidasi nama iuran tanggal dan wajib memilih peserta', async ({ page }) => {
  const memberName = `Anggota Validasi Arisan ${Date.now()}`;
  await page.goto('/members/create');
  await page.getByLabel('Nama lengkap').fill(memberName);
  await page.getByLabel('Alamat', { exact: true }).fill('Alamat validasi arisan');
  await page.getByLabel('Tanggal bergabung').fill('2026-01-10');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();

  await page.goto('/arisan/create');
  const name = page.getByLabel('Nama siklus');
  const contribution = page.getByLabel('Iuran per putaran (Rp)');
  const startedAt = page.getByLabel('Tanggal putaran pertama');
  await name.fill('');
  await expect(name).toHaveJSProperty('validity.valueMissing', true);
  await contribution.fill('0');
  await expect(contribution).toHaveJSProperty('validity.rangeUnderflow', true);
  await contribution.fill('10.001');
  await expect(contribution).toHaveJSProperty('validity.stepMismatch', true);
  await startedAt.fill('');
  await expect(startedAt).toHaveJSProperty('validity.valueMissing', true);
  await expect(page.getByRole('button', { name: 'Simpan siklus' })).toBeDisabled();
});
