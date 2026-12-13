# DESAIN — ATLAS SEHAT

**Nama produk:** Atlas Sehat  
**Arah visual:** The Wellness Atlas  
**Karakter:** Editorial, eksploratif, natural, modern, dan edukatif  
**Bahasa antarmuka:** Bahasa Indonesia  
**Dokumen kebutuhan:** [`PRD.md`](./PRD.md)

Dokumen ini adalah pedoman visual dan interaksi untuk membangun Atlas Sehat. Gemini harus mengikuti aturan di sini secara konsisten pada seluruh halaman.

---

## 1. Tujuan Desain

Atlas Sehat harus terasa seperti **atlas pengetahuan kesehatan modern** yang mengajak pengunjung menjelajahi topik, membaca penjelasan, dan memahami informasi melalui ilustrasi serta infografik.

Website tidak boleh terlihat seperti:

- Template blog generik.
- Dashboard admin atau aplikasi analitik.
- PDF yang hanya ditempel ke halaman web.
- Toko produk kesehatan.
- Situs klinik yang terlalu formal atau penuh elemen medis.

Pengalaman yang diinginkan:

1. Pengunjung merasa sedang menjelajahi kumpulan pengetahuan yang terorganisasi.
2. Struktur halaman mudah dipahami tanpa instruksi panjang.
3. Materi panjang tetap nyaman dibaca.
4. Ilustrasi dan infografik memperjelas isi, bukan sekadar dekorasi.
5. Interaksi ringan dan tidak mengalihkan perhatian dari konten.

## 2. Arah Kreatif

### 2.1 Konsep utama: The Wellness Atlas

Gunakan bahasa visual atlas modern:

- Peta topik atau jaringan pengetahuan sebagai cara menjelajahi isi.
- Penanda nomor bab seperti `01`, `02`, `03`.
- Garis penghubung, titik lokasi, label, legenda, dan anotasi sederhana.
- Ilustrasi makanan, bahan pangan, aktivitas, dan kebiasaan sehat.
- Komposisi editorial dengan judul besar dan ruang kosong yang cukup.
- Kartu topik yang memiliki karakter visual, bukan kumpulan kotak identik.

**Penting:** peta atlas adalah metafora visual untuk pengetahuan. Jangan menggunakan peta geografis dunia atau peta lokasi yang tidak relevan.

### 2.2 Kesan yang harus dibangun

- Ramah untuk pemula.
- Terpercaya dan tenang.
- Tidak menghakimi bentuk tubuh atau kebiasaan makan.
- Tidak menjanjikan hasil penurunan berat badan.
- Tidak terasa kekanak-kanakan.
- Tidak terlalu ramai.

## 3. Sistem Warna

Gunakan warna berikut sebagai token utama. Jangan menambahkan palet baru tanpa alasan dan jangan mengganti warna utama secara acak.

| Token | Nilai | Fungsi |
|---|---|---|
| `--color-forest` | `#294333` | Warna utama, heading tertentu, tombol utama, navigasi aktif. |
| `--color-cream` | `#EDEBDD` | Latar utama halaman dan area editorial. |
| `--color-sage` | `#D9DFC7` | Panel informasi, kartu topik, dan area visual sekunder. |
| `--color-sand` | `#D7A66B` | Aksen hangat, nomor bab, dan penanda. |
| `--color-coral` | `#D87961` | Aksen peringatan ringan atau sorotan yang terbatas. |
| `--color-ink` | `#26352D` | Warna teks utama. |
| `--color-muted` | `#687267` | Teks sekunder. |
| `--color-paper` | `#F7F5EC` | Permukaan kartu atau area baca bila perlu kontras dengan latar. |
| `--color-line` | `#D5D5C7` | Garis pembatas dan border. |

Contoh token CSS:

```css
:root {
  --color-forest: #294333;
  --color-cream: #EDEBDD;
  --color-sage: #D9DFC7;
  --color-sand: #D7A66B;
  --color-coral: #D87961;
  --color-ink: #26352D;
  --color-muted: #687267;
  --color-paper: #F7F5EC;
  --color-line: #D5D5C7;
}
```

