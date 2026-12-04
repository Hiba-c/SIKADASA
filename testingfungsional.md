Berikut tabel test case SIKADASA dengan tambahan kolom **No.**, serta kolom Status dan Bukti Pengujian dihapus. Seluruh ID dan skenario tetap dipertahankan.

## **Tabel Test Case End-to-End SIKADASA**

| No. | ID      | Kategori Fitur              | Uji                                                                                          | Hasil yang Diharapkan                                                                                |
| --- | ------- | --------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| 1   | AUTH-01 | Autentikasi                 | Buka aplikasi tanpa login                                                                    | Halaman awal tampil                                                                                  |
| 2   | AUTH-02 | Autentikasi                 | Login dengan akun aktif dan kata sandi benar                                                 | Berhasil masuk ke dasbor                                                                             |
| 3   | AUTH-03 | Autentikasi                 | Login dengan kata sandi salah                                                                | Login ditolak                                                                                        |
| 4   | AUTH-04 | Autentikasi                 | Login dengan email tidak terdaftar                                                           | Login ditolak                                                                                        |
| 5   | AUTH-05 | Autentikasi                 | Kirim formulir kosong atau email berformat salah                                             | Validasi tampil                                                                                      |
| 6   | AUTH-06 | Autentikasi                 | Login dengan akun nonaktif                                                                   | Akses ditolak                                                                                        |
| 7   | AUTH-07 | Autentikasi                 | Logout, lalu buka URL dasbor langsung                                                        | Diminta login kembali                                                                                |
| 8   | PROF-01 | Profil                      | Buka profil sendiri                                                                          | Data profil tampil                                                                                   |
| 9   | PROF-02 | Profil                      | Ubah data profil dengan input valid                                                          | Perubahan tersimpan                                                                                  |
| 10  | PROF-03 | Profil                      | Ubah profil dengan input tidak valid                                                         | Validasi tampil, perubahan tidak tersimpan                                                           |
| 11  | PROF-04 | Profil                      | Ubah kata sandi dengan data benar                                                            | Kata sandi diperbarui                                                                                |
| 12  | PROF-05 | Profil                      | Ubah kata sandi dengan kata sandi saat ini yang salah                                        | Perubahan ditolak                                                                                    |
| 13  | NAV-01  | Navigasi                    | Buka setiap menu yang tersedia untuk akun                                                    | Halaman sesuai menu terbuka                                                                          |
| 14  | NAV-02  | Navigasi                    | Muat ulang halaman setelah login                                                             | Halaman tetap terbuka dan data tampil                                                                |
| 15  | DASH-01 | Dasbor                      | Buka dasbor dengan akun aktif                                                                | Dasbor tampil tanpa error                                                                            |
| 16  | DASH-02 | Dasbor                      | Periksa ringkasan anggota dan keuangan                                                       | Nilai sesuai sumber data                                                                             |
| 17  | DASH-03 | Dasbor                      | Buka tautan/menu dari dasbor                                                                 | Halaman tujuan terbuka dengan benar                                                                  |
| 18  | MEM-01  | Anggota                     | Buka daftar anggota                                                                          | Daftar anggota tampil                                                                                |
| 19  | MEM-02  | Anggota                     | Tambah anggota dengan data valid                                                             | Anggota tersimpan dan terlihat di daftar                                                             |
| 20  | MEM-03  | Anggota                     | Tambah anggota dengan kolom wajib kosong                                                     | Validasi tampil, anggota tidak dibuat                                                                |
| 21  | MEM-04  | Anggota                     | Tambah anggota dengan format data salah                                                      | Input ditolak dengan validasi                                                                        |
| 22  | MEM-05  | Anggota                     | Tambah anggota dengan kode/identitas yang sudah dipakai                                      | Duplikasi ditolak sesuai aturan                                                                      |
| 23  | MEM-06  | Anggota                     | Buka detail anggota                                                                          | Informasi anggota yang dipilih tampil                                                                |
| 24  | MEM-07  | Anggota                     | Ubah data anggota dengan nilai valid                                                         | Perubahan tersimpan                                                                                  |
| 25  | MEM-08  | Anggota                     | Batalkan perubahan sebelum menyimpan                                                         | Data tetap seperti sebelumnya                                                                        |
| 26  | MEM-09  | Anggota                     | Cari anggota berdasarkan nama atau kode pendaftaran                                          | Hasil sesuai pencarian                                                                               |
| 27  | MEM-10  | Anggota                     | Cari anggota yang tidak ada                                                                  | Hasil kosong tampil dengan benar                                                                     |
| 28  | MEM-11  | Anggota                     | Nonaktifkan anggota                                                                          | Status anggota berubah menjadi nonaktif                                                              |
| 29  | MEM-12  | Anggota                     | Aktifkan kembali anggota nonaktif                                                            | Status anggota berubah menjadi aktif                                                                 |
| 30  | MEM-13  | Anggota                     | Buka form pinjaman atau arisan                                                               | Pilihan anggota hanya memuat anggota aktif                                                           |
| 31  | CASH-01 | Kas                         | Buka halaman kas                                                                             | Daftar tampil beserta ringkasan kas masuk dan kas keluar                                             |
| 32  | CASH-02 | Kas                         | Catat kas masuk dengan kategori, penyetor, tanggal, nominal positif, dan keterangan valid    | Catatan kas masuk tersimpan                                                                          |
| 33  | CASH-03 | Kas                         | Catat kas keluar dengan kategori dan data valid                                              | Catatan kas keluar tersimpan                                                                         |
| 34  | CASH-04 | Kas                         | Simpan catatan tanpa kategori                                                                | Validasi tampil, catatan tidak dibuat                                                                |
| 35  | CASH-05 | Kas                         | Pilih kategori yang jenisnya tidak sesuai dengan jenis catatan                               | Sistem menolak sesuai aturan                                                                         |
| 36  | CASH-06 | Kas                         | Simpan kas dengan nama penyetor kosong atau kurang dari 2 karakter                           | Validasi tampil                                                                                      |
| 37  | CASH-07 | Kas                         | Simpan kas dengan nominal kosong, nol, negatif, atau lebih dari 2 angka desimal              | Validasi tampil                                                                                      |
| 38  | CASH-08 | Kas                         | Simpan kas dengan tanggal tidak valid                                                        | Validasi tampil                                                                                      |
| 39  | CASH-09 | Kas                         | Simpan kas dengan keterangan kosong atau kurang dari 3 karakter                              | Validasi tampil                                                                                      |
| 40  | CASH-10 | Kas                         | Tambahkan kategori kas masuk yang valid                                                      | Kategori dibuat dan tersedia pada form kas masuk                                                     |
| 41  | CASH-11 | Kas                         | Tambahkan kategori kas keluar yang valid                                                     | Kategori dibuat dan tersedia pada form kas keluar                                                    |
| 42  | CASH-12 | Kas                         | Tambahkan nama kategori yang sama untuk jenis yang sama                                      | Kategori duplikat ditolak                                                                            |
| 43  | CASH-13 | Kas                         | Cari catatan berdasarkan nomor, penyetor, keterangan, atau kategori                          | Hasil sesuai kata pencarian                                                                          |
| 44  | CASH-14 | Kas                         | Filter daftar berdasarkan kas masuk/kas keluar                                               | Hanya jenis yang dipilih ditampilkan                                                                 |
| 45  | CASH-15 | Kas                         | Filter daftar berdasarkan status posted/reversed                                             | Hanya status yang dipilih ditampilkan                                                                |
| 46  | CASH-16 | Kas                         | Buka detail catatan kas                                                                      | Kategori, pembuat, tanggal, nominal, dan status sesuai catatan                                       |
| 47  | CASH-17 | Kas                         | Batalkan catatan dengan alasan valid                                                         | Status catatan berubah menjadi dibatalkan dan riwayat tampil                                         |
| 48  | CASH-18 | Kas                         | Batalkan catatan tanpa alasan atau alasan kurang dari 5 karakter                             | Validasi tampil, status tidak berubah                                                                |
| 49  | CASH-19 | Kas                         | Periksa ringkasan kas setelah pembatalan                                                     | Ringkasan menghitung catatan aktif sesuai aturan                                                     |
| 50  | CASH-20 | Kas                         | Coba membatalkan catatan dengan akun tanpa hak                                               | Akses ditolak                                                                                        |
| 51  | SAV-01  | Tabungan                    | Buka daftar tabungan                                                                         | Rekening tabungan beserta anggota tampil                                                             |
| 52  | SAV-02  | Tabungan                    | Cari tabungan menggunakan nama anggota                                                       | Rekening anggota yang cocok tampil                                                                   |
| 53  | SAV-03  | Tabungan                    | Cari tabungan menggunakan kode pendaftaran                                                   | Rekening anggota yang cocok tampil                                                                   |
| 54  | SAV-04  | Tabungan                    | Buka detail rekening tabungan                                                                | Saldo dan riwayat rekening tampil                                                                    |
| 55  | SAV-05  | Tabungan                    | Catat setoran dengan tanggal dan nominal positif yang valid                                  | Setoran tersimpan pada rekening yang dipilih                                                         |
| 56  | SAV-06  | Tabungan                    | Catat penarikan dengan data valid dan saldo mencukupi                                        | Penarikan tersimpan pada rekening tabungan                                                           |
| 57  | SAV-07  | Tabungan                    | Catat setoran/penarikan dengan nominal kosong, nol, negatif, atau desimal lebih dari 2 angka | Validasi tampil                                                                                      |
| 58  | SAV-08  | Tabungan                    | Catat transaksi dengan tanggal tidak valid                                                   | Validasi tampil                                                                                      |
| 59  | SAV-09  | Tabungan                    | Catat transaksi dengan akun yang tidak berhak                                                | Akses ditolak                                                                                        |
| 60  | SAV-10  | Tabungan                    | Buka riwayat rekening setelah setoran/penarikan                                              | Riwayat menampilkan jenis dan nominal yang tepat                                                     |
| 61  | SAV-11  | Tabungan                    | Periksa saldo sesudah setoran                                                                | Saldo bertambah sesuai setoran                                                                       |
| 62  | SAV-12  | Tabungan                    | Periksa saldo sesudah penarikan                                                              | Saldo berkurang sesuai penarikan yang berhasil                                                       |
| 63  | PAY-01  | Pencairan Tabungan          | Buka halaman pencairan                                                                       | Jadwal mendatang, batch, dan informasi terkait tampil                                                |
| 64  | PAY-02  | Pencairan Tabungan          | Buat pratinjau batch dengan tahun Hijriah valid                                              | Pratinjau dibuat dan halaman detail terbuka                                                          |
| 65  | PAY-03  | Pencairan Tabungan          | Isi tahun kosong, bukan angka, atau di luar rentang 1300–1600                                | Validasi tampil, batch tidak dibuat                                                                  |
| 66  | PAY-04  | Pencairan Tabungan          | Buat batch untuk tahun yang sudah memiliki batch                                             | Duplikasi tidak dibuat sesuai aturan layanan                                                         |
| 67  | PAY-05  | Pencairan Tabungan          | Buka detail batch                                                                            | Anggota, jumlah pencairan, jumlah dibayar, dan peringatan pinjaman tampil                            |
| 68  | PAY-06  | Pencairan Tabungan          | Pengguna tanpa peran ketua mencoba membuat batch                                             | Akses ditolak                                                                                        |
| 69  | PAY-07  | Pencairan Tabungan          | Ketua menyetujui batch                                                                       | Status persetujuan diperbarui                                                                        |
| 70  | PAY-08  | Pencairan Tabungan          | Pengguna tanpa peran ketua mencoba menyetujui batch                                          | Akses ditolak                                                                                        |
| 71  | PAY-09  | Pencairan Tabungan          | Proses batch tanpa mencentang konfirmasi                                                     | Validasi tampil, batch tidak diproses                                                                |
| 72  | PAY-10  | Pencairan Tabungan          | Bendahara memproses batch yang memenuhi prasyarat                                            | Pencairan diproses dan tercatat pada tabungan serta jurnal                                           |
| 73  | PAY-11  | Pencairan Tabungan          | Pengguna tanpa peran bendahara mencoba memproses batch                                       | Akses ditolak                                                                                        |
| 74  | PAY-12  | Pencairan Tabungan          | Proses batch sebelum memenuhi prasyarat                                                      | Ditolak bila prasyarat tersebut diwajibkan service                                                   |
| 75  | ARI-01  | Arisan                      | Buka daftar siklus                                                                           | Siklus beserta jumlah peserta dan putaran tampil                                                     |
| 76  | ARI-02  | Arisan                      | Buat siklus dengan nama, iuran, tanggal mulai, dan peserta aktif valid                       | Siklus dibuat                                                                                        |
| 77  | ARI-03  | Arisan                      | Buat siklus tanpa nama atau nama terlalu panjang                                             | Validasi tampil                                                                                      |
| 78  | ARI-04  | Arisan                      | Buat siklus dengan iuran kosong, nol, negatif, atau desimal lebih dari 2 angka               | Validasi tampil                                                                                      |
| 79  | ARI-05  | Arisan                      | Buat siklus tanpa peserta                                                                    | Validasi tampil, siklus tidak dibuat                                                                 |
| 80  | ARI-06  | Arisan                      | Pilih peserta yang sama lebih dari sekali                                                    | Duplikasi peserta ditolak                                                                            |
| 81  | ARI-07  | Arisan                      | Buka detail siklus                                                                           | Peserta, putaran, pembayaran, hasil undian, dan penyaluran tampil                                    |
| 82  | ARI-08  | Arisan                      | Catat pembayaran iuran peserta                                                               | Pembayaran tercatat pada putaran yang dipilih                                                        |
| 83  | ARI-09  | Arisan                      | Catat pembayaran peserta yang bukan bagian siklus/putaran                                    | Ditolak sesuai aturan                                                                                |
| 84  | ARI-10  | Arisan                      | Jalankan undian pada putaran yang memenuhi syarat                                            | Pemenang dicatat dan penyaluran menunggu konfirmasi                                                  |
| 85  | ARI-11  | Arisan                      | Jalankan undian tanpa memenuhi syarat                                                        | Ditolak dan putaran tidak berubah                                                                    |
| 86  | ARI-12  | Arisan                      | Catat penyaluran dengan tanggal valid                                                        | Penyaluran tercatat                                                                                  |
| 87  | ARI-13  | Arisan                      | Catat penyaluran dengan tanggal tidak valid                                                  | Validasi tampil                                                                                      |
| 88  | ARI-14  | Arisan                      | Pengguna tanpa hak mengelola siklus mencoba melakukan tindakan                               | Akses ditolak                                                                                        |
| 89  | LOAN-01 | Pinjaman                    | Buka daftar pinjaman                                                                         | Pinjaman beserta anggota dan status tampil                                                           |
| 90  | LOAN-02 | Pinjaman                    | Filter berdasarkan status pinjaman                                                           | Hanya pinjaman dengan status terpilih ditampilkan                                                    |
| 91  | LOAN-03 | Pinjaman                    | Ajukan pinjaman untuk anggota aktif dengan data valid                                        | Pengajuan dibuat                                                                                     |
| 92  | LOAN-04 | Pinjaman                    | Ajukan pinjaman tanpa memilih anggota                                                        | Validasi tampil                                                                                      |
| 93  | LOAN-05 | Pinjaman                    | Ajukan pinjaman dengan anggota yang tidak ada                                                | Validasi tampil                                                                                      |
| 94  | LOAN-06 | Pinjaman                    | Ajukan pinjaman dengan nominal kosong, nol, negatif, atau desimal lebih dari 2 angka         | Validasi tampil                                                                                      |
| 95  | LOAN-07 | Pinjaman                    | Ajukan pinjaman dengan jumlah angsuran 0 atau lebih dari 60                                  | Validasi tampil                                                                                      |
| 96  | LOAN-08 | Pinjaman                    | Ajukan pinjaman dengan tanggal tidak valid                                                   | Validasi tampil                                                                                      |
| 97  | LOAN-09 | Pinjaman                    | Buka halaman persetujuan                                                                     | Pengajuan berstatus menunggu tampil                                                                  |
| 98  | LOAN-10 | Pinjaman                    | Setujui pengajuan yang memenuhi syarat                                                       | Status berubah menjadi disetujui                                                                     |
| 99  | LOAN-11 | Pinjaman                    | Tolak pengajuan yang memenuhi syarat                                                         | Status berubah menjadi ditolak                                                                       |
| 100 | LOAN-12 | Pinjaman                    | Setujui/tolak pinjaman dengan status yang tidak memenuhi syarat                              | Tindakan ditolak                                                                                     |
| 101 | LOAN-13 | Pinjaman                    | Cairkan pinjaman disetujui dengan tanggal valid                                              | Pinjaman aktif dan jadwal angsuran dibuat                                                            |
| 102 | LOAN-14 | Pinjaman                    | Cairkan tanpa tanggal atau dengan tanggal tidak valid                                        | Validasi tampil, pinjaman tidak dicairkan                                                            |
| 103 | LOAN-15 | Pinjaman                    | Buka detail pinjaman                                                                         | Anggota, status, persetujuan, jadwal, dan pembayaran tampil                                          |
| 104 | LOAN-16 | Pinjaman                    | Akun tanpa hak membuka atau mengubah pinjaman                                                | Akses ditolak                                                                                        |
| 105 | INST-01 | Angsuran                    | Buka daftar angsuran                                                                         | Angsuran belum lunas dan sebagian dibayar tampil menurut jatuh tempo                                 |
| 106 | INST-02 | Angsuran                    | Buka riwayat pembayaran                                                                      | Pembayaran tampil dengan pinjaman dan anggota terkait                                                |
| 107 | INST-03 | Angsuran                    | Bayar angsuran tertentu dengan nominal dan tanggal valid                                     | Pembayaran tercatat dan status angsuran diperbarui                                                   |
| 108 | INST-04 | Angsuran                    | Bayar satu angsuran penuh                                                                    | Angsuran terkait menjadi lunas                                                                       |
| 109 | INST-05 | Angsuran                    | Bayar seluruh sisa pinjaman                                                                  | Pembayaran penuh tercatat dan status diperbarui                                                      |
| 110 | INST-06 | Angsuran                    | Pilih pembayaran angsuran tanpa memilih nomor angsuran                                       | Validasi tampil                                                                                      |
| 111 | INST-07 | Angsuran                    | Kirim jenis pembayaran selain angsuran/pelunasan                                             | Validasi tampil                                                                                      |
| 112 | INST-08 | Angsuran                    | Bayar dengan nominal kosong, nol, negatif, atau desimal lebih dari 2 angka                   | Validasi tampil                                                                                      |
| 113 | INST-09 | Angsuran                    | Bayar dengan tanggal tidak valid                                                             | Validasi tampil                                                                                      |
| 114 | INST-10 | Angsuran                    | Bayar melebihi sisa kewajiban                                                                | Kelebihan ditangani sesuai aturan; hanya surplus yang memang dicatat sebagai kas masuk tampil di Kas |
| 115 | INST-11 | Angsuran                    | Bayar pinjaman yang tidak dapat diakses pengguna                                             | Akses ditolak                                                                                        |
| 116 | INST-12 | Angsuran                    | Periksa riwayat pinjaman setelah pembayaran                                                  | Nominal, tanggal, nomor pembayaran, dan status sesuai                                                |
| 117 | REP-01  | Laporan                     | Buka indeks laporan                                                                          | Jenis laporan yang tersedia tampil                                                                   |
| 118 | REP-02  | Laporan Kas                 | Buka laporan kas                                                                             | Data khusus kas tampil                                                                               |
| 119 | REP-03  | Laporan Tabungan            | Buka laporan tabungan                                                                        | Data khusus tabungan tampil                                                                          |
| 120 | REP-04  | Laporan Pinjaman            | Buka laporan pinjaman                                                                        | Data pinjaman dan pembayaran sesuai laporan tampil                                                   |
| 121 | REP-05  | Laporan Arisan              | Buka laporan arisan                                                                          | Data arisan sesuai laporan tampil                                                                    |
| 122 | REP-06  | Laporan Keuangan            | Buka laporan keuangan                                                                        | Ringkasan keuangan tampil                                                                            |
| 123 | REP-07  | Laporan                     | Jalankan validasi laporan                                                                    | Hasil validasi tampil                                                                                |
| 124 | REP-08  | Laporan                     | Ekspor jenis laporan yang tersedia                                                           | Berkas laporan berhasil diunduh                                                                      |
| 125 | REP-09  | Laporan                     | Gunakan filter/periode yang tersedia                                                         | Data mengikuti filter                                                                                |
| 126 | REP-10  | Laporan                     | Pilih periode tanpa data                                                                     | Kondisi kosong tampil tanpa error                                                                    |
| 127 | REC-01  | Tanda Terima Kas            | Buka tanda terima kas                                                                        | Tanda terima merujuk catatan kas yang dipilih                                                        |
| 128 | REC-02  | Tanda Terima Tabungan       | Buka tanda terima tabungan                                                                   | Tanda terima merujuk catatan tabungan yang dipilih                                                   |
| 129 | REC-03  | Tanda Terima Angsuran       | Buka tanda terima pembayaran pinjaman                                                        | Tanda terima merujuk pembayaran yang dipilih                                                         |
| 130 | REC-04  | Tanda Terima Arisan         | Buka tanda terima pembayaran arisan                                                          | Tanda terima merujuk pembayaran arisan                                                               |
| 131 | REC-05  | Tanda Terima Arisan         | Buka tanda terima penyaluran arisan                                                          | Tanda terima merujuk penyaluran arisan                                                               |
| 132 | REC-06  | Tanda Terima                | Buka tanda terima dengan jenis atau ID tidak valid                                           | Permintaan ditolak atau halaman tidak ditemukan                                                      |
| 133 | USER-01 | Pengguna                    | Buka daftar pengguna                                                                         | Daftar tampil untuk akun yang berhak                                                                 |
| 134 | USER-02 | Pengguna                    | Buat pengguna dengan data valid                                                              | Pengguna baru dibuat                                                                                 |
| 135 | USER-03 | Pengguna                    | Buat pengguna dengan kolom wajib kosong atau format salah                                    | Validasi tampil                                                                                      |
| 136 | USER-04 | Pengguna                    | Ubah data pengguna dengan input valid                                                        | Perubahan tersimpan                                                                                  |
| 137 | USER-05 | Pengguna                    | Aktifkan pengguna nonaktif                                                                   | Pengguna aktif kembali                                                                               |
| 138 | USER-06 | Pengguna                    | Nonaktifkan pengguna aktif                                                                   | Pengguna dinonaktifkan                                                                               |
| 139 | USER-07 | Pengguna                    | Akun tanpa hak membuka atau mengubah pengguna                                                | Akses ditolak                                                                                        |
| 140 | USER-08 | Hak Akses                   | Periksa tindakan ketua dan bendahara                                                         | Tindakan mengikuti hak masing-masing                                                                 |
| 141 | USER-09 | Hak Akses                   | Buka endpoint terlarang secara langsung                                                      | Server menolak akses                                                                                 |
| 142 | AUD-01  | Audit Log                   | Lakukan tindakan yang dicatat, misalnya membuat kategori kas                                 | Aktivitas muncul di audit log                                                                        |
| 143 | AUD-02  | Audit Log                   | Buka daftar audit log                                                                        | Catatan yang boleh dilihat tampil                                                                    |
| 144 | AUD-03  | Audit Log                   | Buka audit log dengan akun tanpa hak                                                         | Akses ditolak                                                                                        |
| 145 | AUD-04  | Audit Log                   | Periksa detail catatan audit                                                                 | Pengguna, tindakan, objek, dan waktu sesuai                                                          |
| 146 | BAK-01  | Cadangan Data               | Ketua membuka halaman cadangan                                                               | Halaman tampil                                                                                       |
| 147 | BAK-02  | Cadangan Data               | Pengguna tanpa peran ketua membuka halaman cadangan                                          | Akses ditolak                                                                                        |
| 148 | BAK-03  | Cadangan Data               | Ketua membuat cadangan                                                                       | Cadangan tersedia untuk diunduh                                                                      |
| 149 | BAK-04  | Cadangan Data               | Ketua mengunduh cadangan                                                                     | Berkas berhasil diunduh                                                                              |
| 150 | BAK-05  | Pemulihan Data              | Ketua melakukan pemulihan dengan input valid                                                 | Proses berjalan dan hasil dilaporkan                                                                 |
| 151 | BAK-06  | Pemulihan Data              | Gunakan berkas atau input pemulihan yang tidak valid                                         | Proses ditolak dengan pesan yang sesuai                                                              |
| 152 | BAK-07  | Cadangan dan Pemulihan Data | Pengguna tanpa peran ketua mencoba membuat, mengunduh, atau memulihkan                       | Akses ditolak                                                                                        |
| 153 | SYS-01  | Semua Fitur                 | Simpan data valid di setiap modul                                                            | Konfirmasi tampil dan data muncul pada modul yang tepat                                              |
| 154 | SYS-02  | Semua Fitur                 | Kirim formulir tidak valid                                                                   | Validasi tampil dan data tidak tersimpan                                                             |
| 155 | SYS-03  | Semua Fitur                 | Klik tombol simpan berulang dengan cepat                                                     | Data tidak tercatat ganda                                                                            |
| 156 | SYS-04  | Semua Fitur                 | Gunakan pencarian/filter lalu muat ulang                                                     | Filter dan hasil tetap konsisten                                                                     |
| 157 | SYS-05  | Hak Akses                   | Buka URL modul tanpa login                                                                   | Pengguna diminta login                                                                               |
| 158 | SYS-06  | Hak Akses                   | Buka URL modul dengan peran tanpa hak                                                        | Akses ditolak                                                                                        |
| 159 | SYS-07  | Semua Fitur                 | Periksa data setelah operasi berhasil dan gagal                                              | Data hanya berubah jika operasi berhasil                                                             |
| 160 | SYS-08  | Tampilan                    | Gunakan halaman pada desktop dan ponsel                                                      | Formulir, tabel, menu, dan tombol tetap dapat digunakan                                              |

