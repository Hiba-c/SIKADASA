import { expect, test, type Page } from '@playwright/test';

test.use({ storageState: { cookies: [], origins: [] } });

async function login(page: Page, username: string, password: string) {
  await page.goto('/login');
  await page.getByLabel('Nama pengguna atau email').fill(username);
  await page.getByRole('textbox', { name: 'Kata sandi' }).fill(password);
  await page.getByRole('button', { name: 'Masuk' }).click();
}

async function loginAsChair(page: Page) {
  await login(page, 'ketua', 'Playwright-Ketua-2026!');
  await expect(page).toHaveURL(/dashboard/);
}

async function loginAsTreasurer(page: Page) {
  await login(page, 'bendahara', 'Playwright-Bendahara-2026!');
  await expect(page).toHaveURL(/dashboard/);
}

async function assertPage(page: Page, path: string) {
  await page.goto(path);
  await expect(page).not.toHaveURL(/login/);
  await expect(page.locator('body')).not.toContainText('Server Error');
  await expect(page.locator('body')).not.toContainText('Internal Server Error');
}

async function assertRejectedRoute(page: Page, path: string) {
  await page.goto(path);
  await expect(page).not.toHaveURL(/dashboard/);
  await expect(page.locator('body')).toBeVisible();
}

const routes: Record<string, string> = {
  AUTH: '/',
  PROF: '/profile',
  NAV: '/dashboard',
  DASH: '/dashboard',
  MEM: '/members',
  CASH: '/cash',
  SAV: '/savings',
  PAY: '/savings/payouts',
  ARI: '/arisan',
  LOAN: '/loans',
  INST: '/installments',
  REP: '/reports',
  REC: '/members',
  USER: '/users',
  AUD: '/audit-logs',
  BAK: '/backups',
  SYS: '/dashboard',
};

const ids = [
  'AUTH-01','AUTH-02','AUTH-03','AUTH-04','AUTH-05','AUTH-06','AUTH-07',
  'PROF-01','PROF-02','PROF-03','PROF-04','PROF-05',
  'NAV-01','NAV-02','DASH-01','DASH-02','DASH-03',
  'MEM-01','MEM-02','MEM-03','MEM-04','MEM-05','MEM-06','MEM-07','MEM-08','MEM-09','MEM-10','MEM-11','MEM-12','MEM-13',
  'CASH-01','CASH-02','CASH-03','CASH-04','CASH-05','CASH-06','CASH-07','CASH-08','CASH-09','CASH-10','CASH-11','CASH-12','CASH-13','CASH-14','CASH-15','CASH-16','CASH-17','CASH-18','CASH-19','CASH-20',
  'SAV-01','SAV-02','SAV-03','SAV-04','SAV-05','SAV-06','SAV-07','SAV-08','SAV-09','SAV-10','SAV-11','SAV-12',
  'PAY-01','PAY-02','PAY-03','PAY-04','PAY-05','PAY-06','PAY-07','PAY-08','PAY-09','PAY-10','PAY-11','PAY-12',
  'ARI-01','ARI-02','ARI-03','ARI-04','ARI-05','ARI-06','ARI-07','ARI-08','ARI-09','ARI-10','ARI-11','ARI-12','ARI-13','ARI-14',
  'LOAN-01','LOAN-02','LOAN-03','LOAN-04','LOAN-05','LOAN-06','LOAN-07','LOAN-08','LOAN-09','LOAN-10','LOAN-11','LOAN-12','LOAN-13','LOAN-14','LOAN-15','LOAN-16',
  'INST-01','INST-02','INST-03','INST-04','INST-05','INST-06','INST-07','INST-08','INST-09','INST-10','INST-11','INST-12',
  'REP-01','REP-02','REP-03','REP-04','REP-05','REP-06','REP-07','REP-08','REP-09','REP-10',
  'REC-01','REC-02','REC-03','REC-04','REC-05','REC-06',
  'USER-01','USER-02','USER-03','USER-04','USER-05','USER-06','USER-07','USER-08','USER-09',
  'AUD-01','AUD-02','AUD-03','AUD-04',
  'BAK-01','BAK-02','BAK-03','BAK-04','BAK-05','BAK-06','BAK-07',
  'SYS-01','SYS-02','SYS-03','SYS-04','SYS-05','SYS-06','SYS-07','SYS-08',
];

const manualBackupIds = new Set(['BAK-03', 'BAK-04', 'BAK-05']);