### 3.1 Aturan penggunaan warna

- Gunakan krem sebagai latar dominan.
- Gunakan hijau hutan untuk identitas dan tindakan utama.
- Gunakan sage untuk mengelompokkan informasi.
- Gunakan sand untuk penomoran atau aksen hangat.
- Gunakan coral secukupnya; jangan menjadikannya warna utama.
- Pastikan teks memiliki kontras yang cukup terhadap latar.
- Jangan menyampaikan status hanya melalui warna. Tambahkan label atau ikon.

## 4. Tipografi

### 4.1 Font

- **Fraunces:** judul utama, judul bab, kutipan pendek, dan heading editorial.
- **DM Sans:** paragraf, navigasi, tombol, label, tabel, dan keterangan.

Gunakan fallback agar website tetap terbaca jika Google Fonts gagal dimuat:

```css
:root {
  --font-heading: "Fraunces", Georgia, serif;
  --font-body: "DM Sans", Arial, sans-serif;
}
```

### 4.2 Hirarki tipografi

| Elemen | Gaya |
|---|---|
| H1 beranda | Besar, Fraunces, tegas, maksimal 2–3 baris pada desktop. |
| H1 halaman/bab | Fraunces, jelas, tidak terlalu dekoratif. |
| H2 | Fraunces atau DM Sans semibold sesuai konteks. |
| H3 | DM Sans semibold. |
| Isi paragraf | DM Sans, nyaman dibaca, line-height sekitar 1.65–1.8. |
| Label/metadata | DM Sans, ukuran kecil tetapi tetap terbaca. |
| Nomor bab | DM Sans semibold atau Fraunces, digunakan sebagai elemen identitas. |

Hindari paragraf dengan lebar penuh layar desktop. Batasi lebar kolom teks utama sekitar 65–75 karakter per baris bila memungkinkan.

## 5. Grid, Spasi, dan Bentuk

### 5.1 Layout dasar

- Lebar konten maksimum: sekitar 1200 px.
- Area utama harus memiliki ruang kosong yang cukup.
- Gunakan grid fleksibel, bukan posisi elemen yang dipatok dengan angka tetap.
- Jarak antarseksi harus konsisten.
- Gunakan border tipis dan radius sedang.
- Jangan membungkus setiap paragraf di dalam kartu.

### 5.2 Sistem spasi

Gunakan kelipatan dasar 4 atau 8 px:

- 4 px: jarak elemen kecil.
- 8 px: jarak label dan ikon.
- 12–16 px: jarak dalam komponen ringkas.
- 24 px: jarak antarkomponen.
- 32–40 px: jarak antarseksi.
- 56–80 px: ruang antarbagian utama pada desktop.

### 5.3 Radius dan garis

- Radius tombol: pill atau radius sedang, pilih satu gaya dan konsisten.
- Radius kartu: sekitar 12–18 px.
- Border: tipis dan lembut menggunakan warna garis.
- Bayangan: sangat ringan atau tidak digunakan. Hindari bayangan gelap dan efek kaca/glassmorphism.

## 6. Identitas dan Navigasi

### 6.1 Logo teks

Gunakan wordmark sederhana:

**ATLAS SEHAT**

Logo dapat memakai Fraunces atau kombinasi teks tebal dan nomor edisi kecil. Jangan membuat logo kompleks yang memerlukan gambar eksternal.

### 6.2 Navigasi desktop

- Letakkan logo di kiri.
- Letakkan menu utama di kanan atau bagian tengah.
- Gunakan latar transparan/krem dan garis bawah tipis bila perlu.
- Tampilkan status aktif dengan warna hijau hutan, garis, atau penanda kecil.
- Navigasi boleh sticky, tetapi tidak boleh menutupi heading saat pengguna membuka anchor bab.

Menu:

1. Beranda
2. Jelajahi Atlas
3. Ruang Baca
4. Infografik
5. Progres

