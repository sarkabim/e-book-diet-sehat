# PRD — ATLAS SEHAT

**Nama proyek:** Atlas Sehat  
**Jenis produk:** Website e-book interaktif statis  
**Tagline:** Jelajahi pengetahuan. Bangun kebiasaan sehat.  
**Bahasa antarmuka:** Bahasa Indonesia  
**Status dokumen:** Spesifikasi awal untuk pengembangan  
**Dokumen desain terkait:** [`DESAIN.md`](./DESAIN.md)  
**Sumber konten utama:** `panduan-lengkap-diet-sehat-fat-loss.md`

---

## 1. Ringkasan Produk

Atlas Sehat adalah website e-book edukasi tentang diet, fat loss, pengelolaan berat badan, nutrisi, dan kebiasaan hidup sehat. Pengalaman pengguna mengambil inspirasi dari **The Wellness Atlas**: pengunjung seolah menjelajahi atlas pengetahuan, bukan membaca dokumen panjang atau blog biasa.

Website dibuat sebagai **website statis**. Materi disimpan di dalam file proyek, sedangkan interaksi ringan dijalankan di browser menggunakan JavaScript. Website tidak membutuhkan akun pengguna, backend, atau database.

Pengalaman utama yang ingin diberikan:

1. Pengunjung memahami topik yang tersedia melalui halaman beranda dan peta/topik atlas.
2. Pengunjung dapat membuka dan membaca bab dengan navigasi yang jelas.
3. Informasi penting dibantu dengan infografik.
4. Progres membaca dapat disimpan secara lokal di browser.
5. Website nyaman digunakan melalui laptop maupun ponsel.

## 2. Latar Belakang dan Masalah

E-book sumber memiliki materi yang cukup lengkap dan tersusun dalam banyak bab. Jika hanya ditampilkan sebagai teks panjang, pembaca dapat kesulitan menemukan topik, memahami hubungan antarmateri, dan mengetahui bagian yang sudah dibaca.

Atlas Sehat mengatasi masalah tersebut dengan mengubah materi menjadi pengalaman membaca digital yang lebih terarah melalui navigasi topik, tata letak editorial, infografik, dan indikator progres.

## 3. Tujuan Proyek

### 3.1 Tujuan utama

- Mengubah materi e-book Markdown menjadi website edukasi yang mudah dijelajahi.
- Menyajikan materi dengan hierarki visual dan navigasi yang jelas.
- Membantu pembaca memahami konsep melalui infografik yang relevan dengan isi e-book.
- Memberikan pengalaman membaca yang nyaman, konsisten, dan responsif.
- Menyelesaikan proyek menggunakan teknologi sederhana yang dapat dikelola oleh pemula.

### 3.2 Indikator keberhasilan

Proyek dianggap berhasil apabila:

- Semua bab utama e-book tersedia dan dapat dibuka.
- Daftar isi dan navigasi antarbagian bekerja.
- Pembaca dapat mengetahui progres bacaan.
- Progres dapat disimpan dan dipulihkan menggunakan `localStorage` pada browser yang sama.
- Infografik tampil dengan benar dan membantu menjelaskan materi.
- Seluruh halaman utama dapat digunakan pada desktop dan ponsel.
- Website dapat dipublikasikan sebagai website statis melalui Vercel.
- Tidak ada tombol, tautan, atau elemen interaktif yang hanya menjadi hiasan tanpa fungsi.

## 4. Target Pengguna

### 4.1 Pengguna utama

Pembaca pemula yang ingin mempelajari dasar diet sehat, fat loss, pengelolaan berat badan, nutrisi, dan kebiasaan hidup sehat.

### 4.2 Kebutuhan pengguna

- Bahasa yang mudah dipahami.
- Materi terbagi menjadi bab dan subbab.
- Navigasi yang membantu menemukan topik.
- Penjelasan visual untuk konsep yang lebih mudah dipahami melalui gambar.
- Tampilan yang nyaman dibaca dalam waktu cukup lama.
- Penanda progres agar dapat melanjutkan bacaan.

### 4.3 Batasan audiens

E-book sumber menyatakan bahwa materinya merupakan edukasi umum untuk orang dewasa sehat dan tidak menggantikan saran dokter atau ahli gizi. Website harus mempertahankan batasan ini secara terlihat.

## 5. Prinsip Produk

