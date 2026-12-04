import { test, expect } from '@playwright/test';
import { loginAsKetua } from '../support/session';

test('REC-06 jenis atau ID kuitansi tidak valid ditolak', async ({ page }) => {
  await loginAsKetua(page);
  const badType = await page.goto('/receipts/tidak-ada/1');
  expect(badType?.status()).toBe(404);
  const badId = await page.goto('/receipts/cash/999999');
  expect(badId?.status()).toBe(404);
});
