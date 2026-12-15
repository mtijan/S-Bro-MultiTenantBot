# S-BRO | Dokumen Kebutuhan Produk (PRD)

Edisi portofolio · 15 Desember 2026 · Berdasarkan dokumentasi WA-Bot

S-BRO membantu operator mengelola beberapa perangkat WhatsApp, mengirimkan pengumuman kepada pelanggan yang telah memberikan persetujuan, dan memantau hasil pengiriman untuk setiap penerima. Dokumen ini merinci perilaku produk yang terlihat oleh pengguna, penanganan pengecualian, serta kriteria penerimaan bagi setiap fitur.

## Pengguna dan alur kerja

Administrator bertugas menyiapkan akun pengguna dan menetapkan batas kuota perangkat, sementara operator mengelola perangkat, kontak, serta kampanye di dalam ruang kerja akunnya sendiri. Di sisi lain, pelanggan dapat menghubungi nomor WhatsApp toko untuk mengajukan pertanyaan maupun mengirimkan permintaan berhenti berlangganan.

### Contoh penggunaan

- Sebuah toko fiktif hendak mengumumkan perubahan jam buka kepada pelanggannya. Operator menautkan perangkat WhatsApp, mengimpor daftar kontak pelanggan yang bersedia menerima pengumuman, lalu memeriksa kembali daftar penerima dan isi pesan.
- Operator memberi nama kampanye, memilih nomor pengirim yang aktif, lalu memulai pengiriman. Setelah server menyimpan antrean kampanye, operator menutup dasbor tanpa menunggu seluruh pesan terkirim.
- Sebelum gilirannya tiba, salah satu pelanggan memilih berhenti berlangganan. Saat membuka kembali dasbor, operator memeriksa nomor yang dilewati serta pesan yang gagal dikirim, sementara alur chatbot yang terpisah menjawab pertanyaan pelanggan lain mengenai jam buka toko.

Prioritas fitur utama mengacu pada daftar kebutuhan berprioritas tinggi dalam dokumen spesifikasi WA-Bot. Khusus pembaruan status penerimaan pesan (FR-04), fitur ini berprioritas sedang karena bergantung pada konfirmasi dari WhatsApp, dan matriks pengujian sumber belum mencantumkan kode uji khusus untuk FR-04.

## PR-01 Persetujuan pelanggan

Operator hanya mengirimkan pengumuman kepada daftar penerima yang telah memberikan persetujuan, dengan menyertakan petunjuk berhenti berlangganan di setiap pesan. Selama antrean diproses, sistem terus memeriksa status langganan setiap penerima, termasuk pada daftar yang telah disiapkan sebelumnya.

### Kriteria penerimaan

- AC-01A. Apabila pelanggan mengirimkan kata kunci “STOP” melalui pesan pribadi sebelum sistem memeriksa nomornya, sistem mencatat permintaan berhenti berlangganan tersebut dan melewati nomor itu tanpa mencoba mengirim pesan kampanye.
- AC-01B. Apabila satu dari dua penerima dalam kampanye telah berhenti berlangganan, laporan mencatat alasan mengapa sistem melewati nomor tersebut sambil tetap melanjutkan pengiriman kepada penerima lainnya.
- AC-01C. Apabila operator mencoba mengirim pesan tunggal secara langsung ke nomor pelanggan yang sudah berhenti berlangganan, sistem memblokir pengiriman biasa hingga operator mengonfirmasi pengecualian secara eksplisit.

Rujukan BR-01 · FR-19 · TC-OPT-01

## PR-02 Pemantauan dan hasil pengiriman

Operator dapat memilih tombol “Lihat Rincian Pengiriman” pada kartu kampanye untuk membuka panel samping. Panel tersebut menampilkan hasil setiap upaya pengiriman beserta konfirmasi penerimaan atau pembacaan pesan apabila informasi dari WhatsApp tersedia.

### Kriteria penerimaan

- AC-02A. Sistem memperbarui kartu kampanye dan panel rincian secara otomatis selama pengiriman berlangsung, sehingga operator tetap dapat membuka formulir untuk menyiapkan kampanye lain tanpa terganggu.
- AC-02B. Apabila dalam satu kampanye terdapat pengiriman yang berhasil dan yang gagal, laporan tetap menampilkan kedua status tersebut secara terpisah setelah antrean selesai, dengan jumlah pada ringkasan yang sesuai dengan rincian tiap penerima.
- AC-02C. Status “Diterima Server WhatsApp” semata belum membuktikan bahwa pesan telah sampai ke perangkat tujuan. Untuk pesan teks, status “Sampai ke Penerima” atau “Dibaca” menjadi konfirmasi bahwa pesan telah diterima di perangkat pelanggan.

