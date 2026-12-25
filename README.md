# BrieLLa Portfolio

Migrasi website portfolio BrieLLa dari HTML/CSS/JavaScript ke React, Vite, dan Tailwind CSS.

## Menjalankan

```bash
npm install
npm run dev
```

## Build produksi

```bash
npm run build
npm run preview
```

## Teknologi

- React 19
- Vite
- Tailwind CSS 4
- JavaScript ES6+

## Isi portfolio

Halaman mempertahankan desain Neo-Brutalism. Foto profil di Hero memakai aset
lokal di `src/assets`, sementara kartu project dan sertifikat tetap berbasis
teks tanpa screenshot. Favicon khusus berada di `public`.
Bagian project dan sertifikat memakai scroll horizontal yang juga mendukung
swipe di perangkat sentuh.

Tautan repository project tidak ditampilkan karena sumber hanya menyediakan
tautan placeholder, bukan URL repository yang spesifik.

Footer hanya menampilkan copyright; tautan sosial berada di bagian kontak,
setelah tombol CV.