### 6.3 Navigasi mobile

- Gunakan menu ringkas yang mudah dibuka dan ditutup.
- Tombol menu harus memiliki label aksesibel.
- Setelah tautan dipilih, menu harus menutup.
- Hindari menu yang mengambil seluruh layar tanpa kebutuhan.

## 7. Desain Setiap Halaman

## 7.1 Beranda

### Tujuan

Memperkenalkan Atlas Sehat dan mengarahkan pengguna mulai menjelajah.

### Susunan

1. Header dan navigasi.
2. Area pembuka (hero) dengan label kecil seperti `PANDUAN INTERAKTIF HIDUP SEHAT`.
3. Judul besar yang jelas.
4. Deskripsi singkat dalam Bahasa Indonesia.
5. Tombol utama `Mulai menjelajah`.
6. Ilustrasi utama bertema nutrisi atau kehidupan sehat.
7. Ringkasan topik/bab yang tersedia.
8. Catatan edukasi/disclaimer.

### Arahan visual

- Gunakan komposisi editorial asimetris yang tetap seimbang.
- Hero dapat memadukan teks dan ilustrasi besar.
- Gunakan latar krem dan aksen sage.
- Jangan memenuhi hero dengan terlalu banyak tombol.
- Hindari angka statistik besar yang tidak diperlukan.

## 7.2 Jelajahi Atlas

### Tujuan

Menjadi halaman penjelajahan topik.

### Susunan

1. Judul `Jelajahi Atlas` dan pengantar singkat.
2. Peta pengetahuan atau jaringan topik.
3. Penanda bernomor untuk setiap bab.
4. Deskripsi singkat di setiap topik.
5. Tautan yang membawa pengguna ke bab terkait di Ruang Baca.

### Arahan visual

- Buat peta topik menggunakan SVG, CSS, atau layout HTML; jangan bergantung pada gambar raster yang berisi teks kecil.
- Gunakan garis penghubung, titik, label, dan nomor bab.
- Pada desktop, peta dapat memakai layout lebar.
- Pada ponsel, ubah menjadi daftar vertikal atau susunan kartu yang tetap menampilkan urutan topik.
- Pastikan semua topik dapat dijangkau dengan keyboard.
- Jangan menggunakan animasi yang membuat posisi topik terus bergerak.

### Topik atlas

Tampilkan 11 bab utama sesuai urutan e-book:

1. Pendahuluan: Memahami Diet & Gaya Hidup Sehat.
2. Prinsip Dasar Fat Loss & Diet Sehat.
3. Penyebab Kelebihan Berat Badan.
4. Cara Diet yang Efektif & Langkah Praktis.
5. Selain Pola Makan: Latihan, NEAT, Tidur & Stres.
6. Tracking Progress yang Benar.
7. Faktor Kegagalan Diet & Kesalahan Umum.
8. Mempertahankan Hasil (Weight Loss Maintenance).
9. Meal Planning & Membaca Label Gizi.
10. Mitos vs Fakta.
11. Rangkuman & Rekomendasi.

Daftar pustaka dapat dicapai dari bagian akhir Ruang Baca.

## 7.3 Ruang Baca

### Tujuan

Menyajikan e-book sebagai bacaan digital yang nyaman.

### Susunan desktop

- Header navigasi di bagian atas.
- Daftar isi di kolom kiri.
- Konten utama di tengah.
- Kolom kanan opsional untuk catatan, istilah, atau sorotan yang memang berasal dari konten.
- Indikator progres bab atau bacaan di bagian atas konten.
- Navigasi bab sebelumnya/berikutnya di akhir bab.

### Susunan mobile

- Konten menjadi satu kolom.
- Daftar isi menjadi tombol/panel lipat.
- Kolom kanan dipindahkan menjadi blok di dalam alur bacaan.
- Tabel dapat digulir horizontal di dalam pembungkusnya.
- Tombol sebelumnya/berikutnya ditampilkan dengan ukuran sentuh yang memadai.

