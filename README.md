# S-BRO Portfolio

Situs portofolio statis dengan demo percakapan sintetis, ilustrasi arsitektur, dan studi kasus. Tersedia dalam bahasa Indonesia dan Inggris dengan tema terang, gelap dan sistem. Tombol **Try the demo / Coba demo** membuka [situs staging](https://stagingwabot.web.id/) di tab baru. **Simulator** di `/demo` tetap berjalan di peramban tanpa akses ke staging.

## Menjalankan

Gunakan Node.js 22.13+ dan npm. Jalankan perintah berikut dari root repositori.

```sh
npm ci
npm run dev
```

Buka [beranda lokal](http://127.0.0.1:5175/), [simulator](http://127.0.0.1:5175/demo) atau [studi kasus](http://127.0.0.1:5175/case-study). Coba tautan langsung `/demo?topic=hours` dan `/demo?topic=location`.

## Dokumentasi proyek

Buka [cerita usaha keluarga](http://127.0.0.1:5175/project) atau [indeks dokumentasi](http://127.0.0.1:5175/project#docs) dari beranda. Empat tautan langsung tersedia di bawah ilustrasi arsitektur.

| Halaman | Contoh yang bisa ditelusuri |
| --- | --- |
| [BRD](http://127.0.0.1:5175/project/brd#BR-04) | Mengapa antrean perlu terus diproses setelah operator menutup laptop |
| [PRD](http://127.0.0.1:5175/project/prd#PR-04) | Cara operator memeriksa hasil saat kembali |
| [SRS](http://127.0.0.1:5175/project/srs#SR-04) | Aturan pemrosesan dan contoh uji dengan pengirim tiruan |
| [Diagram](http://127.0.0.1:5175/project/diagrams#D2) | Konteks, komponen, urutan pemrosesan dan status pesan |

Naskah publik Indonesia dan Inggris ada di `src/projectCopy.js`. Gunakan nomor kebutuhan yang sama di kedua bahasa dan sesuaikan kaitan diagram di `src/Project.jsx` jika cakupan berubah. Isi merupakan ringkasan retrospektif untuk portofolio. Contoh toko bersifat fiktif, ukuran evaluasi masih berupa usulan dan skenario uji belum menyatakan hasil operasional. Hindari menyertakan arsip internal, data pelanggan, klaim ketersediaan atau konfigurasi layanan.

## Akun trial bersama

Di beranda dan simulator, pilih **Live Demo** di atas **Chatbot flows / Alur chatbot** untuk menyalin nama pengguna dan kata sandi, lalu pilih **Try the demo / Coba demo**. Pada layar kecil, kedua menu tersedia di atas panel. Tautan langsung `/?panel=live` membuka panel akun. Saat kembali ke alur chatbot, topik yang dipilih tetap tersedia.

Untuk menampilkan akun di panel Live Demo dan studi kasus, isi kedua variabel di `.env.local` atau di lingkungan build. Tanpa kedua nilai ini, tautan ke staging tetap berfungsi dan panel akun disembunyikan.

```dotenv
VITE_PUBLIC_TRIAL_USER=
VITE_PUBLIC_TRIAL_PASSWORD=
```

Nilai ini **bersifat publik** dalam JavaScript hasil build. Gunakan hanya akun khusus demonstrasi dengan akses terbatas dan data contoh. Jangan masukkan kredensial pribadi atau administrator. Muat ulang server pengembangan atau buat build baru setelah mengganti akun. Periksa izin akun sebelum menerbitkan situs. Perubahan ini tidak membuat akun di staging.

## Verifikasi

```sh
npm run lint
npm run build
npm test
npm run preview
```

Tes menggunakan Chrome atau Chromium yang terpasang di komputer. Jika Chrome berada di luar lokasi standar Windows, atur variabel lingkungan `CHROME_PATH` ke lokasi berkas eksekusinya. Tes membuka pratinjau lokal sementara dari hasil build dan menutupnya setelah selesai. Gunakan `npm test -- evidence/browser` untuk menyimpan tangkapan layar lokal.

Pratinjau manual tersedia di [127.0.0.1:4175](http://127.0.0.1:4175/). Untuk hosting statis, sajikan hanya isi `dist/` dan arahkan rute halaman ke `index.html`. Tes memeriksa tautan dan penyalinan secara lokal tanpa login ke staging. Folder kerja `docs/` dan `evidence/` bersifat lokal dan dikecualikan dari Git.
# S-Bro-MultiTenantBot