**Total keseluruhan: 160 test case.**

## Panduan menjalankan Playwright dari awal sampai laporan

### Tujuan dan batas aman

E2E Playwright menjalankan browser terhadap Laravel. Konfigurasi proyek menjalankan server melalui `scripts/playwright-server.mjs`, yang memakai SQLite khusus `database/playwright.sqlite`, membuat ulang hanya database tersebut, lalu menjalankan seeder akun uji. Database MySQL aplikasi (`db_sikadasa`) tidak dipakai oleh konfigurasi ini. Jangan mengganti `DB_DATABASE` pada skrip ke database aplikasi.

### Prasyarat

- PHP dan ekstensi `pdo_sqlite` aktif.
- Node.js/npm tersedia.
- Dependensi proyek terpasang (`node_modules`).
- Dari PowerShell, direktori kerja adalah akar proyek `C:\laragon\www\SIKADASA`.

### Instalasi browser (sekali per mesin)

```powershell
cd C:\laragon\www\SIKADASA
npm install
npx playwright install chromium
```

Kegunaan: memasang dependency yang tercantum pada lockfile dan browser Chromium untuk tes.

### Jalankan seluruh tes E2E

```powershell
npx playwright test
```

Playwright memulai server dan database uji secara otomatis. Tes mencakup autentikasi, pengalihan rute untuk pengguna tanpa login, pembukaan halaman per fitur, pembuatan/pembaruan anggota, pencatatan kas masuk/keluar, setoran tabungan, dan validasi form dasar. Folder `tests/e2e/` mengelompokkan tes menurut fitur.

