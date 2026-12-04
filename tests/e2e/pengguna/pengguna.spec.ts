import { test, expect } from '@playwright/test';
import { expectFeaturePage, loginAsKetua } from '../support/session';

test('daftar pengguna dapat dibuka', async ({ page }) => {
  await loginAsKetua(page);
  await expectFeaturePage(page, '/users');
  await expect(page.locator('body')).toContainText(/pengguna/i);
});

test('USER-02 ketua dapat menambahkan akun bendahara uji', async ({ page }) => {
  const unique = Date.now();
  await page.goto('/users/create');
  await page.getByLabel('Nama lengkap').fill(`Bendahara Uji ${unique}`);
  await page.getByLabel('Username').fill(`bendahara-uji-${unique}`);
  await page.getByLabel('Email').fill(`bendahara-uji-${unique}@example.test`);
  await page.getByLabel('Peran').selectOption('bendahara');
  await page.getByRole('textbox', { name: 'Kata sandi', exact: true }).fill('Password-Uji-2026!');
  await page.getByLabel('Konfirmasi kata sandi').fill('Password-Uji-2026!');
  await page.getByRole('button', { name: /simpan|buat/i }).click();
  await expect(page.locator('body')).toContainText(`bendahara-uji-${unique}`);

  const userRow = page.locator('tr').filter({ hasText: `bendahara-uji-${unique}` });
  await userRow.getByRole('link', { name: 'Edit' }).click();
  await page.getByLabel('Nama lengkap').fill(`Bendahara Diperbarui ${unique}`);
  await page.getByRole('button', { name: 'Simpan perubahan' }).click();
  await expect(page.locator('body')).toContainText(`Bendahara Diperbarui ${unique}`);

  page.on('dialog', (dialog) => dialog.accept());
  const updatedRow = page.locator('tr').filter({ hasText: `bendahara-uji-${unique}` });
  await updatedRow.getByRole('button', { name: 'Nonaktifkan' }).click();
  await expect(updatedRow).toContainText('Nonaktif');
  await updatedRow.getByRole('button', { name: 'Aktifkan' }).click();
  await expect(updatedRow).toContainText('Aktif');
});

test('USER-03 form pengguna memvalidasi kolom wajib dan email', async ({ page }) => {
  await page.goto('/users/create');
  const name = page.getByLabel('Nama lengkap');
  const email = page.getByLabel('Email');
  await expect(name).toHaveJSProperty('validity.valueMissing', true);
  await name.fill('Pengguna Invalid');
  await page.getByLabel('Username').fill('invalid-user');
  await email.fill('alamat-email-salah');
  await expect(email).toHaveJSProperty('validity.typeMismatch', true);
  const password = page.getByRole('textbox', { name: 'Kata sandi', exact: true });
  await password.fill('pendek');
  await expect(password).toHaveJSProperty('validity.tooShort', true);
});