1. **Konten lebih penting daripada dekorasi.** Desain harus membantu pembaca memahami materi.
2. **Sederhana untuk digunakan.** Hindari fitur rumit yang tidak mendukung tujuan utama.
3. **Jelas dan bertanggung jawab.** Jangan membuat klaim kesehatan baru atau mengubah angka pada sumber tanpa proses pemeriksaan terpisah.
4. **Statis tetapi tetap interaktif.** Navigasi, animasi, infografik, dan progres berjalan di sisi browser.
5. **Responsif sejak awal.** Desain desktop dan mobile harus direncanakan bersama, bukan ditambahkan di akhir.
6. **Mudah dipelihara.** Gunakan HTML, CSS, dan JavaScript vanilla tanpa framework yang tidak diperlukan.

## 6. Ruang Lingkup

### 6.1 Fitur dalam lingkup proyek (MVP)

| ID | Fitur | Deskripsi | Prioritas |
|---|---|---|---|
| F-01 | Beranda | Memperkenalkan Atlas Sehat, tujuan e-book, dan tombol mulai menjelajah. | Wajib |
| F-02 | Navigasi utama | Menghubungkan Beranda, Jelajahi Atlas, Ruang Baca, Infografik, dan Progres. | Wajib |
| F-03 | Jelajahi Atlas | Menampilkan daftar/peta topik sebagai pintu masuk ke bab terkait. | Wajib |
| F-04 | Ruang Baca | Menampilkan bab dan subbab dengan daftar isi, tautan bagian, dan navigasi sebelumnya/berikutnya. | Wajib |
| F-05 | Indikator progres | Menunjukkan progres membaca berdasarkan bab yang telah ditandai selesai atau status baca yang disepakati. | Wajib |
| F-06 | Penyimpanan progres | Menyimpan bab selesai dan progres menggunakan `localStorage`. | Wajib |
| F-07 | Infografik | Menyajikan visual ringkas dari konsep yang tersedia di e-book. | Wajib |
| F-08 | Animasi ringan | Transisi navigasi dan kemunculan elemen yang tidak mengganggu membaca. | Wajib |
| F-09 | Tampilan responsif | Layout beradaptasi dengan desktop, tablet, dan ponsel. | Wajib |
| F-10 | Catatan edukasi | Menampilkan disclaimer edukasi dan anjuran berkonsultasi saat relevan. | Wajib |

### 6.2 Tidak termasuk dalam versi awal

Fitur berikut **tidak perlu dibuat** pada MVP:

- Login, registrasi, dan profil pengguna.
- Database atau backend.
- Sinkronisasi progres antarperangkat.
- Panel admin atau CMS.
- Komentar, forum, atau komunitas.
- Sistem notifikasi.
- Meal planner yang menghasilkan rekomendasi personal.
- Kalkulator kalori atau rekomendasi diet individual.
- Kuis, gamifikasi, atau sistem poin yang kompleks.
- Integrasi API eksternal.

Fitur tersebut dapat dipertimbangkan pada versi berikutnya jika memang dibutuhkan.

## 7. Struktur Konten E-Book

Gunakan file `panduan-lengkap-diet-sehat-fat-loss.md` sebagai **sumber utama konten**. Pertahankan judul, urutan, istilah, tabel, angka, contoh, catatan, dan daftar pustaka dari sumber tersebut.

Struktur bab yang harus tersedia:

| Urutan | Bab | Pokok materi |
|---|---|---|
| 1 | Pendahuluan: Memahami Diet & Gaya Hidup Sehat | Pengertian diet, gaya hidup sehat, hubungan pola makan dan aktivitas fisik, empat prinsip diet sehat, dan IMT. |
| 2 | Prinsip Dasar Fat Loss & Diet Sehat | Defisit kalori, prioritas makronutrien, dan Pedoman Isi Piringku. |
| 3 | Penyebab Kelebihan Berat Badan | Faktor pola makan, aktivitas fisik, lingkungan, psikososial, genetik, kondisi kesehatan, dan istirahat. |
| 4 | Cara Diet yang Efektif & Langkah Praktis | Langkah praktis, target realistis, dan contoh menu sehari. |
| 5 | Selain Pola Makan: Latihan, NEAT, Tidur & Stres | Latihan kekuatan, NEAT dan kardio, tidur, dan manajemen stres. |
| 6 | Tracking Progress yang Benar | Cara melihat tren berat badan dan indikator progres lain. |
| 7 | Faktor Kegagalan Diet & Kesalahan Umum | Faktor biologis, perilaku, psikologis, lingkungan, kesalahan umum, dan data penting. |
| 8 | Mempertahankan Hasil (Weight Loss Maintenance) | Pengertian pemeliharaan, penyebab berat naik kembali, strategi pemeliharaan, dan menghadapi kemunduran. |
| 9 | Meal Planning & Membaca Label Gizi | Meal planning sederhana, contoh meal plan 7 hari, dan membaca label informasi nilai gizi. |
| 10 | Mitos vs Fakta | Perbandingan mitos dan fakta seputar diet. |
| 11 | Rangkuman & Rekomendasi | Inti materi, kapan berkonsultasi, rekomendasi sumber, dan penutup. |
| 12 | Daftar Pustaka | Daftar referensi yang tercantum pada e-book sumber. |

