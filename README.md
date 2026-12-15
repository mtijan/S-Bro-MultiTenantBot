<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="src/assets/logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="src/assets/logo-ruby-light.svg" />
    <img alt="S-BRO" src="src/assets/logo-ruby-light.svg" width="220" />
  </picture>
</p>

# S-BRO — Portofolio & Dokumentasi Proyek

**S-BRO** adalah platform berbasis web untuk mengelola beberapa perangkat WhatsApp, mengirim pengumuman massal melalui antrean di server, dan menjalankan balasan otomatis chatbot dari satu dasbor terpadu. Repositori ini memuat situs portofolio sekaligus dokumentasi publik S-BRO yang tersedia dalam bahasa Indonesia dan bahasa Inggris dengan pilihan tema terang, gelap, serta mengikuti sistem.

## Latar Belakang Proyek

Proyek ini berawal dari kebutuhan nyata usaha keluarga yang menggunakan beberapa nomor WhatsApp untuk menghubungi pelanggan. Sebelumnya, pengiriman pengumuman massal masih bergantung pada komputer yang membuka dasbor sehingga layanan sulit dijaga aktif sepanjang hari dan jumlah perangkat yang dapat dihubungkan terbatas.

Dari pengalaman tersebut muncul satu tujuan utama: ketika jam kerja berakhir, operator harus dapat menutup laptop tanpa menghentikan pesan yang masih mengantre, lalu keesokan harinya memeriksa secara jelas pesan mana yang sudah sampai ke pelanggan dan mana yang perlu ditindaklanjuti.

## Fitur Utama S-BRO

### Pengelolaan Perangkat dan Koneksi

- **Pengelolaan Multi-Perangkat** — Mengelola beberapa akun WhatsApp secara bersamaan dan terpisah melalui satu antarmuka dasbor.
- **Pemulihan Sesi Otomatis dan Manual** — Memantau perangkat yang terputus secara berkala dan memulihkannya otomatis dengan pembatasan percobaan serta notifikasi gangguan, dilengkapi tombol pemulihan manual di dasbor tanpa menghapus akun yang sudah tertaut.
- **Generator Kode QR Transparan** — Membuat kode QR kustom dengan latar belakang transparan penuh hingga bagian sudut dan sela-sela pola, dengan pilihan gaya agar tetap mudah dipindai.

### Pengiriman Pesan, Kontak, dan Kampanye

- **Pengiriman Pesan Massal Berbasis Antrean** — Mengirim pengumuman ke banyak penerima secara bertahap di server meski peramban ditutup, dilengkapi jeda acak untuk menjaga keamanan akun, personalisasi isi pesan berdasarkan data tiap penerima, serta variasi kalimat otomatis. Apabila koneksi terputus, sistem menunda kampanye dan melanjutkan sisa antrean setelah sesi pulih tanpa mengirim ulang pesan yang sudah terkirim.
- **Impor Kontak Excel dan CSV** — Mengunggah daftar kontak dari berkas Excel (lembar utama) maupun CSV langsung ke grup kontak, lengkap dengan pratinjau kolom dan baris sebelum disimpan serta penyimpanan kolom tambahan untuk personalisasi pesan.
- **Pesan Tunggal dan Jajak Pendapat** — Mengirim pesan individual secara cepat dengan dukungan lampiran media maupun pembuatan jajak pendapat.
- **Pengelolaan Templat Pesan** — Membuat, mencari, menyalin, menyunting, dan menghapus templat pesan untuk berbagai jenis konten (teks, gambar, video, audio, dokumen, kontak, dan jajak pendapat) sambil mempertahankan lampiran lama apabila penyuntingan dibatalkan.
- **Pengelolaan Unggahan Media** — Mengunggah gambar, video, audio, dan dokumen secara aman langsung dari dasbor dengan batas ukuran terkelola dan akses unduh maupun hapus khusus pemilik akun.
- **Ekstraksi Anggota Grup** — Mengambil daftar anggota grup WhatsApp ke dalam berkas daftar kontak terstruktur dengan pencocokan identitas nomor agar penargetan kampanye lebih rapi.
- **Pemanasan Akun Otomatis** — Menjalankan simulasi percakapan dua arah secara berkala antarperangkat internal guna membangun reputasi pengirim dan menekan risiko pemblokiran nomor.
- **Persetujuan dan Berhenti Berlangganan** — Mencatat permintaan berhenti berlangganan secara otomatis ketika penerima membalas dengan kata kunci berhenti, lalu melewati nomor tersebut pada kampanye massal berikutnya.
- **Pemantauan Hasil per Penerima** — Memperbarui perkembangan kampanye secara otomatis tanpa mengganggu pekerjaan lain, serta membedakan pesan yang mengantre, dilewati, gagal dikirim, baru diterima server WhatsApp, hingga benar-benar sampai atau dibaca di perangkat pelanggan.