Rujukan BR-02 · FR-04, FR-05, FR-12 · TC-UI-01, TC-UI-03

## PR-03 Hak akses dan kuota perangkat

Administrator menetapkan batas jumlah perangkat yang boleh terhubung pada setiap akun melalui pengaturan paket. Pengguna biasa hanya diperbolehkan mengelola perangkat dan data di dalam akunnya sendiri, sedangkan halaman pemantauan seluruh akun dibatasi khusus untuk administrator.

### Kriteria penerimaan

- AC-03A. Apabila seorang pengguna memilih sesi WhatsApp atau kontak tersimpan milik akun lain, sistem menolak pembuatan kampanye sebelum antrean terbentuk dan melarang pengguna tersebut membuka laporan kampanye milik akun lain.
- AC-03B. Apabila kuota perangkat pada suatu akun telah terpenuhi, sistem menolak permintaan penambahan perangkat baru sehingga jumlah perangkat yang terdaftar tetap tidak berubah.
- AC-03C. Pengguna biasa tidak dapat melihat menu pemantauan global di bilah navigasi, dan sistem menolak permintaan akses apabila mereka mencoba membuka halaman tersebut melalui tautan langsung.

Rujukan BR-03 · FR-25, FR-27, FR-28 · TC-AUTH-03, TC-AUTH-04, TC-AUTH-05, TC-MON-02

## PR-04 Koneksi perangkat dan antrean kampanye

Operator menautkan perangkat WhatsApp dengan memindai kode QR, lalu memilih sesi yang aktif, memberi nama kampanye, dan memeriksa daftar penerima sebelum mengirimkannya. Begitu server menyimpan data kampanye, pemroses latar belakang menangani pengiriman antrean secara bertahap.

### Kriteria penerimaan

- AC-04A. Operator dapat mengelola dua sesi WhatsApp secara terpisah. Jika kampanye dibuat untuk sesi pertama, sistem hanya mengirimkan pesan melalui nomor pengirim sesi tersebut dan tetap menampilkan nama kampanye saat dasbor dibuka kembali.
- AC-04B. Apabila operator menutup peramban setelah kampanye tersimpan, server tetap memproses antrean selama layanan berjalan dan sesi WhatsApp tetap aktif, sehingga operator dapat kembali membuka kampanye tersebut untuk memeriksa perkembangan terbaru.
- AC-04C. Apabila sesi WhatsApp yang dipilih terputus saat sistem melakukan pemeriksaan koneksi sebelum pengiriman, pemroses latar belakang menunda kampanye tersebut. Setelah sesi terhubung kembali, sistem dapat melanjutkan sisa antrean tanpa mengirim ulang pesan yang sudah berstatus “Terkirim”.

Rujukan BR-04 · FR-01, FR-02, FR-03, FR-09, FR-16 · TC-AUTH-01, TC-AUTH-02, TC-MSG-01, TC-MSG-02, TC-RECON-01

## PR-05 Impor kontak dan personalisasi pesan

Operator dapat mengimpor daftar kontak dari berkas CSV maupun lembar “Sheet1” pada berkas Excel (.xlsx) ke dalam grup kontak tertentu. Kolom tambahan di luar bidang standar dapat dimanfaatkan sebagai variabel bernama untuk menyesuaikan isi pesan massal bagi setiap penerima.

### Kriteria penerimaan

- AC-05A. Sebelum menyimpan hasil impor, operator dapat meninjau pratinjau kolom dan baris serta menentukan cara menangani kontak ganda, sedangkan lembar kerja lain selain “Sheet1” pada berkas Excel diabaikan oleh sistem.
- AC-05B. Apabila kolom “Cabang” memuat nilai yang berbeda bagi dua pelanggan, sistem menyisipkan nama cabang masing-masing ke dalam pesan mereka. Perubahan data kontak setelah server menyimpan antrean tidak mengubah nilai variabel yang telah disalin ke dalam kampanye tersebut.
- AC-05C. Apabila kolom nama penerima kosong sementara operator telah menentukan sapaan pengganti, sistem otomatis menggunakan sapaan pengganti tersebut saat menyusun pesan.