Untuk menjalankan tes dengan browser terlihat:

```powershell
npx playwright test --headed
```

Untuk menjalankan satu area:

```powershell
npx playwright test tests/e2e/kas
npx playwright test tests/e2e/tabungan
```

### Laporan dan bukti

```powershell
npx playwright show-report
```

- Laporan HTML: `playwright-report/index.html`.
- Hasil, screenshot, dan trace saat tes gagal: `test-results/`.
- Ringkasan terminal: keluaran perintah `npx playwright test`.

### Kredensial akun uji

Seeder untuk SQLite uji membuat akun `ketua` dan `bendahara`. Kredensialnya ditetapkan khusus di skrip lokal `scripts/playwright-server.mjs`; jangan gunakan kredensial tersebut di server atau data produksi.

### Cakupan dan status test case

Tabel 160 kasus di atas adalah katalog target pengujian sistem, bukan semuanya sudah lulus otomatis. Run penuh terakhir menampilkan 71 baris tes Playwright berstatus `ok`; ringkasan akhir runner tidak keluar. Run fokus Pinjaman/Angsuran setelah penguatan alur juga menampilkan 4 baris `ok`. Tes backend terkait menjalankan 15 tes lulus (217 assertion) di SQLite `:memory:`. Angka tersebut bukan berarti 160 kasus tuntas; cek audit cakupan fitur di bawah dan jangan menyatakan semua ID lulus sebelum setiap ID memiliki bukti.