### Chatbot dan Balasan Otomatis

- **Alur Chatbot Visual** — Menyusun balasan otomatis interaktif secara visual dengan dukungan teks, gambar, video, audio, dokumen, serta templat respons. Setiap alur dipetakan langsung ke perangkat tujuan sehingga pencocokan pesan masuk berlangsung cepat dan tepat sasaran.
- **Integrasi Chatbot AI** — Menghubungkan penyedia layanan AI dengan pengaturan mode fleksibel pada tiap perangkat, baik nonaktif, hanya alur terstruktur, hanya AI, maupun gabungan keduanya.
- **Peringatan Gangguan Chatbot AI** — Mendeteksi kendala layanan atau kehabisan kuota penyedia AI, mencatatnya di sistem, serta menampilkan notifikasi peringatan di dasbor hingga layanan kembali normal.

### Keamanan, Multi-Akun, dan Operasional

- **Pembagian Peran dan Pemisahan Data Akun** — Membedakan kewenangan administrator dan pengguna biasa dengan pencabutan sesi masuk serta pemisahan penuh atas perangkat, kontak, kampanye, templat, alur chatbot, dan laporan milik masing-masing akun.
- **Pengaturan Paket dan Kuota Penggunaan** — Memungkinkan administrator mengatur paket langganan dan batas penggunaan (jumlah perangkat, kampanye bulanan, alur chatbot, unggahan media, pesan tunggal, dan pemanasan akun) secara konsisten, termasuk menjaga batas kuota perangkat tetap akurat saat beberapa permintaan masuk bersamaan.
- **Pemantauan Operasional Khusus Administrator** — Membatasi halaman pemantauan seluruh sistem hanya bagi administrator agar pengguna biasa tetap fokus pada perangkat dan data miliknya sendiri.
- **Riwayat Aktivitas Penting** — Mencatat tindakan penting pada akun, perangkat, kampanye, templat, alur chatbot, dan pengaturan; administrator dapat meninjau riwayat secara menyeluruh, sedangkan pengguna hanya melihat aktivitas miliknya.
- **Keamanan Akses dan Pemeliharaan Data Otomatis** — Melindungi seluruh akses dasbor dengan pengamanan berlapis serta penyembunyian informasi sensitif pada catatan sistem, disertai pembersihan berkala terhadap riwayat pengiriman, berkas ekspor, dan cadangan lama agar penyimpanan tetap ringkas.

## Peran Pengguna

- **Pemilik Usaha** — Menetapkan tujuan pengumuman, kelompok penerima yang sah, dan tindak lanjut apabila terjadi kegagalan pengiriman.
- **Operator** — Menyiapkan daftar kontak, memilih perangkat pengirim, menjalankan kampanye, mengatur balasan otomatis, serta memantau laporan pengiriman.
- **Administrator** — Mengelola akun pengguna, mengatur hak akses, menetapkan kuota perangkat, dan memantau operasional seluruh akun.
- **Pelanggan** — Menerima informasi yang telah disetujui, mengajukan pertanyaan ke nomor usaha, dan bebas berhenti berlangganan kapan saja.

## Isi Portofolio dan Dokumentasi

Situs portofolio ini dirancang agar pembaca dapat memahami masalah bisnis, cara kerja produk, hingga rancangan sistem S-BRO secara runtut:

