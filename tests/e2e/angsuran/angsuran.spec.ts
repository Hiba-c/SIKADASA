import { test, expect } from '@playwright/test';
import { expectFeaturePage, loginAsKetua } from '../support/session';

test('daftar angsuran dan riwayat pembayaran dapat dibuka', async ({ page }) => {
  await loginAsKetua(page);
  await expectFeaturePage(page, '/installments');
  await expect(page.locator('body')).toContainText(/angsuran/i);
  await expectFeaturePage(page, '/installments/payments');
});
