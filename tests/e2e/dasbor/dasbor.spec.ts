import { test, expect } from '@playwright/test';
import { expectFeaturePage, loginAsKetua } from '../support/session';

test('dasbor dapat dibuka setelah login', async ({ page }) => {
  await loginAsKetua(page);
  await expectFeaturePage(page, '/dashboard');
});

test('NAV-01 semua menu ketua mengarah ke halaman yang dapat dibuka', async ({ page }) => {
  const destinations = [
    ['/dashboard', 'Dashboard'], ['/members', 'Anggota'], ['/cash', 'Kas'],
    ['/savings', 'Tabungan'], ['/arisan', 'Arisan'], ['/loans', 'Pinjaman'],
    ['/installments', 'Angsuran'], ['/installments/payments', 'Pembayaran pinjaman'],
    ['/reports', 'Laporan'], ['/profile', 'Profil'], ['/audit-logs', 'Audit Log'],
    ['/backups', 'Backup'], ['/users', 'Pengguna'],
  ] as const;

  await page.goto('/dashboard');
  for (const [href, label] of destinations) {
    const menu = page.getByRole('navigation', { name: 'Navigasi utama' }).getByRole('link', { name: label, exact: true });
    await menu.click();
    await expect(page).toHaveURL(new RegExp(`${href.replaceAll('/', '\\/')}($|[?#])`));
    await expect(page.locator('body')).not.toContainText('Internal Server Error');
  }
});

test('NAV-02 halaman dasbor tetap benar sesudah dimuat ulang', async ({ page }) => {
  await page.goto('/dashboard');
  const title = page.getByRole('heading', { name: 'Dashboard' });
  await expect(title).toBeVisible();
  await page.reload();
  await expect(page).toHaveURL(/dashboard/);
  await expect(title).toBeVisible();
});

test('DASH-03 tautan dari kartu dasbor membuka modul tujuan', async ({ page }) => {
  await page.goto('/dashboard');
  const target = page.locator('a[href^="/loans"]').first();
  await expect(target).toBeVisible();
  await target.click();
  await expect(page).toHaveURL(/\/loans/);
  await expect(page.getByRole('heading', { name: 'Pinjaman Anggota' })).toBeVisible();
});