### 7.1 Aturan pengolahan konten

- Jangan meringkas atau menghapus bagian penting hanya demi membuat halaman lebih pendek.
- Jangan menambahkan rekomendasi medis, angka target, atau klaim kesehatan yang tidak terdapat pada sumber.
- Jangan mengubah satuan, nilai, rentang angka, kategori IMT, atau isi tabel secara otomatis.
- Pertahankan catatan bahwa contoh menu dan porsi merupakan inspirasi dan perlu disesuaikan dengan kebutuhan.
- Tampilkan disclaimer bahwa materi bersifat edukasi umum untuk orang dewasa sehat dan bukan pengganti saran tenaga kesehatan.
- Daftar pustaka harus tetap tersedia di bagian akhir.
- Bila format sumber perlu disesuaikan ke HTML, ubah format tampilannya saja, bukan makna kontennya.
- Jika ada bagian yang tidak jelas atau tampak perlu diperiksa, tandai untuk ditinjau manusia. Jangan memperbaikinya diam-diam.

### 7.2 Catatan pemeriksaan konten

PRD ini tidak menyatakan bahwa seluruh klaim, angka, atau referensi dalam e-book telah diverifikasi secara independen. Sebelum publikasi, pemilik proyek perlu memeriksa kembali ketepatan sumber, tahun, angka, dan pedoman kesehatan yang digunakan. Gemini tidak boleh mengarang referensi atau menyatakan materi telah diverifikasi jika pemeriksaan belum dilakukan.

## 8. Struktur Halaman dan Navigasi

### 8.1 Peta halaman

```text
Beranda
├── Jelajahi Atlas
│   ├── Bab 1 — Pendahuluan
│   ├── Bab 2 — Prinsip Fat Loss
│   ├── Bab 3 — Penyebab Kelebihan Berat Badan
│   ├── Bab 4 — Langkah Praktis
│   ├── Bab 5 — Aktivitas, Tidur, dan Stres
│   ├── Bab 6 — Tracking Progress
│   ├── Bab 7 — Faktor Kegagalan
│   ├── Bab 8 — Weight Loss Maintenance
│   ├── Bab 9 — Meal Planning dan Label Gizi
│   ├── Bab 10 — Mitos vs Fakta
│   └── Bab 11 — Rangkuman dan Rekomendasi
├── Ruang Baca
│   ├── Daftar isi
│   ├── Isi bab dan subbab
│   └── Navigasi bab sebelumnya/berikutnya
├── Infografik
│   └── Kumpulan visual materi
└── Progres Membaca
    ├── Persentase progres
    └── Daftar bab selesai
```

### 8.2 Navigasi global

Navigasi utama harus konsisten di setiap halaman dan berisi:

- Beranda
- Jelajahi Atlas
- Ruang Baca
- Infografik
- Progres

Pada ponsel, navigasi dapat berubah menjadi menu ringkas. Menu harus tetap mudah dibuka, ditutup, dan digunakan dengan keyboard.

## 9. Kebutuhan Fungsional dan Kriteria Penerimaan

### F-01 — Beranda

**Perilaku:** Menjelaskan Atlas Sehat dan mengarahkan pengunjung ke Jelajahi Atlas atau Ruang Baca.

**Kriteria penerimaan:**
- Judul dan deskripsi terlihat tanpa harus mencari jauh.
- Tombol utama membuka halaman/topik yang benar.
- Ada ringkasan topik atau bab yang tersedia.
- Disclaimer edukasi dapat ditemukan.

