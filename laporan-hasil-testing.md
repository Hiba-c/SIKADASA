# Laporan Hasil Pengujian SIKADASA

Tanggal eksekusi: 29 November 2026

## Ringkasan

- Katalog: **160/160 ID memiliki deklarasi tes Playwright**. Hasil run final: **157 lulus otomatis** dan **3 berstatus manual** pada BAK-03/04/05.
- Status tambahan: **✅ LULUS MANUAL** berarti pengguna menyatakan tes manual berhasil; **⏸️ TERBLOKIR** berarti tes belum dapat dijalankan; **GAGAL** berarti tes dijalankan dan hasilnya tidak sesuai. Status manual berbeda dari bukti lulus otomatis.
- PHPUnit: **75 tes lulus, 780 assertion**.
- Playwright: suite katalog final menjalankan **160 deklarasi ID**, menghasilkan **157 passed, 0 failed, 3 skipped manual, 0 flaky**.

| ID | Status | Catatan |
|---|---|---|
| BAK-03 | ✅ **LULUS MANUAL** | Pengguna menyatakan backup nyata berhasil diuji mandiri; automasi lokal belum dijalankan karena akun MySQL tidak dapat membuat schema uji. |
| BAK-04 | ✅ **LULUS MANUAL** | Pengguna menyatakan unduh arsip berhasil diuji mandiri; belum dijalankan otomatis. |
| BAK-05 | ✅ **LULUS MANUAL** | Pengguna menyatakan pemulihan berhasil diuji mandiri; belum dijalankan otomatis. |

Tidak ada ID pada daftar ini yang dinyatakan gagal. Status manual bersumber dari konfirmasi pengguna, sedangkan tes backup mock/SQLite otomatis hanya membuktikan perilaku yang memang diperiksa tes tersebut.

## Pemisahan data

Browser E2E menggunakan SQLite khusus di `database/playwright.sqlite`, dibuat ulang dan di-seed oleh `scripts/playwright-server.mjs`. Operasi cadangan diarahkan ke `database/playwright-backups`. Database aplikasi MySQL bernama `db_sikadasa` tidak dimigrasi atau diubah.

Pembuatan database uji `sikadasa_backup_playwright_test` ditolak server MySQL dengan error hak akses `CREATE`. Schema aplikasi dan nama schema uji sudah diverifikasi berbeda sebelum percobaan. Tidak ada schema uji yang berhasil dibuat; karena itu tes backup/restore nyata tidak dijalankan.

## Perintah yang dijalankan

```powershell
php artisan test
npx playwright test
npx playwright test tests/e2e/anggota/anggota.spec.ts tests/e2e/dasbor/dasbor.spec.ts tests/e2e/pencairan-tabungan/pencairan-tabungan.spec.ts --trace=off
npx playwright test tests/e2e/kas/kas.spec.ts tests/e2e/lintas-sistem/lintas-sistem.spec.ts --grep 'SYS-03|SYS-08'
```

Run Playwright penuh menampilkan status `ok` untuk seluruh 90 tes, tetapi proses runner tidak keluar otomatis setelah tes terakhir. Tes yang gagal pada run saat server lama dipakai ulang kemudian lulus setelah server khusus E2E lama pada port 8013 dihentikan dan tes terkait dijalankan kembali. Server aplikasi pada port 8000 tidak dihentikan.

## Laporan browser

`playwright-report/index.html` tersedia, tetapi waktu modifikasinya lebih lama daripada run penuh terakhir; jangan gunakan sebagai bukti run 90 tes terbaru. Bukti run terbaru adalah keluaran terminal per tes yang tercatat di atas. Ringkasan `.last-run.json` juga tidak terbentuk karena runner perlu dihentikan setelah seluruh status tes tercetak.

BAK-03/04/05 dinyatakan **LULUS MANUAL oleh pengguna**, sementara automasi ketiganya belum bisa dijalankan lokal tanpa akun MySQL khusus uji yang memiliki akses ke schema `sikadasa_backup_playwright_test`. Jangan arahkan tes ke schema `db_sikadasa`.
