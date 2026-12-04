
import {
  chromium,
  expect,
  type FullConfig,
  type Page,
} from '@playwright/test';

import { mkdir } from 'node:fs/promises';
import path from 'node:path';

async function loginAndSave(
  page: Page,
  baseURL: string,
  username: string,
  password: string,
  stateFile: string,
) {
  await page.goto(`${baseURL}/login`);

  await page.getByLabel('Nama pengguna atau email').fill(username);

  await page.getByRole('textbox', {
    name: 'Kata sandi',
  }).fill(password);

  await page.getByRole('button', {
    name: 'Masuk',
  }).click();

  try {
    await expect(page).toHaveURL(/dashboard/, {
      timeout: 15000,
    });
  } catch (error) {
    const currentURL = page.url();

    const bodyText = await page.locator('body').innerText()
      .catch(() => 'Tidak dapat membaca halaman');

    console.error(`Login gagal untuk akun: ${username}`);
    console.error(`URL saat ini: ${currentURL}`);
    console.error(`Isi halaman: ${bodyText}`);

    throw error;
  }

  await page.context().storageState({
    path: stateFile,
  });

  console.log(`Login berhasil: ${username}`);
}

async function globalSetup(config: FullConfig) {
  const authDir = path.join(process.cwd(), 'playwright', '.auth');

  await mkdir(authDir, { recursive: true });

  const baseURL =
    config.projects[0]?.use.baseURL ??
    config.use.baseURL ??
    process.env.PLAYWRIGHT_BASE_URL ??
    'http://127.0.0.1:8013';

  if (typeof baseURL !== 'string') {
    throw new Error('PLAYWRIGHT_BASE_URL tidak valid');
  }

  const browser = await chromium.launch();

  try {
    const ketuaContext = await browser.newContext();
    const ketuaPage = await ketuaContext.newPage();

    await loginAndSave(
      ketuaPage,
      baseURL,
      'ketua',
      'Playwright-Ketua-2026!',
      path.join(authDir, 'ketua.json'),
    );

    await ketuaContext.close();

    const bendaharaContext = await browser.newContext();
    const bendaharaPage = await bendaharaContext.newPage();

    await loginAndSave(
      bendaharaPage,
      baseURL,
      'bendahara',
      'Playwright-Bendahara-2026!',
      path.join(authDir, 'bendahara.json'),
    );

    await bendaharaContext.close();

  } finally {
    await browser.close();
  }
}

export default globalSetup;