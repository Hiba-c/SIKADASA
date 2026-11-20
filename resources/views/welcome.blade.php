<!DOCTYPE html>
<html lang="id">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="description" content="SIKADASA membantu Dasawisma Cempaka 46 mengelola anggota, kas, tabungan, arisan, pinjaman, dan laporan keuangan dalam satu sistem.">
        <title>SIKADASA — Sistem Keuangan Dasawisma</title>
        @vite('resources/css/app.css')
    </head>
    <body class="bg-white text-slate-800 antialiased">
        <header class="relative z-10 border-b border-emerald-950/5 bg-white">
            <nav aria-label="Navigasi utama" class="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
                <a href="/" class="flex items-center gap-3" aria-label="SIKADASA - Beranda">
                    <img src="{{ asset('images/logo-sikadasa.png') }}" alt="" class="h-11 w-11 rounded-xl object-contain">
                    <span>
                        <span class="block text-lg font-extrabold tracking-tight text-emerald-950">SIKADASA</span>
                        <span class="block text-xs font-medium text-slate-500">Dasawisma Cempaka 46</span>
                    </span>
                </a>
                <a href="/login" class="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30">
                    Masuk
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
                        <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                </a>
            </nav>
        </header>

        <main>
            <section class="relative isolate overflow-hidden bg-[#f3faf5]">
                <div aria-hidden="true" class="absolute -right-36 -top-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-emerald-100/70 blur-3xl"></div>
                <div class="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-16 lg:px-10 lg:py-24">
                    <div class="max-w-2xl">
                        <span class="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-emerald-800">
                            <span aria-hidden="true" class="h-2 w-2 rounded-full bg-emerald-500"></span>
                            Sistem informasi keuangan Dasawisma
                        </span>
                        <h1 class="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-emerald-950 sm:text-5xl lg:text-[3.5rem]">
                            Kelola keuangan Dasawisma dengan lebih mudah
                        </h1>
                        <p class="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                            SIKADASA membantu Dasawisma Cempaka 46 mencatat kegiatan dan keuangan warga secara teratur. Data anggota, kas, tabungan, arisan, hingga pinjaman dapat dikelola dalam satu sistem.
                        </p>
                        <div class="mt-8 flex flex-col gap-3 sm:flex-row">
                            <a href="/login" class="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/10 transition hover:-translate-y-0.5 hover:bg-emerald-800 focus:outline-none focus-visible:ring-4 focus-visible:ring-emerald-500/30">
                                Masuk ke SIKADASA
                                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-4 w-4">
                                    <path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </a>
                            <a href="#fitur" class="inline-flex items-center justify-center rounded-xl border border-emerald-900/10 bg-white px-6 py-3.5 text-sm font-semibold text-emerald-950 transition hover:border-emerald-300 hover:bg-emerald-50">
                                Lihat fitur
                            </a>
                        </div>
                        <div class="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-slate-600">
                            <span class="inline-flex items-center gap-2">
                                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-5 w-5 text-emerald-700">
                                    <path d="m5 10 3.2 3.2L15.5 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                                    <circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.5" />
                                </svg>
                                Catatan lebih tertata
                            </span>
                            <span class="inline-flex items-center gap-2">
                                <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-5 w-5 text-emerald-700">
                                    <path d="M10 2.5 4 5v4.7c0 3.5 2.4 6.1 6 7.8 3.6-1.7 6-4.3 6-7.8V5l-6-2.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                                    <path d="m7.5 10 1.7 1.7 3.5-3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                                Akses sesuai peran
                            </span>
                        </div>
                    </div>

                    <div aria-label="Ilustrasi modul SIKADASA" class="relative mx-auto w-full max-w-xl">
                        <div aria-hidden="true" class="absolute -left-7 top-12 h-28 w-28 rounded-full bg-lime-200/70 blur-2xl"></div>
                        <div aria-hidden="true" class="absolute -bottom-7 right-2 h-32 w-32 rounded-full bg-emerald-300/50 blur-2xl"></div>
                        <div class="relative rounded-[1.75rem] border border-emerald-900/10 bg-white p-5 shadow-[0_30px_90px_-40px_rgba(6,78,59,0.35)] sm:p-7">
                            <div class="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
                                <div>
                                    <p class="text-sm font-semibold text-slate-500">Satu sistem untuk</p>
                                    <h2 class="mt-1 text-xl font-bold text-emerald-950">Pengelolaan Dasawisma</h2>
                                </div>
                                <span class="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-6 w-6">
                                        <path d="M4 19V9l8-5 8 5v10h-6v-6h-4v6H4Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" />
                                    </svg>
                                </span>
                            </div>
                            <div class="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
                                <div class="rounded-2xl bg-emerald-50/80 p-4">
                                    <span class="mb-3 inline-flex rounded-lg bg-white p-2 text-emerald-700 shadow-sm">
                                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-5 w-5">
                                            <path d="M12 3v18m6-14H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
                                        </svg>
                                    </span>
                                    <p class="font-semibold text-slate-800">Kas &amp; transaksi</p>
                                    <p class="mt-1 text-xs leading-5 text-slate-500">Catatan pemasukan dan pengeluaran</p>
                                </div>
                                <div class="rounded-2xl bg-lime-50 p-4">
                                    <span class="mb-3 inline-flex rounded-lg bg-white p-2 text-lime-700 shadow-sm">
                                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-5 w-5">
                                            <path d="M3 19V5m0 14h18M7 15l4-4 3 2 6-7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                    </span>
                                    <p class="font-semibold text-slate-800">Tabungan</p>
                                    <p class="mt-1 text-xs leading-5 text-slate-500">Saldo dan riwayat anggota</p>
                                </div>
                                <div class="rounded-2xl bg-amber-50 p-4">
                                    <span class="mb-3 inline-flex rounded-lg bg-white p-2 text-amber-700 shadow-sm">
                                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-5 w-5">
                                            <path d="M12 3v18m-6-3h9a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
                                        </svg>
                                    </span>
                                    <p class="font-semibold text-slate-800">Arisan &amp; pinjaman</p>
                                    <p class="mt-1 text-xs leading-5 text-slate-500">Siklus, angsuran, dan pembayaran</p>
                                </div>
                                <div class="rounded-2xl bg-sky-50 p-4">
                                    <span class="mb-3 inline-flex rounded-lg bg-white p-2 text-sky-700 shadow-sm">
                                        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-5 w-5">
                                            <path d="M5 19V5m0 14h14M8 15l3-4 3 2 4-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                    </span>
                                    <p class="font-semibold text-slate-800">Laporan</p>
                                    <p class="mt-1 text-xs leading-5 text-slate-500">Ringkasan untuk pemantauan</p>
                                </div>
                            </div>
                            <div class="mt-5 flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                                <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-emerald-700">
                                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-5 w-5">
                                        <path d="M10 2.5 4 5v4.7c0 3.5 2.4 6.1 6 7.8 3.6-1.7 6-4.3 6-7.8V5l-6-2.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
                                        <path d="m7.5 10 1.7 1.7 3.5-3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                    </svg>
                                </span>
                                <p class="text-xs leading-5 text-slate-600"><span class="font-semibold text-slate-800">Lebih terpantau.</span> Aktivitas tercatat dan dapat ditelusuri.</p>
                            </div>
                        </div>
                        <div aria-hidden="true" class="absolute -bottom-5 -left-4 -z-10 h-24 w-24 rounded-[1.75rem] bg-emerald-700 sm:-left-7"></div>
                    </div>
                </div>
            </section>

            <section id="fitur" class="scroll-mt-8 mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
                <div class="mx-auto max-w-2xl text-center">
                    <p class="text-sm font-bold uppercase tracking-[0.16em] text-emerald-700">Fitur utama</p>
                    <h2 class="mt-3 text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">Semua kebutuhan dalam satu tempat</h2>
                    <p class="mt-4 leading-7 text-slate-600">Bantu pengurus menjalankan administrasi dan layanan keuangan Dasawisma dari satu aplikasi.</p>
                </div>
                <div class="mt-11 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    <article class="rounded-2xl border border-slate-200/80 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-950/5">
                        <span class="inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-6 w-6"><path d="M16 20v-1.5a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4V20m5.5-9a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm8-7.5a4 4 0 0 1 0 7.8m4.5 8.7v-1.5a4 4 0 0 0-3-3.9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" /></svg>
                        </span>
                        <h3 class="mt-4 text-lg font-bold text-slate-900">Data anggota</h3>
                        <p class="mt-2 text-sm leading-6 text-slate-600">Kelola profil, status, dan catatan anggota dengan lebih teratur.</p>
                    </article>
                    <article class="rounded-2xl border border-slate-200/80 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-950/5">
                        <span class="inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-6 w-6"><path d="M4 6h16M4 10h16M6 4v16m12-16v16M4 18h16" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                        </span>
                        <h3 class="mt-4 text-lg font-bold text-slate-900">Kas &amp; transaksi</h3>
                        <p class="mt-2 text-sm leading-6 text-slate-600">Catat pemasukan dan pengeluaran, lengkap dengan kategori serta bukti transaksi.</p>
                    </article>
                    <article class="rounded-2xl border border-slate-200/80 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-950/5">
                        <span class="inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-6 w-6"><path d="M4 19V5m0 14h16m-13-4 4-4 3 2 5-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                        </span>
                        <h3 class="mt-4 text-lg font-bold text-slate-900">Tabungan anggota</h3>
                        <p class="mt-2 text-sm leading-6 text-slate-600">Pantau saldo, setoran, penarikan, dan riwayat tabungan setiap anggota.</p>
                    </article>
                    <article class="rounded-2xl border border-slate-200/80 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-950/5">
                        <span class="inline-flex rounded-xl bg-amber-50 p-3 text-amber-700">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-6 w-6"><path d="M12 3v18m7-14H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" /></svg>
                        </span>
                        <h3 class="mt-4 text-lg font-bold text-slate-900">Arisan</h3>
                        <p class="mt-2 text-sm leading-6 text-slate-600">Atur siklus arisan, peserta, pembayaran, dan pencatatan hasil undian.</p>
                    </article>
                    <article class="rounded-2xl border border-slate-200/80 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-950/5">
                        <span class="inline-flex rounded-xl bg-sky-50 p-3 text-sky-700">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-6 w-6"><path d="M5 7h14M7 4v3m10-3v3M5 10h14v10H5zM8 14h3m2 0h3m-8 3h3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                        </span>
                        <h3 class="mt-4 text-lg font-bold text-slate-900">Pinjaman &amp; angsuran</h3>
                        <p class="mt-2 text-sm leading-6 text-slate-600">Kelola pengajuan, persetujuan, pembayaran, dan perkembangan angsuran.</p>
                    </article>
                    <article class="rounded-2xl border border-slate-200/80 bg-white p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-950/5">
                        <span class="inline-flex rounded-xl bg-violet-50 p-3 text-violet-700">
                            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-6 w-6"><path d="M5 19V5m0 14h14M8 15l3-4 3 2 4-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                        </span>
                        <h3 class="mt-4 text-lg font-bold text-slate-900">Laporan &amp; pemantauan</h3>
                        <p class="mt-2 text-sm leading-6 text-slate-600">Lihat laporan keuangan dan aktivitas untuk mendukung pengelolaan yang transparan.</p>
                    </article>
                </div>
            </section>

            <section id="keunggulan" class="scroll-mt-8 border-y border-emerald-950/5 bg-[#f3faf5]">
                <div class="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:px-10">
                    <div>
                        <p class="text-sm font-bold uppercase tracking-[0.16em] text-emerald-700">Kenapa SIKADASA?</p>
                        <h2 class="mt-3 text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">Pengelolaan lebih jelas, pengurus lebih tenang</h2>
                        <p class="mt-4 leading-7 text-slate-600">Dirancang untuk membantu pengurus bekerja lebih rapi, memberikan informasi yang mudah ditelusuri, dan menjaga tanggung jawab setiap peran.</p>
                    </div>
                    <div class="grid gap-6 sm:grid-cols-2">
                        <div class="flex gap-4">
                            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-5 w-5"><path d="M5 5h14v14H5zM8 9h8m-8 3h8m-8 3h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                            </span>
                            <div><h3 class="font-bold text-slate-900">Catatan terpusat</h3><p class="mt-1 text-sm leading-6 text-slate-600">Data operasional dan keuangan tersimpan dalam satu aplikasi.</p></div>
                        </div>
                        <div class="flex gap-4">
                            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-5 w-5"><path d="M12 3v18m-6-3h9a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" /></svg>
                            </span>
                            <div><h3 class="font-bold text-slate-900">Riwayat transaksi</h3><p class="mt-1 text-sm leading-6 text-slate-600">Lihat catatan transaksi dan bukti untuk memudahkan penelusuran.</p></div>
                        </div>
                        <div class="flex gap-4">
                            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-5 w-5"><path d="M12 3 5 6v5c0 4 2.8 7.1 7 9 4.2-1.9 7-5 7-9V6l-7-3Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" /><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                            </span>
                            <div><h3 class="font-bold text-slate-900">Akses sesuai peran</h3><p class="mt-1 text-sm leading-6 text-slate-600">Pembatasan akses membantu setiap pengurus fokus pada tanggung jawabnya.</p></div>
                        </div>
                        <div class="flex gap-4">
                            <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700 shadow-sm">
                                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" class="h-5 w-5"><path d="M4 19V5m0 14h16M7 15l3-4 3 2 5-6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" /></svg>
                            </span>
                            <div><h3 class="font-bold text-slate-900">Laporan yang mudah dibaca</h3><p class="mt-1 text-sm leading-6 text-slate-600">Ringkasan dan laporan membantu pemantauan kondisi keuangan.</p></div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
                <div class="relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-emerald-800 to-emerald-950 px-6 py-10 text-center text-white sm:px-12 sm:py-14">
                    <div aria-hidden="true" class="absolute -right-16 -top-32 h-72 w-72 rounded-full border-[3rem] border-white/5"></div>
                    <p class="relative text-sm font-semibold text-emerald-200">SIKADASA · Dasawisma Cempaka 46</p>
                    <h2 class="relative mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">Siap mengelola kegiatan Dasawisma?</h2>
                    <p class="relative mx-auto mt-4 max-w-xl leading-7 text-emerald-100">Masuk untuk melihat data dan menggunakan fitur sesuai akses akun Anda.</p>
                    <a href="/login" class="relative mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-emerald-900 shadow-sm transition hover:bg-emerald-50 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/40">
                        Masuk ke akun
                        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" class="h-4 w-4"><path d="M4 10h12m-5-5 5 5-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
                    </a>
                </div>
            </section>
        </main>

        <footer class="border-t border-slate-100">
            <div class="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
                <p><span class="font-bold text-emerald-900">SIKADASA</span> · Sistem Informasi Keuangan Dasawisma</p>
                <p>Dasawisma Cempaka 46</p>
            </div>
        </footer>
    </body>
</html>
