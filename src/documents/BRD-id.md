# S-BRO | Dokumen Kebutuhan Bisnis (BRD)

Edisi portofolio · 15 Desember 2026 · Berdasarkan dokumentasi WA-Bot

Keluarga kami menggunakan beberapa nomor WhatsApp untuk menyampaikan informasi kepada pelanggan. Saat jam kerja berakhir, kami ingin dapat menutup laptop tanpa menghentikan pesan yang masih mengantre, lalu keesokan harinya mengetahui pesan mana yang sudah sampai dan mana yang perlu ditindaklanjuti. Dokumen ini merumuskan kebutuhan bisnis tersebut beserta usulan cara menilai manfaatnya.

## Latar belakang dan tujuan

Pada awalnya, kami mengandalkan LeadWave untuk mengirimkan pengumuman kepada banyak pelanggan sekaligus. Namun, dalam konfigurasi yang kami pakai saat itu, jumlah perangkat yang dapat dihubungkan terbatas dan kami kesulitan menjaga layanan tetap aktif sepanjang hari. Upaya kami menjalankan LeadWave di komputer Windows melalui Remote Desktop (RDP) pun menemui kendala.

Pengalaman tersebut mendorong kami membangun S-BRO dengan memisahkan tahap penyiapan pengumuman di dasbor dari proses pengirimannya di server. Dengan pemisahan ini, pengiriman antrean tetap dapat berlanjut meski laptop sudah ditutup. Operasi 24 jam sehari merupakan tujuan rancangan yang bergantung pada ketersediaan layanan server, jaringan, dan koneksi WhatsApp, bukan jaminan waktu aktif tanpa gangguan.

### Peran dan tanggung jawab

- Pemilik usaha menentukan tujuan pengumuman, menetapkan kelompok penerima yang sah, dan memutuskan tindak lanjut apabila terjadi kegagalan pengiriman.
- Operator menyiapkan daftar kontak, memilih nomor pengirim, memulai kampanye, dan memeriksa laporan pengiriman.
- Administrator mengatur hak akses akun, mengelola peran pengguna, dan menetapkan batas kuota perangkat untuk setiap akun.
- Pelanggan berhak memilih apakah mereka bersedia menerima pengumuman serta dapat berhenti berlangganan kapan saja.

## BR-01 Menghormati pilihan pelanggan

Keberadaan nomor telepon di dalam daftar kontak belum membuktikan bahwa pelanggan bersedia menerima pengumuman. Selain itu, pelanggan dapat mengajukan permintaan berhenti berlangganan setelah operator selesai menyusun daftar penerima. Oleh karena itu, sistem harus memeriksa status langganan setiap nomor sebelum mengirimkan pesan.

### Cara menilai

- Tim mencatat dasar persetujuan pelanggan serta menyertakan petunjuk berhenti berlangganan yang jelas dalam setiap pesan pengumuman.
- Pada setiap kampanye, tim membandingkan waktu pencatatan permintaan berhenti berlangganan dengan waktu pemeriksaan nomor, lalu menyelidiki setiap upaya pengiriman yang masih terjadi kepada pelanggan yang sudah berhenti berlangganan.

Rujukan PR-01 · FR-19 · Tata kelola platform, bagian 3

## BR-02 Menindaklanjuti pengiriman yang gagal

Meskipun sebuah kampanye telah berstatus selesai diproses, sebagian pesan di dalamnya tetap berpotensi gagal dikirim atau dilewati. Pemilik usaha dan operator perlu membedakan pesan yang masih mengantre, dilewati, gagal, dan yang benar-benar diterima perangkat pelanggan agar tindak lanjut tidak dilakukan dengan mengirim ulang pengumuman ke seluruh daftar.

### Cara menilai

- Operator meninjau jumlah pesan yang masih mengantre, dilewati, gagal dikirim, dan berhasil dikirim pada ringkasan kampanye, lalu memeriksa status “Sampai ke Penerima” atau “Dibaca” pada riwayat pengiriman untuk memastikan penerimaan pesan teks.
- Tim membandingkan alur kerja lama dengan S-BRO menggunakan kampanye uji yang sama, mengukur waktu sejak laporan dibuka hingga kegagalan pertama ditemukan, serta mencocokkan angka ringkasan dengan rincian tiap penerima.

Rujukan PR-02 · FR-04, FR-05, FR-12 · SDLC, bagian 3.7

## BR-03 Membatasi akses sesuai dengan peran pengguna

Ketika beberapa tim menggunakan platform yang sama secara bersamaan, operator berisiko keliru memilih nomor pengirim milik tim lain atau melihat data di luar kewenangannya. Untuk mencegah kekeliruan operasional dan menjaga kerahasiaan data antarakun, administrator perlu membatasi hak akses serta kapasitas perangkat setiap pengguna sesuai dengan perannya.

### Cara menilai

- Administrator mengatur hak akses dan batas kuota perangkat setiap akun, lalu memastikan bahwa setiap tim hanya dapat mengelola perangkat, kontak, templat, kampanye, dan laporan miliknya sendiri.
- Setiap kali administrator mengubah hak akses, tim menguji batas isolasi menggunakan dua akun terpisah dan mencatat setiap kasus permintaan tidak sah yang tetap diterima atau menampilkan data akun lain.

Rujukan PR-03 · FR-25, FR-27, FR-28 · Operasi SaaS, bagian 1 dan 2

## BR-04 Melanjutkan pengiriman setelah dasbor ditutup

Menunggu seluruh pesan selesai terkirim sebelum menutup toko membebani pekerjaan operator sehari-hari. Oleh karena itu, operator perlu dapat memilih salah satu perangkat yang terhubung, menyimpan kampanye, lalu menutup dasbor sementara server melanjutkan pemrosesan antrean selama layanan berjalan dan sesi WhatsApp tetap terhubung.