### Gaya konten

- Gunakan heading yang jelas dan sesuai hierarki.
- Paragraf tidak terlalu lebar.
- Daftar dan tabel mengikuti struktur sumber.
- Kutipan atau catatan sumber ditampilkan sebagai callout sederhana.
- Istilah penting dapat diberi penekanan, tetapi jangan menebalkan terlalu banyak teks.
- Jangan mengubah urutan atau isi bab tanpa persetujuan.

### Komponen bacaan

**Kotak catatan:** untuk penjelasan tambahan atau hal yang perlu diingat.  
**Kotak perhatian:** untuk disclaimer dan informasi keselamatan yang memang terdapat di sumber.  
**Tabel:** pertahankan header, satuan, dan isi.  
**Daftar isi:** memiliki anchor yang sesuai dengan heading.  
**Penanda bab selesai:** tombol sederhana dengan status yang jelas.

## 7.4 Infografik

### Tujuan

Membuat konsep penting lebih mudah dipahami secara visual.

### Tampilan

- Gunakan satu ide utama untuk setiap infografik.
- Beri judul dan satu kalimat pengantar.
- Gunakan ilustrasi, bentuk, garis, angka, dan label yang jelas.
- Berikan penjelasan teks di bawah atau di samping visual.
- Bila ada elemen yang dapat diklik, berikan petunjuk bahwa elemen tersebut interaktif.

### Infografik prioritas

1. Empat prinsip diet sehat: kecukupan, keseimbangan, moderasi, keberagaman.
2. Rumus IMT dan contoh dari e-book.
3. Pedoman Isi Piringku.
4. Prioritas makronutrien.
5. Faktor yang berhubungan dengan kelebihan berat badan.
6. Indikator tracking progress.
7. Strategi mempertahankan hasil.
8. Cara membaca label Informasi Nilai Gizi.

### Aturan akurasi visual

- Semua angka harus berasal dari file e-book.
- Jangan membuat diagram yang menyiratkan hubungan sebab-akibat jika sumber hanya menyebut hubungan atau faktor.
- Jangan membuat skala atau ilustrasi ukuran yang mengubah makna angka.
- Contoh label gizi harus diberi keterangan bahwa itu contoh ilustratif, bukan label produk resmi.
- Setiap infografik harus memiliki penjelasan teks agar informasinya tidak hanya bergantung pada gambar.

## 7.5 Progres Membaca

### Tujuan

Membantu pengguna melihat bab yang sudah diselesaikan.

### Susunan

- Judul `Progres Membaca`.
- Angka persentase atau diagram lingkaran sederhana.
- Daftar 11 bab dengan status selesai/belum selesai.
- Tombol untuk membuka bab yang belum selesai.
- Tombol `Atur ulang progres` dengan konfirmasi.
- Catatan bahwa progres disimpan di browser/perangkat yang sama.

### Arahan visual

- Gunakan diagram progres sederhana, jangan membuat dashboard yang padat.
- Hindari skor, peringkat, atau penilaian terhadap kesehatan pengguna.
- Status selesai harus memiliki teks atau ikon, bukan warna saja.

## 8. Infografik dan Bahasa Visual

### 8.1 Gaya ilustrasi

Utamakan:

- Ilustrasi editorial sederhana.
- Bentuk organik dan garis yang lembut.
- Ilustrasi makanan lokal yang relevan dengan contoh e-book: nasi, ikan, telur, tempe, tahu, sayur, buah, dan bahan pangan sehari-hari.
- Diagram sederhana dengan bentuk datar.
- SVG untuk ikon atau diagram yang perlu tajam pada semua ukuran.

Hindari:

- Foto stok generik di setiap bagian.
- Ilustrasi anatomi yang menyeramkan atau terlalu klinis.
- Foto tubuh sebelum/sesudah.
- Visual yang mempermalukan atau menghakimi berat badan.
- Ikon daun sebagai dekorasi yang diulang di semua bagian.