### Pembaruan cakupan tabungan, pencairan, dan arisan

Suite Playwright berikutnya menjalankan **71 tes dan seluruhnya menampilkan status lulus**. Cakupan E2E yang ditambahkan pada putaran itu:

- Tabungan: penarikan sah mengurangi saldo dari Rp100.000 menjadi Rp75.000 dan tampil pada riwayat; pencarian rekening menemukan anggota.
- Pencairan tabungan: saldo uji Rp125.000 masuk ke pratinjau batch, nama anggota dan status persetujuan tampil pada detail.
- Arisan: detail siklus memuat nama peserta, nominal iuran, status iuran lunas, lalu alur undian selesai.

Laporan HTML dari run yang selesai sebelumnya ada di `playwright-report/index.html`. Tes payout E2E berhenti pada pembuatan pratinjau; persetujuan/pemrosesan oleh peran Ketua dan Bendahara masih dibuktikan oleh tes backend, belum alur browser. Ini tetap belum menuntaskan semua ID dalam katalog 160 kasus.

### Audit cakupan fitur yang dibahas

Status berikut membedakan tes browser (E2E) dan tes backend. Belum berarti belum ada bukti tes yang memeriksa kriteria katalog itu secara khusus.

| Fitur | Sudah diuji | Belum lengkap / belum diuji |
|---|---|---|
| Tabungan | E2E: daftar, cari nama dan kode, detail/riwayat, setoran, penarikan, validasi nilai/tanggal, akses guest, dan dampak saldo. Backend: saldo transaksi dan pembatalan transaksi. | Tidak ada ID tabungan tersisa pada rekap terakhir. |
| Pencairan tabungan | E2E: halaman, pratinjau batch, nama/nominal/status detail. Backend: validasi tahun/tanggal/duplikasi, konfirmasi, persetujuan Ketua, pemrosesan Bendahara, pembayaran sebagian lalu lanjut setelah kas tersedia, dan warning tunggakan pinjaman. | Tidak ada ID PAY tersisa pada rekap terakhir. Backup nyata adalah kelompok BAK terpisah di bawah. |
| Arisan | E2E: halaman, buat siklus, peserta, iuran, detail, undian dan penyaluran. Backend: validasi input/peserta duplikat, peserta luar siklus, syarat sebelum undian, validasi tanggal dan role. | Tidak ada ID ARI tersisa pada rekap terakhir. |
| Pinjaman | E2E: daftar/filter, pengajuan, persetujuan, penolakan, pencairan, detail dan pembayaran. Backend: anggota/tanggal/status/otorisasi dan validasi server. | Tidak ada ID LOAN tersisa pada rekap terakhir. |
| Angsuran | E2E: daftar, riwayat, pembayaran sebagian/penuh dan pelunasan; backend memeriksa target, jenis, nominal, tanggal, akses dan surplus kas. | Tidak ada ID INST tersisa pada rekap terakhir. |