- **Cerita Proyek** — Kisah lengkap latar belakang usaha keluarga dan alasan perancangan S-BRO.
- **Simulator Chatbot** — Peragaan interaktif di peramban untuk mencoba cara chatbot menjawab pertanyaan tentang jam buka dan lokasi toko tanpa memerlukan akun WhatsApp dan tanpa mengirim pesan sungguhan.
- **Demo Langsung** — Tautan menuju lingkungan pengujian [stagingwabot.web.id](https://stagingwabot.web.id/) bagi pengunjung yang ingin melihat antarmuka aplikasi S-BRO secara langsung menggunakan data contoh.
- **Studi Kasus** — Uraian naratif perjalanan pesan dari antrean hingga laporan pengiriman, termasuk penanganan gangguan koneksi dan batasan hak akses akun.
- **Dokumentasi Proyek (Disusun Berdasarkan Dokumentasi WA-Bot)**:
  - **Dokumen Kebutuhan Bisnis (BRD)** — Merumuskan tujuh kebutuhan bisnis (`BR-01` hingga `BR-07`) beserta rencana evaluasinya ([Bahasa Indonesia](src/documents/BRD-id.md) · [English](src/documents/BRD-en.md)).
  - **Dokumen Kebutuhan Produk (PRD)** — Menguraikan alur kerja pengguna, tujuh kelompok fitur (`PR-01` hingga `PR-07`), dan 21 kriteria penerimaan ([Bahasa Indonesia](src/documents/PRD-id.md) · [English](src/documents/PRD-en.md)).
  - **Spesifikasi Kebutuhan Perangkat Lunak (SRS)** — Menyajikan empat kebutuhan fungsional utama (`FR-03`, `FR-19`, `FR-12`, dan `FR-25`) lengkap dengan rujukan dan contoh pengujiannya.
  - **Diagram Sistem** — Empat diagram alur edisi publik yang ditampilkan beserta penjelasannya di bawah ini.

Dokumen **BRD** dan **PRD** dapat dibaca langsung pada situs portofolio, diunduh sebagai berkas Markdown, maupun dicetak dalam format PDF A4.

## Diagram Sistem

Keempat diagram berikut diadaptasi dari dokumen desain sistem WA-Bot dengan penyederhanaan label agar aman ditampilkan secara publik. Dua diagram pertama memetakan peran pengguna beserta pembagian komponen sistem, sedangkan dua diagram berikutnya menguraikan urutan pengiriman di sisi server dan alur kerja operator di dasbor.

### 1. Diagram Konteks (DFD Level 0)

Diagram konteks ini memetakan interaksi antara administrator, pengguna, dasbor web, sistem WA-Bot, dan layanan WhatsApp. Melalui dasbor, administrator mengelola akun serta berkas media, sedangkan pengguna mengelola sesi WhatsApp dan kampanye miliknya. Sebelum menyajikan laporan, WA-Bot memeriksa status akses setiap akun, menjalankan pemeliharaan data secara berkala, lalu meneruskan pesan ke WhatsApp untuk menerima konfirmasi dan pembaruan status pengiriman.

![Diagram konteks S-BRO (DFD level 0)](src/assets/diagrams/id-1.svg)

### 2. Diagram Komponen UML

Antarmuka React meneruskan seluruh permintaan operator ke API Express yang bertugas memvalidasi data, memeriksa hak akses akun, dan menyimpan informasi ke lapisan penyimpanan. Selanjutnya, proses di latar belakang menangani antrean kampanye, percakapan pemanasan antarperangkat, serta pemeliharaan data secara terpisah dari API. Sementara itu, komponen pengelola sesi menjaga koneksi WhatsApp, menyinkronkan kontak, menjalankan alur chatbot berdasarkan pemetaan sesi, dan meneruskan pengiriman pesan melalui sesi yang dipilih operator.

![Diagram komponen UML S-BRO](src/assets/diagrams/id-2.svg)

### 3. Urutan Pengiriman Pesan Massal

Setelah operator mengunggah media opsional dan API menyimpan kampanye beserta antrean penerima ke penyimpanan, pemroses kampanye mulai memeriksa setiap penerima satu per satu. Apabila pelanggan tercatat sudah berhenti berlangganan, sistem langsung melewati nomor tersebut dan menyimpan alasannya. Bagi penerima yang masih berlangganan, pemroses menyesuaikan isi pesan, menerapkan jeda pengiriman, lalu meneruskannya melalui pengelola sesi ke WhatsApp sebelum mencatat hasilnya sebagai terkirim atau gagal. Meski demikian, status “Terkirim” baru menunjukkan respons pengiriman di tingkat server dan belum memastikan bahwa pesan sudah sampai ke perangkat pelanggan.

![Diagram urutan pengiriman pesan massal S-BRO](src/assets/diagrams/id-3.svg)

### 4. Alur Kerja Operator saat Mengirim Pesan Massal

Setelah berhasil masuk dan melewati pemeriksaan akses, operator memilih perangkat pengirim, mengisi nama kampanye, menyusun pesan, serta menentukan daftar penerima. Apabila ditemukan data yang belum valid, sistem meminta operator memperbaikinya terlebih dahulu sebelum memeriksa status langganan dan memasukkan kampanye ke antrean. Begitu kartu kampanye muncul di dasbor dan diperbarui secara otomatis, operator dapat memilih “Lihat Rincian Pengiriman” untuk memantau riwayat tiap penerima pada panel samping sekaligus tetap leluasa membuat kampanye baru selama pengiriman berlangsung.

![Diagram alur kerja operator saat mengirim pesan massal S-BRO](src/assets/diagrams/id-4.svg)

## Batas Edisi Publik

- Contoh toko dan percakapan pada simulator bersifat fiktif dan hanya berjalan secara lokal tanpa terhubung ke layanan WhatsApp.
- Pengoperasian 24 jam sehari merupakan tujuan rancangan yang bergantung pada ketersediaan server, jaringan, dan koneksi WhatsApp, bukan jaminan waktu aktif tanpa gangguan.
- Rencana evaluasi dan kriteria penerimaan merupakan rumusan target pengujian; edisi portofolio ini tidak menampilkan data pelanggan nyata, informasi internal, maupun klaim capaian bisnis aktual.