### 8.2 Jika AI tidak dapat menghasilkan aset gambar

Jangan menghentikan pengerjaan. Gunakan alternatif berikut:

1. SVG sederhana yang dibuat di dalam proyek.
2. Bentuk CSS dan ilustrasi geometris.
3. Placeholder ilustrasi dengan komposisi yang sudah dirancang.
4. Emoji hanya untuk prototipe sementara, bukan sebagai gaya visual final utama.

Jangan menggunakan URL gambar acak atau hotlink yang belum diperiksa. Semua aset yang dipakai harus memiliki sumber dan lisensi yang sesuai.

## 9. Komponen UI dan Aturan Gaya

### Tombol utama

- Latar hijau hutan.
- Teks terang dengan kontras yang baik.
- Label menggunakan kata kerja yang jelas, misalnya `Mulai menjelajah` atau `Lanjut membaca`.
- Hover/focus memberi perubahan halus.

### Tombol sekunder

- Latar transparan atau warna kertas.
- Border tipis.
- Tidak bersaing secara visual dengan tombol utama.

### Kartu topik atlas

- Nomor bab terlihat.
- Judul dan deskripsi singkat.
- Aksen ilustrasi atau bentuk sederhana.
- Seluruh kartu dapat diklik jika memang berfungsi sebagai tautan.
- State hover dan focus jelas.

### Progress bar

- Warna dasar lembut.
- Isi hijau hutan.
- Tampilkan angka atau teks persentase.
- Perubahan progres berjalan halus tanpa animasi panjang.

### Accordion atau detail interaktif

- Gunakan hanya untuk keterangan tambahan.
- Berikan indikator buka/tutup.
- Pastikan dapat digunakan dengan keyboard.
- Jangan menyembunyikan informasi kesehatan penting di balik interaksi yang tidak jelas.

### Tabel

- Header jelas.
- Garis pembatas ringan.
- Padding sel cukup.
- Pada mobile, gunakan pembungkus `overflow-x: auto` jika tabel terlalu lebar.

## 10. Animasi dan Interaksi

Interaktivitas proyek sengaja dibuat ringan.

### Animasi yang diperbolehkan

- Fade-in atau sedikit pergeseran saat bagian baru muncul.
- Transisi warna tombol ketika hover/focus.
- Perubahan indikator progres.
- Buka/tutup menu dan detail infografik.
- Transisi navigasi yang sederhana.

### Durasi yang disarankan

- Hover/focus: 120–180 ms.
- Menu/accordion: 160–220 ms.
- Transisi elemen/halaman: 180–260 ms.

### Hindari

- Parallax berat.
- Animasi yang berjalan terus-menerus.
- Scroll-jacking.
- Kursor kustom yang mengganggu.
- Animasi memantul atau berputar tanpa fungsi.
- Perpindahan layout saat gambar dimuat.

Hormati `prefers-reduced-motion: reduce`. Jika pengguna memilih pengurangan gerakan, nonaktifkan atau sederhanakan animasi non-esensial.

## 11. Responsivitas

Gunakan pendekatan mobile-first dan breakpoint yang dapat disesuaikan dengan kebutuhan layout.

Rekomendasi breakpoint awal:

```css
/* Ponsel kecil hingga ponsel besar: default */

@media (min-width: 600px) {
  /* Tablet kecil */
}

@media (min-width: 768px) {
  /* Tablet / layout dua kolom */
}

@media (min-width: 1024px) {
  /* Desktop / layout editorial penuh */
}
```

Aturan penting:

- Jangan menetapkan lebar konten dengan pixel tetap yang menyebabkan overflow.
- Gunakan `max-width`, persentase, Grid, dan Flexbox.
- Ukuran teks harus tetap nyaman dibaca pada ponsel.
- Area klik/tap harus cukup besar.
- Gambar harus memiliki `max-width: 100%` dan tinggi proporsional.
- Uji peta atlas dan tabel secara khusus pada layar sempit.

## 12. Aksesibilitas