### F-02 — Jelajahi Atlas

**Perilaku:** Menampilkan topik/bab sebagai peta pengetahuan atau kumpulan titik/kartu atlas.

**Kriteria penerimaan:**
- Setiap topik memiliki judul dan deskripsi singkat.
- Setiap topik mengarah ke bab yang tepat.
- Urutan bab mengikuti e-book sumber.
- Tidak ada titik/kartu dekoratif yang terlihat dapat diklik tetapi tidak berfungsi.

### F-03 — Ruang Baca

**Perilaku:** Menampilkan isi e-book dalam format bacaan digital.

**Kriteria penerimaan:**
- Daftar isi mengarah ke bab/subbab yang benar.
- Heading memiliki hierarki yang benar (H1, H2, H3).
- Tabel dapat dibaca di layar kecil, misalnya dengan pembungkus yang dapat digulir horizontal.
- Tautan sebelumnya/berikutnya bekerja.
- Pembaca dapat kembali ke daftar isi atau peta atlas.
- Teks tidak terlalu lebar dan memiliki jarak baris yang nyaman.

### F-04 — Progres Membaca

**Perilaku:** Memungkinkan pembaca menandai bab selesai dan melihat progres.

**Kriteria penerimaan:**
- Bab dapat ditandai selesai dan dibatalkan status selesai.
- Persentase dihitung dari jumlah bab utama yang selesai dibanding jumlah bab utama.
- Progres tetap ada setelah halaman dimuat ulang pada browser yang sama.
- Tersedia tindakan untuk mengatur ulang progres, dengan konfirmasi sederhana.
- Jika `localStorage` tidak tersedia, halaman tetap dapat digunakan tanpa menyimpan progres.

**Catatan implementasi:** Gunakan jumlah bab utama yang tetap sebagai dasar persentase. Jangan mencampur jumlah subbab dan bab utama dalam satu perhitungan.

### F-05 — Infografik

**Perilaku:** Menyampaikan konsep dari sumber melalui visual yang mudah dipahami.

**Kriteria penerimaan:**
- Setiap infografik memiliki judul, penjelasan, dan konteks.
- Informasi dalam visual sesuai dengan e-book sumber.
- Label dan keterangan tetap terbaca di ponsel.
- Informasi penting tidak hanya disampaikan melalui warna.
- Jika suatu visual memuat angka, angka tersebut harus sama dengan sumber dan diberi konteks yang sesuai.

### F-06 — Animasi

**Perilaku:** Memberikan transisi sederhana pada navigasi atau elemen visual.

**Kriteria penerimaan:**
- Animasi singkat dan tidak menghalangi pembacaan.
- Tidak ada efek scroll-jacking atau animasi berlebihan.
- Hormati pengaturan `prefers-reduced-motion`.
- Fungsi utama tetap berjalan ketika animasi dinonaktifkan.

## 10. Rekomendasi Infografik

Infografik harus diambil dari konsep yang memang ada dalam e-book. Prioritas awal:

| ID | Topik | Bentuk visual yang disarankan | Sumber materi |
|---|---|---|---|
| I-01 | Empat prinsip diet sehat | Empat panel/kuadran: kecukupan, keseimbangan, moderasi, keberagaman. | Bab 1.4 |
| I-02 | Menghitung IMT | Diagram rumus berat badan ÷ tinggi badan² dan contoh yang tercantum. | Bab 1.5 |
| I-03 | Isi Piringku | Ilustrasi piring dengan kelompok pangan dan pembagian sesuai sumber. | Bab 2.3 |
| I-04 | Prioritas makronutrien | Diagram urutan protein, lemak, dan karbohidrat. | Bab 2.2 |
| I-05 | Faktor yang memengaruhi berat badan | Diagram kelompok faktor yang saling berhubungan. | Bab 3 |
| I-06 | Tracking progress | Kumpulan indikator: tren berat, foto, lingkar pinggang, performa, energi, dan tidur. | Bab 6 |
| I-07 | Siklus pemeliharaan berat badan | Diagram kebiasaan, pemantauan tren, evaluasi, dan penyesuaian kecil. | Bab 8 |
| I-08 | Cara membaca label gizi | Ilustrasi label contoh dengan penunjuk takaran saji, jumlah sajian, energi, zat gizi, natrium, dan %AKG. | Bab 9.3 |

