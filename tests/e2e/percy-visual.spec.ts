
import { test, expect } from '@playwright/test';
import percySnapshot from '@percy/playwright';

// Helper untuk mendapatkan label role berdasarkan nama project Percy
function getRoleLabel(projectName: string): string {
  if (projectName === 'percy-ketua') return 'Ketua';
  if (projectName === 'percy-bendahara') return 'Bendahara';
  return projectName;
}

// VIS-01: Login page dengan state segar (tanpa cookie/auth)
test.describe('VIS-01: Login page (fresh state)', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('login page renders correctly with empty storage', async ({ page }) => {
    await page.goto('/login');
    await page.waitForLoadState('networkidle');
    await expect(page.locator('body')).toBeVisible();
    await expect(page).toHaveURL(/login/);
    await expect(page.getByRole('heading', { name: 'Selamat Datang!' })).toBeVisible();
    // Percy snapshot untuk halaman login state segar
    await percySnapshot(page, 'Login (Fresh)');
  });
});

// VIS-02: Dashboard - berjalan sebagai Ketua (percy-ketua) dan Bendahara (percy-bendahara)
test.describe('VIS-02: Dashboard', () => {
  test('dashboard renders correctly for current role', async ({ page }) => {
    await page.goto('/dashboard');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('body')).toContainText('Selamat datang');
    await expect(page.locator('h1')).toContainText('Dashboard');
    const role = getRoleLabel(test.info().project.name);
    // Percy snapshot dengan nama role dinamis
    await percySnapshot(page, `Dashboard ${role}`);
  });
});

// VIS-03: Data Anggota - kedua role dapat melihat
test.describe('VIS-03: Data Anggota', () => {
  test('members page renders correctly for current role', async ({ page }) => {
    await page.goto('/members');
    await page.waitForLoadState('networkidle');
    await expect(page).toHaveURL(/members/);
    await expect(page.locator('body')).not.toContainText('Server Error');
    await expect(page.locator('h1')).toContainText('Data Anggota');
    const role = getRoleLabel(test.info().project.name);
    await percySnapshot(page, `Data Anggota ${role}`);
  });
});

// VIS-04: Pengelolaan Kas - kedua role dapat melihat/catat kas
test.describe('VIS-04: Pengelolaan Kas', () => {
  test('cash page renders correctly for current role', async ({ page }) => {
    await page.goto('/cash');
    await page.waitForLoadState('networkidle');
    await expect(page).not.toHaveURL(/login/);
    await expect(page.locator('body')).not.toContainText('Server Error');
    await expect(page.locator('h1')).toContainText('Kas');
    const role = getRoleLabel(test.info().project.name);
    await percySnapshot(page, `Halaman Pengelolaan Kas ${role}`);
  });
});

// VIS-05: Data Simpanan - kedua role dapat bertransaksi
test.describe('VIS-05: Data Simpanan', () => {
  test('savings page renders correctly for current role', async ({ page }) => {
    await page.goto('/savings');
    await page.waitForLoadState('networkidle');
    await expect(page).not.toHaveURL(/login/);
    await expect(page.locator('body')).not.toContainText('Server Error');
    await expect(page.locator('h1')).toContainText('Tabungan');
    const role = getRoleLabel(test.info().project.name);
    await percySnapshot(page, `Data Simpanan ${role}`);
  });
});

// VIS-06: Laporan - kedua role dapat melihat/export
test.describe('VIS-06: Laporan', () => {
  test('reports page renders correctly for current role', async ({ page }) => {
    await page.goto('/reports');
    await page.waitForLoadState('networkidle');
    await expect(page).not.toHaveURL(/login/);
    await expect(page.locator('body')).not.toContainText('Server Error');
    await expect(page.locator('h1')).toContainText('Laporan');
    const role = getRoleLabel(test.info().project.name);
    await percySnapshot(page, `Laporan ${role}`);
  });
});