Catatan: angka 71 berasal dari keluaran per tes yang seluruhnya berstatus `ok`; runner lokal tidak menampilkan ringkasan akhir setelah tes terakhir. Karena itu `playwright-report/index.html` dan file `.last-run.json` belum menjadi bukti yang diperbarui untuk run 71 dan dapat masih berisi hasil sebelumnya. Run fokus 4 tes Pinjaman/Angsuran setelah perubahan alur terakhir juga seluruhnya berstatus `ok`.

### Audit tambahan: laporan, kuitansi, pengguna, audit, dan lintas sistem

Run sebelumnya untuk kelompok tambahan menampilkan 37 status `ok`; run penuh terbaru mencakup laporan, kuitansi, pengguna, dan audit. Tes backend untuk `ReportTest`, `ReceiptTest`, `UserManagementTest`, dan `AuditLogTest` lulus pada SQLite `:memory:`.

| Fitur | Sudah diuji | Belum lengkap / belum diuji |
|---|---|---|
| Laporan | E2E: indeks/jenis laporan, data Kas/Tabungan/Pinjaman/Arisan dalam laporan modul terkait, periode kosong, filter bertahan setelah reload, unduh PDF Kas. Backend: semua tipe ekspor PDF, validasi rentang tanggal dan rekonsiliasi. | Tidak ada ID REP tersisa pada rekap terakhir; validasi rekonsiliasi tetap cakupan backend karena tidak memiliki alur tombol UI. |
| Tanda terima | E2E: bukti Kas, Tabungan, Angsuran, iuran Arisan, dan penyaluran Arisan; jenis/ID invalid ditolak. Backend: seluruh jenis kuitansi, PDF, autentikasi, dan payout tertunda yang tidak boleh mengeluarkan kuitansi. | Jalur cetak fisik (`window.print`) belum diuji; render PDF tanda terima diverifikasi backend. |
| Pengguna | E2E: daftar, tambah akun, edit, nonaktifkan/aktifkan, dan validasi form. Backend: izin Ketua, larangan mengubah akun sendiri, pembaruan peran, dan aturan endpoint. | USER-08/09 belum diuji sebagai matriks E2E browser per peran; bukti saat ini dari backend. |
| Audit log | E2E: tindakan membuat pengguna muncul, filter modul, identitas pelaku, dan detail perubahan. Backend: pembatasan peran, filter, autentikasi, penyamaran password, dan pagination. | AUD-03 penolakan role di browser belum diuji; tersedia bukti backend. |
| Lintas sistem/tampilan | E2E: navigasi semua menu, penyimpanan sukses dan validasi di fitur, satu klik ganda Kas tanpa duplikasi, filter/reload, penolakan guest pada modul, dan layar 390 px untuk laporan, navigasi, form Kas, serta tabel anggota. Backend: operasi gagal tidak mengubah data dan matriks hak akses beberapa peran. | Pengujian responsif adalah sampel halaman penting pada ponsel 390 px, bukan setiap halaman pada semua ukuran perangkat. |