**Penting:** Untuk I-08, gunakan label contoh ilustratif. Jangan membuatnya terlihat sebagai label produk nyata atau data resmi BPOM. Bila angka contoh diperlukan, beri label jelas bahwa angka tersebut hanya contoh buatan untuk menjelaskan cara membaca.

## 11. Kebutuhan Nonfungsional

### 11.1 Responsivitas

- Desktop: gunakan ruang baca yang lebih luas dengan daftar isi di sisi kiri.
- Tablet: kurangi jumlah kolom dan pertahankan navigasi yang jelas.
- Ponsel: gunakan satu kolom; daftar isi dapat menjadi panel lipat.
- Hindari scroll horizontal pada seluruh halaman. Tabel lebar boleh memiliki area gulir tersendiri.

### 11.2 Aksesibilitas

- Gunakan elemen HTML semantik.
- Semua tombol dan tautan harus dapat digunakan dengan keyboard.
- Berikan teks alternatif pada gambar yang bermakna.
- Pastikan kontras teks dan latar belakang cukup.
- Jangan menjadikan warna sebagai satu-satunya pembeda informasi.
- Gunakan label yang jelas untuk kontrol interaktif.

### 11.3 Performa

- Hindari framework dan dependensi besar.
- Kompres gambar dan gunakan ukuran yang sesuai.
- Hindari memuat animasi atau pustaka yang tidak diperlukan.
- Pastikan halaman tetap dapat dibaca jika gambar gagal dimuat.

### 11.4 Kompatibilitas

Uji pada browser desktop modern dan browser ponsel modern. Jangan mengandalkan fitur eksperimental.

### 11.5 Privasi

- Jangan mengumpulkan data pribadi.
- `localStorage` hanya digunakan untuk progres membaca pada perangkat/browser pengguna.
- Jangan mengirim data progres ke server.
- Jelaskan bahwa progres tidak otomatis tersinkron ke perangkat lain.

## 12. Teknologi dan Arsitektur

### 12.1 Teknologi yang digunakan

| Bagian | Teknologi |
|---|---|
| Struktur | HTML5 |
| Tampilan | CSS3 |
| Interaksi | JavaScript vanilla |
| Penyimpanan progres | `localStorage` |
| Ilustrasi sederhana | SVG dan CSS |
| Repository | GitHub |
| Deployment | Vercel |

Jangan menambahkan React, Next.js, database, backend, atau layanan API eksternal pada versi awal.

### 12.2 Struktur folder yang disarankan

```text
atlas-sehat/
├── index.html
├── pages/
│   ├── jelajahi.html
│   ├── baca.html
│   ├── infografik.html
│   └── progres.html
├── css/
│   ├── tokens.css
│   ├── base.css
│   ├── layout.css
│   ├── components.css
│   └── responsive.css
├── js/
│   ├── navigation.js
│   ├── reading-progress.js
│   └── infographic.js
├── assets/
│   ├── images/
│   ├── illustrations/
│   └── icons/
├── PRD.md
├── DESAIN.md
└── README.md
```

Struktur ini merupakan rekomendasi awal. Gemini boleh menyederhanakannya bila ada alasan teknis yang jelas, tetapi harus menjelaskan perubahan sebelum menerapkannya.

### 12.3 Aturan implementasi

- Gunakan tautan relatif agar halaman tetap bekerja pada deployment statis.
- Jangan mengandalkan server-side rendering.
- Jangan menggunakan path lokal komputer pengembang untuk aset.
- Pastikan semua aset berada di dalam folder proyek.
- Gunakan `localStorage` dengan penanganan error sederhana.
- Gunakan satu sumber data yang konsisten untuk jumlah dan daftar bab agar progres tidak salah hitung.

## 13. Deployment

Target deployment adalah Vercel sebagai website statis.

Konfigurasi yang diharapkan untuk struktur tanpa proses build:

- Framework Preset: `Other`.
- Build Command: kosong/tidak diperlukan.
- Output Directory: root proyek (`.`) jika file HTML berada sesuai struktur proyek.
- Entry point: `index.html`.

Setelah deployment, uji semua tautan internal, gambar, file CSS/JS, anchor bab, dan penyimpanan progres melalui URL publik. Jangan menganggap deployment selesai hanya karena halaman beranda berhasil dibuka.