Rujukan BR-05 · FR-10, FR-34 · TC-MSG-03, TC-CONTACT-IMPORT-01, TC-MSG-05

## PR-06 Penyuntingan templat dan lampiran

Operator dapat memakai ulang templat pengumuman yang sudah tersimpan sekaligus memperbarui isi pesan maupun berkas lampirannya. Setiap perubahan yang disimpan langsung berlaku pada templat terpilih di seluruh alur penggunaan.

### Kriteria penerimaan

- AC-06A. Ketika operator membuka menu penyuntingan templat, formulir menampilkan seluruh nilai yang tersimpan sebelumnya, dan penyimpanan perubahan langsung memperbarui templat yang sama tanpa membuat salinan ganda.
- AC-06B. Apabila operator memilih berkas lampiran pengganti lalu membatalkan penyuntingan, sistem mempertahankan isi templat serta lampiran semula agar tetap dapat digunakan.
- AC-06C. Sistem menolak permintaan pengubahan templat dari akun yang tidak berwenang, dan apabila data yang dimasukkan tidak valid, sistem mempertahankan versi terakhir yang tersimpan.

Rujukan BR-06 · FR-21, FR-48 · TC-MEDIA-01, TC-MEDIA-02, TC-TEMPLATE-01

## PR-07 Balasan otomatis per perangkat

Operator menetapkan alur chatbot secara khusus untuk setiap perangkat yang terhubung. Saat pelanggan mengirimkan pertanyaan, sistem mencocokkan pesan masuk hanya dengan alur yang aktif pada perangkat penerima tersebut.

### Kriteria penerimaan

- AC-07A. Apabila operator hanya mengaktifkan alur informasi jam buka pada perangkat pertama, pertanyaan yang masuk ke perangkat kedua tidak akan memicu alur milik perangkat pertama tersebut.
- AC-07B. Apabila sebuah pemicu alur menghasilkan dua pesan balasan dan salah satunya gagal dikirim, sistem mencatat metrik secara terpisah berupa satu kali pemicu, satu pengiriman berhasil, dan satu pengiriman gagal.
- AC-07C. Operator dapat memantau perkembangan proses impor maupun ekspor alur chatbot, dan saat membuka daftar alur, sistem cukup memuat ringkasan setiap alur tanpa perlu mengunduh seluruh isi percakapannya sekaligus.

Rujukan BR-07 · FR-06, FR-22, FR-26 · TC-REPLY-01, TC-FLOW-03, TC-FLOW-05

## Ruang lingkup dan rencana pengujian

Keberhasilan pemrosesan antrean bergantung pada ketersediaan layanan server, sesi perangkat, dan koneksi jaringan, sementara pemisahan data antarakun harus selalu terjaga. Seluruh skenario pengujian di bawah ini dijalankan menggunakan akun dan kontak sintetis, sedangkan simulator pada situs portofolio tidak mengirimkan pesan apa pun ke WhatsApp.

### Skenario pengujian

- Tim menjalankan sebuah kampanye uji dengan hasil pengiriman campuran, lalu menjumlahkan pesan yang mengantre, dilewati, gagal dikirim, dan berhasil dikirim agar cocok dengan total penerima sambil memeriksa konfirmasi penerimaan perangkat secara terpisah.
- Tim menguji tiga kondisi batas secara terpisah, yakni menutup dasbor saat pengiriman berjalan, memutus koneksi perangkat pengirim, dan mencoba membuka laporan memakai akun tanpa izin, lalu memeriksa dampaknya pada antrean, laporan, dan data yang tersimpan.
- Tim meninjau seluruh temuan bersama operator dan administrator, kemudian mencatat setiap pengiriman setelah permintaan berhenti berlangganan atau akses tanpa izin sebagai cacat kritis yang wajib diselesaikan.

### Batas pengujian

Kriteria penerimaan ini tidak mencakup penjadwalan pesan berbasis jam tertentu, pembayaran mandiri, maupun eksperimen pencarian berbasis AI. Kode FR dan TC mengikuti spesifikasi serta matriks pengujian WA-Bot pada bagian 2.1 dan 2.2, sedangkan kode PR dan AC hanya berlaku untuk edisi portofolio ini. Seluruh contoh kriteria di atas mendefinisikan hasil yang diharapkan dan belum menyatakan bahwa seluruh pengujian penerimaan telah lulus.
