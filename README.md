# Kopi Ruang

Kopi Ruang adalah proyek konsep situs web untuk kafe dan patiseri fiktif. Situs ini dibuat sebagai proyek portofolio untuk menunjukkan pendekatan editorial dalam merancang landing page bisnis F&B: hangat, tenang, dan terasa seperti kafe sungguhan tanpa mengarang data yang bisa disangka milik bisnis nyata.

> Kopi Ruang adalah proyek konsep fiktif. Alamat, jam buka, kontak, menu, dan harga di situs ini hanyalah contoh dan bukan layanan nyata.

## Fitur

- **Beranda** — hero pembuka, sorotan menu, galeri cuplikan, dan ajakan reservasi.
- **Cerita** — halaman editorial panjang yang menjelaskan ide, bahan, proses memanggang, dan suasana ruang.
- **Menu** — daftar kopi, non-kopi, dan pastry dengan filter kategori. Harga sengaja tidak dicantumkan untuk mendorong kunjungan langsung.
- **Galeri** — kisi foto ruang, minuman, dan pastry dengan filter dan lightbox.
- **Kontak** — informasi kunjungan, kartu reservasi, bagian "Sebelum datang", dan FAQ.
- **Pratinjau reservasi** — formulir modal yang memvalidasi input di browser dan hanya menampilkan pratinjau tanpa mengirim data ke mana pun.
- **Responsif** — tata letak diuji dari lebar 390px hingga desktop tanpa overflow horizontal.
- **Aksesibilitas** — navigasi keyboard, atribut ARIA, tautan "Loncat ke konten utama", dan dukungan `prefers-reduced-motion`.

## Teknologi

- [React 19](https://react.dev/) + TypeScript
- [Vite 7](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://motion.dev/)
- [React Router 7](https://reactrouter.com/)
- Font: Fraunces (display) dan DM Sans (body) dari Google Fonts

## Menjalankan di lokal

Pastikan Node.js 20 atau lebih baru sudah terpasang.

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Perintah lain:

```bash
npm run build     # cek TypeScript lalu build produksi ke dist/
npm run preview   # pratinjau hasil build
```

## Struktur proyek

```text
public/
  gallery/        foto ruang, minuman, dan suasana
  products/       foto menu
  story/          foto proses memanggang
src/
  components/     Header, Hero, SignatureMenu, GalleryLightbox, ReservationModal
  data/           data navigasi, menu, galeri, info kunjungan, disclaimer
  pages/          MenuPage, GalleryPage, StoryPage, ContactPage
  App.tsx         beranda, route, footer, state reservasi
  index.css       token desain dan gaya global
```

## Rute

| Path | Halaman |
|---|---|
| `/` | Beranda |
| `/menu` | Menu |
| `/story` | Cerita |
| `/gallery` | Galeri |
| `/contact` | Kontak |

## Catatan konten fiktif

- Alamat, jam buka, email, dan nomor telepon adalah contoh berlabel fiktif.
- Peta lokasi sengaja tidak ditampilkan karena lokasinya tidak nyata.
- Harga menu tidak dicantumkan.
- Formulir reservasi tidak terhubung ke server mana pun.

## Deployment

Situs ini adalah single-page app dengan banyak rute. Saat deploy ke Vercel, tambahkan `vercel.json` berisi rewrite semua path ke `/index.html` agar refresh langsung di `/menu`, `/story`, `/gallery`, atau `/contact` tidak menghasilkan 404.

## Lisensi

Proyek portofolio pribadi. Seluruh gambar dan konten adalah contoh untuk keperluan demonstrasi desain.
