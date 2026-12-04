import { test, expect } from '@playwright/test';
import { expectFeaturePage } from '../support/session';

async function createMember(page: import('@playwright/test').Page, name = `Uji Anggota ${Date.now()}`) {
  await page.goto('/members/create');
  await page.getByLabel('Nama lengkap').fill(name);
  await page.getByLabel('Alamat', { exact: true }).fill('Alamat khusus pengujian Playwright');
  await page.getByLabel('Tanggal bergabung').fill('2026-01-10');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();
  await expect(page).toHaveURL(/members/);
  await expect(page.locator('body')).toContainText(name);
  return name;
}

test('MEM-01 daftar anggota terbuka', async ({ page }) => {
  await expectFeaturePage(page, '/members');
  await expect(page.getByRole('heading', { name: 'Data Anggota' })).toBeVisible();
});

test('MEM-02 dan MEM-06 anggota valid tersimpan dan detailnya benar', async ({ page }) => {
  const name = await createMember(page);
  await page.getByRole('link', { name: new RegExp(name) }).click();
  await expect(page.getByRole('heading', { name })).toBeVisible();
  await expect(page.locator('body')).toContainText('Alamat khusus pengujian Playwright');
});

test('MEM-03 formulir anggota kosong dicegah browser', async ({ page }) => {
  await page.goto('/members/create');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();
  await expect(page.locator('#full_name')).toHaveJSProperty('validity.valueMissing', true);
});

test('MEM-07 data anggota dapat diperbarui', async ({ page }) => {
  const name = await createMember(page);
  await page.getByRole('link', { name: new RegExp(name) }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.getByLabel('Nama lengkap').fill(`${name} Diubah`);
  await page.getByRole('button', { name: 'Simpan perubahan' }).click();
  await expect(page.locator('body')).toContainText(`${name} Diubah`);
});

test('MEM-04 tanggal bergabung di masa depan ditolak server', async ({ page }) => {
  await page.goto('/members/create');
  await page.getByLabel('Nama lengkap').fill(`Tanggal Invalid ${Date.now()}`);
  await page.getByLabel('Alamat', { exact: true }).fill('Alamat uji');
  await page.getByLabel('Tanggal bergabung').fill('2099-01-01');
  await page.getByRole('button', { name: 'Simpan anggota' }).click();
  await expect(page.locator('body')).toContainText(/sebelum|before|tanggal/i);
  await expect(page).toHaveURL(/members\/create/);
});

test('MEM-08 membatalkan edit menjaga data anggota tetap', async ({ page }) => {
  const name = await createMember(page);
  await page.getByRole('link', { name: new RegExp(name) }).click();
  await page.getByRole('link', { name: 'Edit' }).click();
  await page.getByLabel('Nama lengkap').fill(`${name} Perubahan batal`);
  await page.getByRole('link', { name: 'Kembali ke detail' }).click();
  await expect(page.getByRole('heading', { name })).toBeVisible();
  await expect(page.locator('body')).not.toContainText('Perubahan batal');
});

test('MEM-09 pencarian anggota menemukan nama', async ({ page }) => {
  const name = await createMember(page);
  await page.goto(`/members?search=${encodeURIComponent(name)}`);
  await expect(page.locator('body')).toContainText(name);
});

test('MEM-10 pencarian anggota tanpa hasil menampilkan kondisi kosong', async ({ page }) => {
  await page.goto('/members?search=NamaYangTidakAdaDalamDataUji');
  await expect(page.locator('body')).toContainText(/tidak ditemukan|belum ada|tidak ada/i);
});

test('MEM-11 dan MEM-12 anggota dapat dinonaktifkan lalu diaktifkan kembali', async ({ page }) => {
  const name = await createMember(page);
  await page.getByRole('link', { name: new RegExp(name) }).click();
  await page.getByRole('button', { name: 'Nonaktifkan' }).click();
  await page.getByLabel('Alasan penonaktifan').fill('Penonaktifan untuk pengujian');
  await page.getByRole('alertdialog').getByRole('button', { name: /nonaktifkan/i }).click();
  await expect(page.locator('body')).toContainText('Nonaktif');
  await page.getByRole('button', { name: 'Aktifkan kembali' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: 'Aktifkan kembali' }).click();
  await expect(page.locator('body')).toContainText('Aktif');
});

test('MEM-13 pilihan anggota pinjaman hanya berisi anggota aktif', async ({ page }) => {
  const inactiveName = await createMember(page, `Anggota Nonaktif ${Date.now()}`);
  await page.getByRole('link', { name: new RegExp(inactiveName) }).click();
  await page.getByRole('button', { name: 'Nonaktifkan' }).click();
  await page.getByLabel('Alasan penonaktifan').fill('Uji anggota nonaktif');
  await page.getByRole('alertdialog').getByRole('button', { name: /nonaktifkan/i }).click();

  await page.goto('/loans/create');
  const memberOptions = await page.getByLabel('Anggota').locator('option').allTextContents();
  expect(memberOptions.join(' ')).not.toContain(inactiveName);
});

test('MEM-05 kode pendaftaran otomatis tetap unik untuk anggota berbeda', async ({ page }) => {
  const firstName = await createMember(page, `Anggota Kode A ${Date.now()}`);
  const secondName = await createMember(page, `Anggota Kode B ${Date.now()}`);
  await page.goto('/savings');

  const firstCode = (await page.getByRole('link', { name: new RegExp(firstName) }).locator('span').nth(1).textContent())?.trim();
  const secondCode = (await page.getByRole('link', { name: new RegExp(secondName) }).locator('span').nth(1).textContent())?.trim();
  expect(firstCode).toBeTruthy();
  expect(secondCode).toBeTruthy();
  expect(firstCode).not.toBe(secondCode);
});