### Cara menilai

- Operator menjalankan kampanye uji lalu menutup dasbor ketika pengiriman masih berlangsung, kemudian saat membukanya kembali ia menjumlahkan pesan yang sudah diproses dan yang masih mengantre untuk dicocokkan dengan total penerima awal.
- Tim mencatat setiap gangguan koneksi selama pengujian berlangsung dan memastikan bahwa setelah sesi WhatsApp terhubung kembali, pemrosesan berlanjut hanya pada sisa antrean tanpa mengirim ulang pesan yang sudah terkirim.

Rujukan PR-04 · FR-01, FR-02, FR-03, FR-09, FR-16 · SDLC, bagian 3.3 dan 3.6.2

## BR-05 Menjaga ketepatan data penerima

Menyalin nama dan nomor tujuan secara manual satu per satu membuka peluang terjadinya kekeliruan data pada isi pesan. Untuk menekan risiko tersebut, operator memerlukan mekanisme impor daftar kontak beserta pratinjau hasil sebelum digunakan, sehingga setiap pesan yang dipersonalisasi selalu mencerminkan data pelanggan pada saat kampanye dibuat.

### Cara menilai

- Operator meninjau pemetaan kolom dan baris yang akan diimpor serta memilih aturan penanganan untuk kontak ganda sebelum menyimpan daftar kontak.
- Tim mencocokkan isi setiap pesan uji dengan baris asalnya dalam berkas impor, lalu mencatat secara terpisah apabila ditemukan data milik pelanggan lain, variabel yang gagal terisi, atau kekeliruan penanganan kontak ganda.

Rujukan PR-05 · FR-10, FR-34 · Panduan impor dan personalisasi WA-Bot

## BR-06 Memperbarui templat pengumuman

Ketika informasi seperti jam buka toko atau lampiran promosi berubah, operator perlu memperbarui templat yang sudah ada secara langsung tanpa menciptakan salinan baru. Apabila operator membatalkan penyuntingan di tengah jalan, isi pesan dan lampiran sebelumnya harus tetap utuh agar langsung dapat digunakan kembali.

### Cara menilai

- Operator mengubah isi pesan dan lampiran pada sebuah templat lalu menyimpannya, kemudian membuka kembali templat tersebut untuk memastikan perubahan tersimpan tanpa menghasilkan salinan ganda.
- Operator menyunting kembali templat yang sama lalu membatalkan prosesnya, kemudian memastikan isi pesan serta lampiran tetap sama seperti versi terakhir yang tersimpan.

Rujukan PR-06 · FR-21, FR-48 · Catatan penyuntingan templat

## BR-07 Menjawab pertanyaan rutin secara konsisten

Setelah menerima pengumuman, pelanggan kerap membalas untuk menanyakan informasi rutin seperti jam buka atau lokasi toko. Oleh karena itu, operator perlu menetapkan alur balasan otomatis yang sesuai pada masing-masing nomor WhatsApp dan memperbaruinya setiap kali informasi toko berubah.

### Cara menilai

- Operator memeriksa alur chatbot yang aktif pada setiap perangkat, lalu mengirimkan pertanyaan uji ke masing-masing nomor untuk mencocokkan balasan dengan informasi toko terbaru.
- Tim mencatat jumlah pemicu alur, jumlah pesan balasan yang berhasil dikirim, dan jumlah pesan yang gagal dikirim secara terpisah. Karena satu pemicu alur dapat menghasilkan beberapa pesan balasan sekaligus, tingkat keberhasilan pengiriman dihitung dari perbandingan balasan yang berhasil dikirim terhadap total upaya pengiriman pesan, bukan terhadap jumlah pemicu.

Rujukan PR-07 · FR-06, FR-22, FR-26 · SDLC, bagian 2.1

## Ruang lingkup dan evaluasi

Dokumen ini mencakup pengelolaan perangkat WhatsApp, daftar kontak, templat pesan, antrean kampanye, laporan pengiriman, dan alur balasan otomatis berbasis aturan. Fitur pembayaran mandiri, penjadwalan pesan berdasarkan jam tertentu, serta eksperimen pencarian berbasis AI berada di luar ruang lingkup edisi ini.

### Rencana evaluasi

- Operator menjalankan skenario tugas yang sama dengan alur kerja lama dan dengan S-BRO menggunakan data uji sintetis yang identik, lalu mencatat waktu pengerjaan serta kendala yang muncul agar pemilik usaha dan administrator dapat meninjaunya sebelum menetapkan target.
- Apabila pengujian menemukan pengiriman pesan kampanye kepada pelanggan yang sudah berhenti berlangganan atau akses data akun lain tanpa izin, tim harus segera menghentikan pengujian terkait dan menyelidiki akar penyebabnya.
- Tim merangkum hasil evaluasi secara berkala dengan memisahkan catatan gangguan perangkat dari kesalahan isi pesan. Dokumen ini belum mengklaim angka penghematan biaya, tingkat penerimaan pesan, maupun capaian bisnis aktual sebelum pengukuran lapangan dilakukan.

### Dasar penyusunan

Latar belakang proyek ini berasal dari pengalaman nyata usaha keluarga kami. Seluruh kebutuhan bisnis dirumuskan berdasarkan tujuan proyek, spesifikasi dan matriks penelusuran kebutuhan WA-Bot (bagian 1.1, 2.1, dan 2.2), diagram kampanye, panduan pengguna, kebijakan tata kelola serta operasional, dan catatan pembaruan fitur. Kode BR dan PR hanya digunakan pada edisi portofolio ini, sedangkan kode FR mengikuti dokumen asli WA-Bot.
