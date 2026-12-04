import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';

const env = {
  ...process.env,
  APP_ENV: 'testing',
  DB_CONNECTION: 'sqlite',
  DB_DATABASE: path.resolve('database/playwright.sqlite'),
  SESSION_DRIVER: 'file',
  CACHE_STORE: 'array',
  SIKADASA_KETUA_USERNAME: 'ketua',
  SIKADASA_KETUA_EMAIL: 'ketua@example.test',
  SIKADASA_KETUA_PASSWORD: 'Playwright-Ketua-2026!',
  SIKADASA_BENDAHARA_USERNAME: 'bendahara',
  SIKADASA_BENDAHARA_EMAIL: 'bendahara@example.test',
  SIKADASA_BENDAHARA_PASSWORD: 'Playwright-Bendahara-2026!',
  SIKADASA_BACKUP_PATH: path.resolve('database/playwright-backups'),
};

const migration = spawnSync('php', ['artisan', 'migrate:fresh', '--seed', '--force'], {
  env,
  stdio: 'inherit',
});

if (migration.status !== 0) process.exit(migration.status ?? 1);

const server = spawn('php', ['artisan', 'serve', '--host=127.0.0.1', '--port=8013'], {
  env,
  stdio: 'inherit',
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.kill(signal));
}

server.on('exit', (code) => process.exit(code ?? 0));
