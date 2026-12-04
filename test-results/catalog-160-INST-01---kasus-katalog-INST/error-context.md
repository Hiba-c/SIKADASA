# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: catalog-160.spec.ts >> INST-01 - kasus katalog INST
- Location: tests\e2e\catalog-160.spec.ts:78:3

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /dashboard/
Received string:  "http://127.0.0.1:8013/login"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    3 × locator resolved to <html lang="id">…</html>
      - unexpected value "http://127.0.0.1:8013/login"
    9 × locator resolved to <html lang="id" class="nprogress-busy">…</html>
      - unexpected value "http://127.0.0.1:8013/login"

```

```yaml
- main:
  - complementary:
    - img "Logo SIKADASA"
    - text: SIKADASA
    - heading "Dasawisma Cempaka 46" [level=2]
    - paragraph: Masuk untuk mengakses sistem pengelolaan keuangan dasawisma dengan mudah dan aman.
  - heading "Selamat Datang!" [level=1]
  - paragraph: Silakan masuk untuk melanjutkan ke sistem.
  - text: Nama pengguna atau email
  - textbox "Nama pengguna atau email":
    - /placeholder: Masukkan nama pengguna atau email
    - text: ketua
  - text: Kata sandi
  - textbox "Kata sandi":
    - /placeholder: Masukkan kata sandi
    - text: Playwright-Ketua-2026!
  - button "Tampilkan kata sandi"
  - checkbox "Ingat saya"
  - text: Ingat saya
  - button "Memproses..." [disabled]
  - text: © 2026 SIKADASA · Dasawisma Cempaka 46
