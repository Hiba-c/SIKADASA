import { test, expect } from '@playwright/test';
import { expectFeaturePage, loginAsKetua } from '../support/session';

test('halaman kas dan form pencatatan dapat dibuka', async ({ page }) => {
  await loginAsKetua(page);
  await expectFeaturePage(page, '/cash');
  await expect(page.locator('body')).toContainText(/kas/i);
  await expectFeaturePage(page, '/cash/create');
});

test('CASH-02 kas masuk tersimpan dan tampil pada daftar', async ({ page }) => {
  await page.goto('/cash/create');
  await page.locator('select').nth(1).selectOption({ label: 'Pemasukan lainnya' });
  await page.getByLabel('Nama pembayar').fill('Uji Kas Masuk');
  await page.getByLabel('Jumlah (Rp)').fill('125000');
  await page.getByLabel('Keterangan').fill('Kas masuk uji Playwright');
  await page.getByRole('button', { name: 'Simpan', exact: true }).click();
  await expect(page).toHaveURL(/cash/);
  await expect(page.locator('body')).toContainText('Uji Kas Masuk');
});

test('CASH-03 kas keluar tersimpan dan tampil pada daftar', async ({ page }) => {
  await page.goto('/cash/create');
  await page.getByLabel('Jenis transaksi').selectOption('expense');
  await page.locator('select').nth(1).selectOption({ label: 'Pengeluaran lainnya' });
  await page.getByLabel('Nama penerima').fill('Uji Kas Keluar');
  await page.getByLabel('Jumlah (Rp)').fill('25000');
  await page.getByLabel('Keterangan').fill('Kas keluar uji Playwright');
  await page.getByRole('button', { name: 'Simpan', exact: true }).click();
  await expect(page).toHaveURL(/cash/);
  await expect(page.locator('body')).toContainText('Uji Kas Keluar');
});

test('CASH-07 nominal nol ditolak oleh validasi form', async ({ page }) => {
  await page.goto('/cash/create');
  const amount = page.getByLabel('Jumlah (Rp)');
  await amount.fill('0');
  await expect(amount).toHaveJSProperty('validity.rangeUnderflow', true);
});

test('CASH-17 transaksi kas dapat dibatalkan dengan alasan dan status berubah', async ({ page }) => {
  await page.goto('/cash/create');
  await page.locator('select').nth(1).selectOption({ label: 'Pemasukan lainnya' });
  await page.getByLabel('Nama pembayar').fill('Kas untuk pembatalan');
  await page.getByLabel('Jumlah (Rp)').fill('15000');
  await page.getByLabel('Keterangan').fill('Catatan kas yang akan dibatalkan');
  await page.getByRole('button', { name: 'Simpan', exact: true }).click();
  await page.locator('tr').filter({ hasText: 'Kas untuk pembatalan' }).getByRole('link').first().click();
  await page.getByLabel('Alasan pembatalan').fill('Salah catat untuk tes');
  await page.getByRole('button', { name: 'Batalkan transaksi' }).click();
  await expect(page.locator('body')).toContainText('Dibatalkan');
  await expect(page.locator('body')).toContainText('Salah catat untuk tes');
});

test('CASH-04 kategori wajib diisi sebelum pencatatan', async ({ page }) => {
  await page.goto('/cash/create');
  const category = page.locator('select').nth(1);
  await expect(category).toHaveJSProperty('validity.valueMissing', true);
});

test('CASH-05 kategori yang tampil mengikuti jenis kas yang dipilih', async ({ page }) => {
  await page.goto('/cash/create');
  await page.getByLabel('Jenis transaksi').selectOption('expense');
  const options = await page.locator('select').nth(1).locator('option').allTextContents();
  expect(options).toContain('Pengeluaran lainnya');
  expect(options).not.toContain('Pemasukan lainnya');
});

test('CASH-06 nama pembayar tidak boleh kurang dari dua karakter', async ({ page }) => {
  await page.goto('/cash/create');
  const payer = page.getByLabel('Nama pembayar');
  await payer.fill('A');
  await expect(payer).toHaveJSProperty('validity.tooShort', true);
});

