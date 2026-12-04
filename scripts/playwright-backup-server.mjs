import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';

const env = {
  ...process.env,
  APP_ENV: 'testing',
  DB_CONNECTION: 'mysql',
  DB_HOST: '127.0.0.1',
  DB_PORT: '3306',
  DB_DATABASE: 'sikadasa_backup_playwright_test',
  DB_USERNAME: 'root',
  DB_PASSWORD: '',
  SESSION_DRIVER: 'file',
  CACHE_STORE: 'array',
  SIKADASA_KETUA_USERNAME: 'ketua',
  SIKADASA_KETUA_EMAIL: 'ketua@example.test',
  SIKADASA_KETUA_PASSWORD: 'Playwright-Ketua-2026!',
  SIKADASA_BENDAHARA_USERNAME: 'bendahara',
  SIKADASA_BENDAHARA_EMAIL: 'bendahara@example.test',
  SIKADASA_BENDAHARA_PASSWORD: 'Playwright-Bendahara-2026!',
  SIKADASA_BACKUP_PATH: path.resolve('database/playwright-backups-mysql'),
  SIKADASA_MYSQL_BINARY: 'C:\\laragon\\bin\\mysql\\mysql-8.0.30-winx64\\bin\\mysql.exe',
};

if (env.DB_DATABASE === 'db_sikadasa') {
  throw new Error('Refusing to run backup tests against the application database.');
}

const migration = spawnSync('php', ['artisan', 'migrate:fresh', '--seed', '--force'], {
  env,
  stdio: 'inherit',
});

if (migration.status !== 0) process.exit(migration.status ?? 1);

const server = spawn('php', ['artisan', 'serve', '--host=127.0.0.1', '--port=8014'], {
  env,
  stdio: 'inherit',
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => server.kill(signal));
}

server.on('exit', (code) => process.exit(code ?? 0));