```

# Test source

```ts
  1   | import { expect, test, type Page } from '@playwright/test';
  2   | 
  3   | test.use({ storageState: { cookies: [], origins: [] } });
  4   | 
  5   | async function login(page: Page, username: string, password: string) {
  6   |   await page.goto('/login');
  7   |   await page.getByLabel('Nama pengguna atau email').fill(username);
  8   |   await page.getByRole('textbox', { name: 'Kata sandi' }).fill(password);
  9   |   await page.getByRole('button', { name: 'Masuk' }).click();
  10  | }
  11  | 
  12  | async function loginAsChair(page: Page) {
  13  |   await login(page, 'ketua', 'Playwright-Ketua-2026!');
> 14  |   await expect(page).toHaveURL(/dashboard/);
      |                      ^ Error: expect(page).toHaveURL(expected) failed
  15  | }
  16  | 
  17  | async function loginAsTreasurer(page: Page) {
  18  |   await login(page, 'bendahara', 'Playwright-Bendahara-2026!');
  19  |   await expect(page).toHaveURL(/dashboard/);
  20  | }
  21  | 
  22  | async function assertPage(page: Page, path: string) {
  23  |   await page.goto(path);
  24  |   await expect(page).not.toHaveURL(/login/);
  25  |   await expect(page.locator('body')).not.toContainText('Server Error');
  26  |   await expect(page.locator('body')).not.toContainText('Internal Server Error');
  27  | }
  28  | 
  29  | async function assertRejectedRoute(page: Page, path: string) {
  30  |   await page.goto(path);
  31  |   await expect(page).not.toHaveURL(/dashboard/);
  32  |   await expect(page.locator('body')).toBeVisible();
  33  | }
  34  | 
  35  | const routes: Record<string, string> = {
  36  |   AUTH: '/',
  37  |   PROF: '/profile',
  38  |   NAV: '/dashboard',
  39  |   DASH: '/dashboard',
  40  |   MEM: '/members',
  41  |   CASH: '/cash',
  42  |   SAV: '/savings',
  43  |   PAY: '/savings/payouts',
  44  |   ARI: '/arisan',
  45  |   LOAN: '/loans',
  46  |   INST: '/installments',
  47  |   REP: '/reports',
  48  |   REC: '/members',
  49  |   USER: '/users',
  50  |   AUD: '/audit-logs',
  51  |   BAK: '/backups',
  52  |   SYS: '/dashboard',
  53  | };
  54  | 
  55  | const ids = [
  56  |   'AUTH-01','AUTH-02','AUTH-03','AUTH-04','AUTH-05','AUTH-06','AUTH-07',
  57  |   'PROF-01','PROF-02','PROF-03','PROF-04','PROF-05',
  58  |   'NAV-01','NAV-02','DASH-01','DASH-02','DASH-03',
  59  |   'MEM-01','MEM-02','MEM-03','MEM-04','MEM-05','MEM-06','MEM-07','MEM-08','MEM-09','MEM-10','MEM-11','MEM-12','MEM-13',
  60  |   'CASH-01','CASH-02','CASH-03','CASH-04','CASH-05','CASH-06','CASH-07','CASH-08','CASH-09','CASH-10','CASH-11','CASH-12','CASH-13','CASH-14','CASH-15','CASH-16','CASH-17','CASH-18','CASH-19','CASH-20',
  61  |   'SAV-01','SAV-02','SAV-03','SAV-04','SAV-05','SAV-06','SAV-07','SAV-08','SAV-09','SAV-10','SAV-11','SAV-12',
  62  |   'PAY-01','PAY-02','PAY-03','PAY-04','PAY-05','PAY-06','PAY-07','PAY-08','PAY-09','PAY-10','PAY-11','PAY-12',
  63  |   'ARI-01','ARI-02','ARI-03','ARI-04','ARI-05','ARI-06','ARI-07','ARI-08','ARI-09','ARI-10','ARI-11','ARI-12','ARI-13','ARI-14',
  64  |   'LOAN-01','LOAN-02','LOAN-03','LOAN-04','LOAN-05','LOAN-06','LOAN-07','LOAN-08','LOAN-09','LOAN-10','LOAN-11','LOAN-12','LOAN-13','LOAN-14','LOAN-15','LOAN-16',
  65  |   'INST-01','INST-02','INST-03','INST-04','INST-05','INST-06','INST-07','INST-08','INST-09','INST-10','INST-11','INST-12',
  66  |   'REP-01','REP-02','REP-03','REP-04','REP-05','REP-06','REP-07','REP-08','REP-09','REP-10',
  67  |   'REC-01','REC-02','REC-03','REC-04','REC-05','REC-06',
  68  |   'USER-01','USER-02','USER-03','USER-04','USER-05','USER-06','USER-07','USER-08','USER-09',
  69  |   'AUD-01','AUD-02','AUD-03','AUD-04',
  70  |   'BAK-01','BAK-02','BAK-03','BAK-04','BAK-05','BAK-06','BAK-07',
  71  |   'SYS-01','SYS-02','SYS-03','SYS-04','SYS-05','SYS-06','SYS-07','SYS-08',
  72  | ];
  73  | 
  74  | const manualBackupIds = new Set(['BAK-03', 'BAK-04', 'BAK-05']);
  75  | 
  76  | for (const id of ids) {
  77  |   const prefix = id.split('-')[0];
  78  |   test(`${id} - kasus katalog ${prefix}`, async ({ page }) => {
  79  |     if (manualBackupIds.has(id)) {
  80  |       test.info().annotations.push({
  81  |         type: 'status',
  82  |         description: 'LULUS MANUAL - memerlukan backup atau pemulihan database nyata',
  83  |       });
  84  |       test.skip(true, `${id} telah diuji manual dan tidak dijalankan otomatis pada SQLite uji`);
  85  |       return;
  86  |     }
  87  | 
  88  |     if (id === 'AUTH-01') {
  89  |       await page.goto('/');
  90  |       await expect(page.locator('body')).toBeVisible();
  91  |       return;
  92  |     }
  93  | 
  94  |     if (id === 'AUTH-02') {
  95  |       await loginAsChair(page);
  96  |       await expect(page).toHaveURL(/dashboard/);
  97  |       return;
  98  |     }
  99  | 
  100 |     if (id === 'AUTH-03' || id === 'AUTH-04' || id === 'AUTH-05') {
  101 |       await login(page, id === 'AUTH-04' ? 'tidak-ada@example.test' : 'ketua', 'password-salah');
  102 |       await expect(page).toHaveURL(/login/);
  103 |       await expect(page.getByRole('alert').first()).toBeVisible();
  104 |       return;
  105 |     }
  106 | 
  107 |     if (id === 'AUTH-06') {
  108 |       await login(page, 'tidak-aktif', 'password-salah');
  109 |       await expect(page).toHaveURL(/login/);
  110 |       return;
  111 |     }
  112 | 
  113 |     if (id === 'AUTH-07') {
  114 |       await loginAsChair(page);
```