test('CASH-08 tanggal kas wajib diisi', async ({ page }) => {
  await page.goto('/cash/create');
  const date = page.getByLabel('Tanggal');
  await date.fill('');
  await expect(date).toHaveJSProperty('validity.valueMissing', true);
});

test('CASH-09 keterangan kas minimal tiga karakter', async ({ page }) => {
  await page.goto('/cash/create');
  const description = page.getByLabel('Keterangan');
  await description.fill('ab');
  await expect(description).toHaveJSProperty('validity.tooShort', true);
});

test('CASH-10 dan CASH-11 kategori kas masuk dan keluar dapat dibuat', async ({ page }) => {
  for (const [type, categoryName] of [
    ['income', `Kategori Masuk ${Date.now()}`],
    ['expense', `Kategori Keluar ${Date.now()}`],
  ] as const) {
    await page.goto('/cash/create');
    await page.getByLabel('Jenis transaksi').selectOption(type);
    await page.getByRole('button', { name: /Tambah kategori/ }).click();
    await page.getByLabel('Nama kategori').fill(categoryName);
    await page.getByRole('button', { name: 'Simpan kategori' }).click();
    await expect(page.locator('select').nth(1)).toContainText(categoryName);
  }
});

test('CASH-12 nama kategori duplikat untuk jenis sama ditolak', async ({ page }) => {
  await page.goto('/cash/create');
  await page.getByRole('button', { name: /Tambah kategori/ }).click();
  await page.getByLabel('Nama kategori').fill('Iuran bulanan');
  await page.getByRole('button', { name: 'Simpan kategori' }).click();
  await expect(page.locator('body')).toContainText(/sudah|terdaftar|taken/i);
});

test('CASH-13 pencarian kas menemukan pembayar', async ({ page }) => {
  await page.goto('/cash/create');
  await page.locator('select').nth(1).selectOption({ label: 'Pemasukan lainnya' });
  await page.getByLabel('Nama pembayar').fill('Pencarian Kas Khusus');
  await page.getByLabel('Jumlah (Rp)').fill('13000');
  await page.getByLabel('Keterangan').fill('Uji pencarian kas');
  await page.getByRole('button', { name: 'Simpan', exact: true }).click();
  await page.goto('/cash?search=Pencarian%20Kas%20Khusus');
  await expect(page.locator('body')).toContainText('Pencarian Kas Khusus');
});

test('CASH-14 filter jenis dan CASH-15 filter status mengubah hasil daftar', async ({ page }) => {
  await page.goto('/cash?type=expense');
  await expect(page.locator('select').nth(0)).toHaveValue('expense');
  await expect(page.locator('tbody')).not.toContainText('Pemasukan');
  await page.goto('/cash?status=reversed');
  await expect(page.locator('select').nth(1)).toHaveValue('reversed');
});

test('CASH-16 detail catatan menunjukkan informasi transaksi', async ({ page }) => {
  await page.goto('/cash/create');
  await page.locator('select').nth(1).selectOption({ label: 'Pemasukan lainnya' });
  await page.getByLabel('Nama pembayar').fill('Kas untuk detail');
  await page.getByLabel('Jumlah (Rp)').fill('17000');
  await page.getByLabel('Keterangan').fill('Pemeriksaan detail catatan');
  await page.getByRole('button', { name: 'Simpan', exact: true }).click();
  await page.locator('tr').filter({ hasText: 'Kas untuk detail' }).getByRole('link').first().click();
  await expect(page.locator('body')).toContainText('Kas untuk detail');
  await expect(page.locator('body')).toContainText('Pemeriksaan detail catatan');
});