## 14. Tahapan Pengembangan

Kerjakan secara bertahap agar mudah diuji dan tidak menghabiskan kuota AI untuk perubahan besar yang tidak terarah.

### Tahap 1 — Persiapan

- Baca PRD dan DESAIN sampai selesai.
- Periksa file e-book sumber.
- Buat struktur folder.
- Pastikan strategi konten dan navigasi dipahami.

### Tahap 2 — Kerangka dan sistem visual

- Buat navigasi utama.
- Buat token warna, tipografi, tombol, kartu, dan layout dasar.
- Buat kerangka lima halaman utama.
- Uji tampilan desktop dan ponsel.

### Tahap 3 — Konten dan ruang baca

- Pindahkan seluruh bab dan subbab dari Markdown ke tampilan HTML.
- Pertahankan teks, tabel, angka, catatan, dan daftar pustaka.
- Buat daftar isi dan navigasi bab.

### Tahap 4 — Infografik dan interaksi

- Buat infografik prioritas berdasarkan tabel pada Bagian 10.
- Tambahkan interaksi buka/tutup keterangan bila diperlukan.
- Implementasikan progres dan `localStorage`.
- Tambahkan animasi ringan.

### Tahap 5 — Pengujian

- Periksa tautan dan navigasi.
- Periksa kelengkapan konten terhadap file Markdown.
- Uji progres setelah reload.
- Uji tampilan pada ukuran desktop dan ponsel.
- Periksa aksesibilitas dasar dan error JavaScript.

### Tahap 6 — Deployment

- Upload proyek ke GitHub.
- Hubungkan repository ke Vercel.
- Deploy website.
- Uji kembali website melalui URL publik.

## 15. Pengujian dan Definition of Done

Proyek siap dinyatakan selesai apabila seluruh poin berikut terpenuhi:

- [ ] Beranda tampil dengan identitas Atlas Sehat.
- [ ] Navigasi utama bekerja pada desktop dan ponsel.
- [ ] Semua 11 bab dan daftar pustaka tersedia.
- [ ] Daftar isi menuju bab/subbab yang benar.
- [ ] Navigasi bab sebelumnya/berikutnya bekerja.
- [ ] Semua infografik yang direncanakan tampil dan sesuai sumber.
- [ ] Progres membaca dapat disimpan dan dipulihkan setelah reload.
- [ ] Pengaturan ulang progres bekerja dengan konfirmasi.
- [ ] Tampilan responsif dan tidak memiliki scroll horizontal yang tidak perlu.
- [ ] Animasi menghormati `prefers-reduced-motion`.
- [ ] Disclaimer edukasi tampil dengan jelas.
- [ ] Tidak ada tautan, tombol, atau gambar rusak.
- [ ] Tidak ada error JavaScript yang mengganggu fungsi utama.
- [ ] Konten telah dibandingkan kembali dengan file e-book sumber.
- [ ] Website dapat diakses melalui URL Vercel.

## 16. Instruksi Khusus untuk Gemini Hydrogen

Gunakan bagian ini sebagai aturan kerja AI selama mengembangkan proyek.

1. Baca `PRD.md`, `DESAIN.md`, dan `panduan-lengkap-diet-sehat-fat-loss.md` sebelum menulis kode.
2. Anggap PRD sebagai sumber kebutuhan produk dan DESAIN sebagai sumber aturan visual.
3. Anggap file e-book sebagai sumber kebenaran konten. Jangan mengganti materi dengan pengetahuan umum atau membuat klaim baru.
4. Jangan membuat seluruh website dalam satu langkah. Ikuti tahapan pengembangan pada Bagian 14.
5. Sebelum mengubah banyak file, jelaskan file yang akan dibuat/diubah dan alasannya.
6. Setelah setiap tahap, jalankan atau minta pengujian di browser dan laporkan bagian yang sudah serta belum berfungsi.
7. Jangan menyatakan fitur selesai sebelum benar-benar diuji.
8. Jika ada informasi yang bertentangan atau tidak jelas, hentikan bagian tersebut dan minta keputusan pemilik proyek. Jangan menebak.
9. Utamakan kode sederhana, konsisten, dan mudah dijelaskan kepada pemula.
10. Jangan menambahkan framework, backend, database, login, atau fitur di luar lingkup tanpa persetujuan.

---

**Akhir PRD — Atlas Sehat**
