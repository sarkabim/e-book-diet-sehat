/* ==========================================================================
   Atlas Sehat — Sumber Data Tunggal Daftar Bab
   Menjaga konsistensi jumlah dan urutan 11 bab utama antara Jelajahi Atlas,
   Ruang Baca, dan Progres Membaca (PRD Bagian 12.3 & DESAIN.md Bagian 7.2).
   ========================================================================== */

(function (global) {
  "use strict";

  var CHAPTERS = [
    {
      id: "bab-1",
      number: "01",
      title: "Pendahuluan: Memahami Diet & Gaya Hidup Sehat",
      shortTitle: "Pendahuluan",
      summary: "Pengertian diet, gaya hidup sehat, hubungan pola makan dan aktivitas fisik, empat prinsip diet sehat (WHO), dan IMT.",
      anchor: "bab-1",
      sections: [
        { id: "1-1-pengertian-diet", title: "1.1 Pengertian Diet" },
        { id: "1-2-pengertian-gaya-hidup-sehat", title: "1.2 Pengertian Gaya Hidup Sehat" },
        { id: "1-3-hubungan-pola-makan-dan-aktivitas-fisik", title: "1.3 Hubungan Pola Makan dan Aktivitas Fisik" },
        { id: "1-4-empat-prinsip-diet-sehat-who", title: "1.4 Empat Prinsip Diet Sehat (WHO)" },
        { id: "1-5-mengukur-status-berat-badan-imt", title: "1.5 Mengukur Status Berat Badan (IMT)" }
      ]
    },
    {
      id: "bab-2",
      number: "02",
      title: "Prinsip Dasar Fat Loss & Diet Sehat",
      shortTitle: "Prinsip Fat Loss",
      summary: "Inti ilmiah defisit kalori, prioritas makronutrien, dan Pedoman Isi Piringku (Kemenkes).",
      anchor: "bab-2",
      sections: [
        { id: "2-1-inti-ilmiah-fat-loss", title: "2.1 Inti Ilmiah Fat Loss" },
        { id: "2-2-prioritas-makronutrien", title: "2.2 Prioritas Makronutrien" },
        { id: "2-3-pedoman-isi-piringku-kemenkes", title: "2.3 Pedoman Isi Piringku (Kemenkes)" }
      ]
    },
    {
      id: "bab-3",
      number: "03",
      title: "Penyebab Kelebihan Berat Badan",
      shortTitle: "Penyebab Kelebihan Berat Badan",
      summary: "Faktor pola makan, aktivitas fisik, lingkungan, psikososial, genetik, kondisi kesehatan, dan istirahat.",
      anchor: "bab-3",
      sections: []
    },
    {
      id: "bab-4",
      number: "04",
      title: "Cara Diet yang Efektif & Langkah Praktis",
      shortTitle: "Langkah Praktis",
      summary: "Enam langkah praktis memulai, target realistis, dan contoh menu sehari sebagai inspirasi.",
      anchor: "bab-4",
      sections: [
        { id: "4-1-langkah-praktis-memulai", title: "4.1 Langkah Praktis Memulai" },
        { id: "4-2-target-realistis", title: "4.2 Target Realistis" },
        { id: "4-3-contoh-menu-sehari-inspirasi", title: "4.3 Contoh Menu Sehari (Inspirasi)" }
      ]
    },
    {
      id: "bab-5",
      number: "05",
      title: "Selain Pola Makan: Latihan, NEAT, Tidur & Stres",
      shortTitle: "Aktivitas, Tidur & Stres",
      summary: "Latihan kekuatan, aktivitas harian (NEAT) & cardio, tidur berkualitas, serta manajemen stres.",
      anchor: "bab-5",
      sections: [
        { id: "5-1-latihan-kekuatan", title: "5.1 Latihan Kekuatan (Fondasi Fat Loss Berkualitas)" },
        { id: "5-2-aktivitas-harian-neat-cardio", title: "5.2 Aktivitas Harian (NEAT) & Cardio" },
        { id: "5-3-tidur-berkualitas", title: "5.3 Tidur Berkualitas" },
        { id: "5-4-manajemen-stres", title: "5.4 Manajemen Stres" }
      ]
    },
    {
      id: "bab-6",
      number: "06",
      title: "Tracking Progress yang Benar",
      shortTitle: "Tracking Progress",
      summary: "Cara melihat tren berat badan mingguan dan indikator progres selain angka timbangan.",
      anchor: "bab-6",
      sections: []
    },
    {
      id: "bab-7",
      number: "07",
      title: "Faktor Kegagalan Diet & Kesalahan Umum",
      shortTitle: "Faktor Kegagalan",
      summary: "Faktor biologis, perilaku, psikologis, lingkungan, kesalahan umum yang harus dihindari, dan data penting.",
      anchor: "bab-7",
      sections: [
        { id: "7-1-faktor-kegagalan", title: "7.1 Faktor yang Berkaitan dengan Kegagalan" },
        { id: "7-2-kesalahan-umum", title: "7.2 Kesalahan Umum yang Harus Dihindari" },
        { id: "7-3-data-penting", title: "7.3 Data Penting" }
      ]
    },
    {
      id: "bab-8",
      number: "08",
      title: "Mempertahankan Hasil (Weight Loss Maintenance)",
      shortTitle: "Weight Loss Maintenance",
      summary: "Pengertian pemeliharaan, penyebab berat badan naik kembali, strategi praktis, dan menghadapi kemunduran.",
      anchor: "bab-8",
      sections: [
        { id: "8-1-apa-itu-weight-loss-maintenance", title: "8.1 Apa itu Weight Loss Maintenance?" },
        { id: "8-2-mengapa-berat-naik-kembali", title: "8.2 Mengapa Berat Badan Bisa Naik Kembali?" },
        { id: "8-3-strategi-praktis-pemeliharaan", title: "8.3 Strategi Praktis Pemeliharaan" },
        { id: "8-4-menghadapi-kemunduran", title: "8.4 Menghadapi Kemunduran" }
      ]
    },
    {
      id: "bab-9",
      number: "09",
      title: "Meal Planning & Membaca Label Gizi",
      shortTitle: "Meal Planning & Label Gizi",
      summary: "Meal planning sederhana, contoh meal plan 7 hari, dan cara membaca label informasi nilai gizi.",
      anchor: "bab-9",
      sections: [
        { id: "9-1-meal-planning-sederhana", title: "9.1 Meal Planning Sederhana" },
        { id: "9-2-contoh-meal-plan-7-hari", title: "9.2 Contoh Meal Plan 7 Hari (Inspirasi)" },
        { id: "9-3-cara-membaca-label-gizi", title: "9.3 Cara Membaca Label Informasi Nilai Gizi" }
      ]
    },
    {
      id: "bab-10",
      number: "10",
      title: "Mitos vs Fakta",
      shortTitle: "Mitos vs Fakta",
      summary: "Perbandingan mitos dan fakta seputar diet sehat, nasi, sarapan, lemak, dan kecepatan penurunan berat badan.",
      anchor: "bab-10",
      sections: []
    },
    {
      id: "bab-11",
      number: "11",
      title: "Rangkuman & Rekomendasi",
      shortTitle: "Rangkuman & Rekomendasi",
      summary: "Inti materi yang perlu diingat, kapan harus berkonsultasi, rekomendasi buku & sumber, serta penutup.",
      anchor: "bab-11",
      sections: [
        { id: "11-1-inti-yang-perlu-diingat", title: "11.1 Inti yang Perlu Diingat" },
        { id: "11-2-kapan-harus-berkonsultasi", title: "11.2 Kapan Harus Berkonsultasi?" },
        { id: "11-3-rekomendasi-buku-sumber", title: "11.3 Rekomendasi Buku & Sumber" },
        { id: "11-4-penutup", title: "11.4 Penutup" }
      ]
    }
  ];

  var REFERENCES = {
    id: "daftar-pustaka",
    title: "Daftar Pustaka (Terpilih)",
    anchor: "daftar-pustaka"
  };

  global.ATLAS_DATA = {
    totalChapters: CHAPTERS.length,
    chapters: CHAPTERS,
    references: REFERENCES
  };
})(window);