- Gunakan HTML semantik (`header`, `nav`, `main`, `article`, `section`, `footer`).
- Sediakan fokus keyboard yang terlihat.
- Tombol harus berupa elemen `<button>` dan navigasi harus berupa `<a>`.
- Berikan nama/label yang jelas pada tombol ikon.
- Gunakan alt text deskriptif pada gambar bermakna.
- Elemen dekoratif harus diabaikan oleh pembaca layar jika sesuai.
- Pastikan kontras warna teks cukup.
- Jangan mengandalkan warna saja untuk menunjukkan status atau kategori.
- Pastikan animasi menghormati pengaturan reduced motion.

## 13. Aturan Penulisan Konten di Antarmuka

- Gunakan Bahasa Indonesia yang sederhana, jelas, dan tidak menggurui.
- Pertahankan istilah ilmiah penting dari sumber; jelaskan istilah saat pertama kali muncul bila sumber menyediakan penjelasan.
- Gunakan label navigasi yang pendek dan mudah dimengerti.
- Jangan mengubah klaim kesehatan, angka, satuan, dan makna konten sumber.
- Jangan menggunakan kalimat yang menjanjikan hasil tertentu.
- Jangan membuat bahasa yang menyalahkan pembaca karena berat badan atau pilihan makan.
- Pertahankan disclaimer edukasi pada halaman yang relevan.

## 14. Konsistensi Visual Antarhalaman

Semua halaman harus memakai:

- Wordmark dan header yang sama.
- Palet warna dan tipografi yang sama.
- Gaya tombol yang sama.
- Radius, border, dan sistem spasi yang konsisten.
- Gaya ilustrasi yang seragam.
- Pola navigasi yang sama.
- Footer dengan identitas Atlas Sehat dan catatan edukasi.

Jangan membuat setiap halaman seolah berasal dari template website yang berbeda.

## 15. Checklist Desain Sebelum Menyelesaikan Halaman

- [ ] Warna sesuai design system.
- [ ] Tipografi sesuai hirarki.
- [ ] Judul dan isi mudah dibaca.
- [ ] Layout memiliki ruang kosong yang cukup.
- [ ] Elemen atlas terlihat sebagai identitas, bukan dekorasi acak.
- [ ] Ilustrasi membantu menjelaskan topik.
- [ ] Semua tombol dan tautan memiliki fungsi.
- [ ] Tampilan mobile sudah diperiksa.
- [ ] Fokus keyboard terlihat.
- [ ] Animasi tidak mengganggu dan menghormati reduced motion.
- [ ] Konten kesehatan tidak diubah dari sumber.

## 16. Instruksi Implementasi untuk Gemini Hydrogen

1. Baca `PRD.md` sebelum mengimplementasikan halaman.
2. Gunakan dokumen ini sebagai satu-satunya acuan visual utama proyek.
3. Bangun komponen yang konsisten dan gunakan ulang komponen yang sama pada halaman lain.
4. Buat token CSS di awal, jangan menulis ulang nilai warna secara acak di banyak file.
5. Utamakan layout dan tipografi sebelum menambahkan animasi.
6. Jangan mengganti gaya menjadi dashboard, blog generik, atau template e-commerce.
7. Jangan menambahkan gradient, glassmorphism, bayangan berat, atau dekorasi berlebihan tanpa alasan desain yang jelas.
8. Jangan menggunakan gambar eksternal yang tidak jelas sumber atau lisensinya.
9. Jika aset ilustrasi belum tersedia, buat placeholder SVG/CSS yang rapi dan mudah diganti.
10. Implementasikan satu halaman terlebih dahulu, periksa hasilnya, lalu lanjutkan ke halaman berikutnya.
11. Setelah membuat halaman, bandingkan hasilnya dengan checklist pada dokumen ini.
12. Jika perubahan desain diperlukan, jelaskan alasan dan bagian yang terdampak sebelum mengubah komponen global.

---

**Akhir DESAIN — Atlas Sehat**
