# Atlas Sehat

**Jelajahi pengetahuan. Bangun kebiasaan sehat.**

Atlas Sehat adalah website e-book interaktif statis untuk edukasi dasar diet sehat, *fat loss*, pengelolaan berat badan, nutrisi, dan kebiasaan hidup sehat. Seluruh materi bersumber dari [`panduan-lengkap-diet-sehat-fat-loss.md`](./panduan-lengkap-diet-sehat-fat-loss.md).

> **Catatan Edukasi:** Materi ini bersifat edukasi umum untuk orang dewasa sehat. Tidak menggantikan saran dokter atau ahli gizi.

---

## Fitur Utama

- **Beranda (`index.html`):** Pengenalan Atlas Sehat, ilustrasi piring gizi seimbang, dan ringkasan 11 bab.
- **Jelajahi Atlas (`pages/jelajahi.html`):** Peta topik pengetahuan yang mengelompokkan 11 bab ke dalam 4 wilayah bacaan.
- **Ruang Baca (`pages/baca.html`):** Seluruh 11 bab utama dan Daftar Pustaka dengan Daftar Isi (*sticky* di desktop, panel lipat di ponsel), pembungkus tabel responsif, penanda bab selesai, serta navigasi antarbab.
- **Infografik (`pages/infografik.html`):** 8 visual ringkas konsep inti dari e-book dengan penjelasan teks dan detail buka/tutup yang aksesibel.
- **Progres Membaca (`pages/progres.html`):** Pelacakan progres 11 bab utama menggunakan `localStorage` pada browser pengguna (tanpa akun atau backend), lengkap dengan tombol atur ulang progres.

---

## Struktur Proyek

```text
interactive_e-book/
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
│   ├── chapters-data.js
│   ├── navigation.js
│   ├── reading-progress.js
│   └── infographic.js
├── assets/
│   ├── images/
│   ├── illustrations/
│   └── icons/
├── PRD.md
├── DESAIN.md
├── panduan-lengkap-diet-sehat-fat-loss.md
└── README.md
```

---

## Menjalankan Secara Lokal

Karena proyek ini menggunakan HTML, CSS, dan JavaScript vanilla tanpa proses *build*:

1. Buka langsung `index.html` di browser, **atau**
2. Jalankan server statis sederhana dari folder proyek, misalnya:
   ```bash
   npx serve .
   ```
   atau menggunakan ekstensi *Live Server* di editor Anda.

---

## Deployment ke Vercel

1. Unggah seluruh isi folder proyek ke repository GitHub.
2. Buka dashboard Vercel dan pilih **Add New Project**, lalu impor repository tersebut.
3. Gunakan pengaturan berikut:
   - **Framework Preset:** `Other`
   - **Build Command:** *(kosongkan)*
   - **Output Directory:** `.`
   - **Entry point:** `index.html`
4. Klik **Deploy**.
5. Setelah aktif, uji seluruh tautan navigasi, anchor bab/subbab, tampilan mobile & desktop, infografik, serta penyimpanan progres `localStorage` pada URL publik.
