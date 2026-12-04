import { test, expect } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

const fitur = [
  { nama: 'Dasbor', url: '/dashboard' },
  { nama: 'Anggota', url: '/members' },
  { nama: 'Kas', url: '/cash' },
  { nama: 'Tabungan', url: '/savings' },
  { nama: 'Pencairan tabungan', url: '/savings/payouts' },
  { nama: 'Arisan', url: '/arisan' },
  { nama: 'Pinjaman', url: '/loans' },
  { nama: 'Persetujuan pinjaman', url: '/loans/approvals' },
  { nama: 'Angsuran', url: '/installments' },
  { nama: 'Pembayaran angsuran', url: '/installments/payments' },
  { nama: 'Laporan', url: '/reports' },
  { nama: 'Audit log', url: '/audit-logs' },
  { nama: 'Pengguna', url: '/users' },
  { nama: 'Profil', url: '/profile' },
  { nama: 'Cadangan data', url: '/backups' },
];

for (const item of fitur) {
  test(`${item.nama}: pengguna tanpa login diminta masuk`, async ({ page }) => {
    await page.goto(item.url);
    await expect(page).toHaveURL(/\/login/);
    await expect(page.getByRole('heading', { name: 'Selamat Datang!' })).toBeVisible();
  });
}