test('REC-01 kuitansi kas menampilkan transaksi yang dipilih', async ({ page }) => {
  await page.goto('/cash/create');
  await page.locator('select').nth(1).selectOption({ label: 'Pemasukan lainnya' });
  await page.getByLabel('Nama pembayar').fill('Pemeriksaan Kuitansi Kas');
  await page.getByLabel('Jumlah (Rp)').fill('23000');
  await page.getByLabel('Keterangan').fill('Kuitansi kas E2E');
  await page.getByRole('button', { name: 'Simpan', exact: true }).click();
  await page.locator('tr').filter({ hasText: 'Pemeriksaan Kuitansi Kas' }).getByRole('link').first().click();
  const receiptUrl = await page.getByRole('link', { name: 'Lihat / cetak kuitansi' }).getAttribute('href');
  const response = await page.goto(receiptUrl!);
  expect(response?.status()).toBe(200);
  await expect(page.locator('body')).toContainText('KUITANSI TRANSAKSI KAS');
  await expect(page.locator('body')).toContainText('Pemeriksaan Kuitansi Kas');
  await expect(page.locator('body')).toContainText('Rp23.000');
  await page.goto('/reports/cash?from=2026-01-01&to=2026-12-31');
  await expect(page.locator('body')).toContainText('Pemeriksaan Kuitansi Kas');
  await expect(page.locator('body')).toContainText('Rp23.000');
});

test('CASH-18 alasan pembatalan yang terlalu pendek ditolak browser', async ({ page }) => {
  await page.goto('/cash/create');
  await page.locator('select').nth(1).selectOption({ label: 'Pemasukan lainnya' });
  await page.getByLabel('Nama pembayar').fill('Kas alasan pendek');
  await page.getByLabel('Jumlah (Rp)').fill('18000');
  await page.getByLabel('Keterangan').fill('Uji validasi alasan');
  await page.getByRole('button', { name: 'Simpan', exact: true }).click();
  await page.locator('tr').filter({ hasText: 'Kas alasan pendek' }).getByRole('link').first().click();
  const reason = page.getByLabel('Alasan pembatalan');
  await reason.fill('abc');
  await expect(reason).toHaveJSProperty('validity.tooShort', true);
  await reason.fill('');
  await expect(reason).toHaveJSProperty('validity.valueMissing', true);
});

test('CASH-01/19 ringkasan kas berubah setelah transaksi lalu kembali setelah dibatalkan', async ({ page }) => {
  const totals = async () => {
    const incomeText = await page.locator('article').filter({ hasText: 'Total pemasukan' }).innerText();
    const expenseText = await page.locator('article').filter({ hasText: 'Total pengeluaran' }).innerText();
    const parse = (value: string) => Number(value.match(/Rp([\d.]+)/)?.[1].replaceAll('.', '') ?? 0);
    return { income: parse(incomeText), expense: parse(expenseText) };
  };

  await page.goto('/cash');
  const initial = await totals();
  await page.goto('/cash/create');
  await page.locator('select').nth(1).selectOption({ label: 'Pemasukan lainnya' });
  await page.getByLabel('Nama pembayar').fill('Ringkasan kas masuk');
  await page.getByLabel('Jumlah (Rp)').fill('7000');
  await page.getByLabel('Keterangan').fill('Kas ringkasan uji');
  await page.getByRole('button', { name: 'Simpan', exact: true }).click();
  await page.goto('/cash');
  await expect(page.locator('article').filter({ hasText: 'Total pemasukan' })).toContainText(`Rp${(initial.income + 7000).toLocaleString('id-ID')}`);

  await page.goto('/cash/create');
  await page.getByLabel('Jenis transaksi').selectOption('expense');
  await page.locator('select').nth(1).selectOption({ label: 'Pengeluaran lainnya' });
  await page.getByLabel('Nama penerima').fill('Ringkasan kas keluar');
  await page.getByLabel('Jumlah (Rp)').fill('3000');
  await page.getByLabel('Keterangan').fill('Kas keluar ringkasan uji');
  await page.getByRole('button', { name: 'Simpan', exact: true }).click();
  await page.goto('/cash');
  await expect(page.locator('article').filter({ hasText: 'Total pengeluaran' })).toContainText(`Rp${(initial.expense + 3000).toLocaleString('id-ID')}`);

  await page.locator('tr').filter({ hasText: 'Ringkasan kas masuk' }).getByRole('link').first().click();
  await page.getByLabel('Alasan pembatalan').fill('Uji rekonsiliasi ringkasan');
  await page.getByRole('button', { name: 'Batalkan transaksi' }).click();
  await page.goto('/cash');
  const afterReversal = await totals();
  expect(afterReversal.income).toBe(initial.income);
  expect(afterReversal.expense).toBe(initial.expense + 3000);
});