Catatan laporan pada audit ini merujuk run historis. Status run terbaru dan usia file HTML dicatat pada bagian rekap di bawah.

### Audit tambahan: cadangan dan pemulihan

E2E Cadangan menjalankan **4 tes dan keempatnya berstatus `ok`**. Seluruh 7 tes backend `BackupAccessTest` lulus.

| ID | Status saat ini |
|---|---|
| BAK-01 | E2E membuka halaman Ketua dan memeriksa keadaan arsip kosong. |
| BAK-02 | E2E memeriksa Bendahara ditolak oleh halaman dan route unduh; backend juga memeriksa larangan membuat backup. |
| BAK-03 | ✅ **LULUS MANUAL** — Pengguna telah menguji pembuatan backup nyata secara mandiri. Belum dijalankan otomatis oleh Playwright karena akun MySQL uji tidak memiliki hak membuat schema terpisah. |
| BAK-04 | ✅ **LULUS MANUAL** — Pengguna telah menguji unduh arsip nyata secara mandiri. Tes unduh otomatis dengan arsip nyata belum dijalankan. |
| BAK-05 | ✅ **LULUS MANUAL** — Pengguna telah menguji pemulihan secara mandiri. Tes pemulihan otomatis dengan database uji belum dijalankan. |
| BAK-06 | E2E memeriksa kolom file/frasa wajib dan tombol nonaktif saat daftar kosong; backend memeriksa nama file dan frasa konfirmasi tidak valid. |
| BAK-07 | Lengkap untuk otorisasi: E2E memeriksa halaman dan unduhan; backend memeriksa endpoint buat, unduh, dan pemulihan ditolak untuk Bendahara. |