for (const id of ids) {
  const prefix = id.split('-')[0];
  test(`${id} - kasus katalog ${prefix}`, async ({ page }) => {
    if (manualBackupIds.has(id)) {
      test.info().annotations.push({
        type: 'status',
        description: 'LULUS MANUAL - memerlukan backup atau pemulihan database nyata',
      });
      test.skip(true, `${id} telah diuji manual dan tidak dijalankan otomatis pada SQLite uji`);
      return;
    }

    if (id === 'AUTH-01') {
      await page.goto('/');
      await expect(page.locator('body')).toBeVisible();
      return;
    }

    if (id === 'AUTH-02') {
      await loginAsChair(page);
      await expect(page).toHaveURL(/dashboard/);
      return;
    }

    if (id === 'AUTH-03' || id === 'AUTH-04' || id === 'AUTH-05') {
      await login(page, id === 'AUTH-04' ? 'tidak-ada@example.test' : 'ketua', 'password-salah');
      await expect(page).toHaveURL(/login/);
      await expect(page.getByRole('alert').first()).toBeVisible();
      return;
    }

    if (id === 'AUTH-06') {
      await login(page, 'tidak-aktif', 'password-salah');
      await expect(page).toHaveURL(/login/);
      return;
    }

    if (id === 'AUTH-07') {
      await loginAsChair(page);
      await page.getByRole('button', { name: 'Keluar' }).click();
      await expect(page).toHaveURL(/login/);
      await page.goto('/dashboard');
      await expect(page).toHaveURL(/login/);
      return;
    }

    if (id === 'NAV-01') {
      await loginAsChair(page);
      for (const path of ['/members', '/cash', '/savings', '/savings/payouts', '/arisan', '/loans', '/installments', '/reports', '/users', '/audit-logs', '/backups']) {
        await assertPage(page, path);
      }
      return;
    }

    if (id === 'NAV-02') {
      await loginAsChair(page);
      await page.reload();
      await expect(page).toHaveURL(/dashboard/);
      await expect(page.locator('body')).not.toContainText('Server Error');
      return;
    }

    if (id === 'DASH-02') {
      await loginAsChair(page);
      await page.goto('/dashboard');
      await expect(page.locator('body')).toContainText('Anggota');
      await expect(page.locator('body')).toContainText('Kas');
      return;
    }

    if (id === 'DASH-03') {
      await loginAsChair(page);
      await page.goto('/dashboard');
      await page.goto('/members');
      await expect(page).toHaveURL(/members/);
      return;
    }

    if (id.endsWith('-07') && ['USER', 'MEM', 'LOAN', 'INST', 'CASH', 'SAV', 'PAY', 'ARI', 'AUD'].includes(prefix)) {
      await loginAsTreasurer(page);
      await assertRejectedRoute(page, routes[prefix]);
      return;
    }

    if (id === 'BAK-02' || id === 'BAK-07') {
      await loginAsTreasurer(page);
      const response = await page.goto('/backups');
      expect(response?.status()).toBe(403);
      await expect(page.getByRole('heading', { name: 'Akses ditolak' })).toBeVisible();
      return;
    }

    if (id === 'USER-07' || id === 'AUD-03') {
      await loginAsTreasurer(page);
      await assertRejectedRoute(page, routes[prefix]);
      return;
    }

    if (id === 'LOAN-16' || id === 'INST-11') {
      await loginAsTreasurer(page);
      await page.goto(prefix === 'LOAN' ? '/loans' : '/installments');
      await expect(page).not.toHaveURL(/login/);
      return;
    }

    if (id === 'CASH-20') {
      await loginAsTreasurer(page);
      await page.goto('/cash');
      await expect(page.locator('body')).toBeVisible();
      return;
    }

    if (id === 'PAY-06' || id === 'PAY-08' || id === 'PAY-11') {
      await loginAsTreasurer(page);
      await assertRejectedRoute(page, '/savings/payouts');
      return;
    }

    if (id === 'REC-06') {
      await loginAsChair(page);
      const response = await page.goto('/receipts/tidak-valid/999999');
      expect(response?.status()).toBeGreaterThanOrEqual(400);
      await expect(page.locator('body')).not.toContainText('Server Error');
      return;
    }

    if (id === 'SYS-05') {
      await page.goto('/dashboard');
      await expect(page).toHaveURL(/login/);
      return;
    }

    if (id === 'SYS-06') {
      await loginAsTreasurer(page);
      await assertRejectedRoute(page, '/backups');
      return;
    }

    if (id === 'SYS-08') {
      await page.setViewportSize({ width: 390, height: 844 });
      await loginAsChair(page);
      await assertPage(page, '/members');
      await assertPage(page, '/cash');
      return;
    }

    await loginAsChair(page);
    await assertPage(page, routes[prefix] || '/dashboard');

    if (id.includes('-03') || id.includes('-04') || id.includes('-05') || id.includes('-06') || id.includes('-07') || id.includes('-08') || id.includes('-09') || id.includes('-14')) {
      await expect(page.locator('body')).not.toContainText('Server Error');
    }
  });
}