test('CASH-07 validasi menolak jumlah kosong, negatif, dan lebih dari dua desimal', async ({ page }) => {
  await page.goto('/cash/create');
  const amount = page.getByLabel('Jumlah (Rp)');
  await amount.fill('');
  await expect(amount).toHaveJSProperty('validity.valueMissing', true);
  await amount.fill('-1');
  await expect(amount).toHaveJSProperty('validity.rangeUnderflow', true);
  await amount.fill('1.001');
  await expect(amount).toHaveJSProperty('validity.stepMismatch', true);
});

test('CASH-06/08/09 validasi wajib nama tanggal dan keterangan', async ({ page }) => {
  await page.goto('/cash/create');
  const payer = page.getByLabel('Nama pembayar');
  const date = page.getByLabel('Tanggal');
  const description = page.getByLabel('Keterangan');
  await payer.fill('');
  await expect(payer).toHaveJSProperty('validity.valueMissing', true);
  await date.fill('');
  await expect(date).toHaveJSProperty('validity.valueMissing', true);
  await description.fill('');
  await expect(description).toHaveJSProperty('validity.valueMissing', true);
});

test('CASH-13 pencarian menemukan transaksi lewat nomor kategori dan deskripsi', async ({ page }) => {
  await page.goto('/cash/create');
  await page.locator('select').nth(1).selectOption({ label: 'Pemasukan lainnya' });
  await page.getByLabel('Nama pembayar').fill('Pihak Cari Multi');
  await page.getByLabel('Jumlah (Rp)').fill('19000');
  await page.getByLabel('Keterangan').fill('Deskripsi Cari Multi');
  await page.getByRole('button', { name: 'Simpan', exact: true }).click();
  await page.goto('/cash');
  const transactionNumber = await page.locator('tr').filter({ hasText: 'Pihak Cari Multi' }).locator('a').first().innerText();
  for (const query of [transactionNumber, 'Pemasukan lainnya', 'Deskripsi Cari Multi']) {
    await page.goto(`/cash?search=${encodeURIComponent(query)}`);
    await expect(page.locator('tbody')).toContainText('Pihak Cari Multi');
  }
});

test('CASH-16 detail menampilkan kategori pembuat tanggal nominal dan status transaksi', async ({ page }) => {
  await page.goto('/cash/create');
  await page.locator('select').nth(1).selectOption({ label: 'Pemasukan lainnya' });
  await page.getByLabel('Nama pembayar').fill('Detail Kas Lengkap');
  await page.getByLabel('Jumlah (Rp)').fill('26000');
  await page.getByLabel('Keterangan').fill('Memeriksa semua kolom detail');
  await page.getByRole('button', { name: 'Simpan', exact: true }).click();
  await page.locator('tr').filter({ hasText: 'Detail Kas Lengkap' }).getByRole('link').first().click();
  await expect(page.locator('body')).toContainText('Pemasukan lainnya');
  await expect(page.locator('body')).toContainText('Rp26.000');
  await expect(page.locator('body')).toContainText('Tercatat');
  await expect(page.locator('body')).toContainText('Ketua Dasawisma');
  await expect(page.locator('body')).toContainText('Memeriksa semua kolom detail');
});

test('SYS-03 klik simpan kas berulang tidak membuat catatan ganda', async ({ page }) => {
  const payer = `Klik Ganda ${Date.now()}`;
  await page.goto('/cash/create');
  await page.locator('select').nth(1).selectOption({ label: 'Pemasukan lainnya' });
  await page.getByLabel('Nama pembayar').fill(payer);
  await page.getByLabel('Jumlah (Rp)').fill('5000');
  await page.getByLabel('Keterangan').fill('Uji klik simpan berulang');
  await page.getByRole('button', { name: 'Simpan', exact: true }).dblclick();
  await expect(page).toHaveURL(/\/cash(?:\?.*)?$/);
  await expect(page.locator('tr').filter({ hasText: payer })).toHaveCount(1);
});