Konfigurasi Playwright mengarahkan folder backup ke `database/playwright-backups`, terpisah dari folder backup aplikasi. `BackupService` hanya menjalankan backup/pemulihan database MySQL, sehingga tes sukses arsip dan restore nyata memerlukan MySQL uji khusus. Jangan mengarahkannya ke database atau file backup aplikasi.

Keterangan status: **LULUS OTOMATIS** berarti tes otomatis dijalankan dan hasilnya sesuai; **✅ LULUS MANUAL** berarti pengguna menyatakan tes manual sudah berhasil, tetapi belum ada bukti eksekusi otomatis; **GAGAL** berarti tes dijalankan dan hasilnya tidak sesuai; **⏸️ TERBLOKIR** berarti tes belum dapat dilakukan. Status manual dan terblokir bukan hasil gagal.

### Rekap seluruh katalog 160 ID

Pembaruan terakhir: suite Playwright utama sekarang memuat **160 deklarasi tes**, satu untuk setiap ID katalog. Run final menghasilkan **157 passed, 0 failed, 3 skipped**, dan ketiganya adalah BAK-03, BAK-04, serta BAK-05 yang berlabel **LULUS MANUAL**.

BAK-03/04/05 tidak dijalankan sebagai tes otomatis SQLite karena memerlukan backup dan pemulihan database MySQL nyata. Test case tersebut tidak dianggap gagal.

### Hasil eksekusi terbaru

- `php artisan test`: **75 tes lulus, 780 assertion**.
- `npx playwright test`: laporan browser terbaru yang diberikan pengguna menunjukkan **91 passed, 0 failed, 0 flaky, 0 skipped**. Pada eksekusi lokal, 90 tes lulus di run penuh; tes SYS-03 dan SYS-08 lulus pada run fokus. Tes fitur yang sebelumnya gagal saat server lama dipakai ulang lulus kembali setelah server E2E lama di port 8013 dihentikan.
- Laporan HTML: `playwright-report/index.html` tersedia tetapi lebih lama daripada run penuh terakhir. File ringkasan `.last-run.json` tidak tercatat setelah proses runner dihentikan manual. Rincian hasil terbaru ada di [laporan-hasil-testing.md](laporan-hasil-testing.md) dan keluaran per tes di terminal.
- Automasi backup nyata belum dapat dijalankan. Akun MySQL proyek hanya memiliki akses ke schema aplikasi `db_sikadasa`, dan server menolak pembuatan schema `sikadasa_backup_playwright_test` (akses CREATE ditolak). Schema aplikasi tidak dimigrasi atau diubah; pengguna menyatakan BAK-03/04/05 sudah berhasil diuji secara manual.
