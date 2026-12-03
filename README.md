# VisualHub

**Temukan. Pesan. Kelola.** Marketplace dua sisi yang mempertemukan klien dengan fotografer dan videografer terverifikasi di Jabodetabek, dengan harga paket transparan, pembayaran escrow, dan workspace proyek.

Situs ini adalah prototipe konsep untuk mata kuliah Product and Pricing Management, Fakultas Ekonomi dan Bisnis Universitas Indonesia (Kelompok 3, dosen Karto Adiwijaya). Belum beroperasi.

## Halaman

| File | Isi |
|---|---|
| `index.html` | Landing page: cara kerja, escrow, tiga paket harga, untuk organisasi, untuk kreator, roadmap peluncuran, daftar tunggu, FAQ |
| `app.html` | Prototipe interaktif aplikasi klien (10 layar): splash, beranda, pencarian dengan filter, profil kreator dengan slider before–after, pilih paket dan add-on, checkout escrow, workspace proyek (chat, file & revisi, invoice), riwayat pesanan, notifikasi, profil |
| `insights.html` | Riset dan rencana bisnis: hasil survei, peta positioning, forecast A-T-A-R, proyeksi keuangan tiga tahun, model skor, strategi harga, rencana peluncuran, tim |

Semua halaman tersedia dalam Bahasa Indonesia dan English (tombol ID/EN di header, atau tambahkan `?lang=en` di URL).

## Menjalankan secara lokal

Situs ini HTML/CSS/JS statis tanpa build step.

```bash
python3 -m http.server 8000
# buka http://localhost:8000
```

## Publikasi dengan GitHub Pages

1. Buka **Settings → Pages** di repo ini.
2. Pada "Build and deployment", pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
3. Setelah 1–2 menit situs tersedia di `https://<username>.github.io/visualhub/`.

Bisa juga di-deploy ke Vercel atau Netlify sebagai situs statis tanpa konfigurasi.

## Struktur

```
assets/
  css/  base.css (token & komponen bersama), landing.css, app.css, insights.css
  js/   common.js (bahasa, header, toast, slider before–after)
        scenes.js (ilustrasi SVG untuk portofolio, tanpa gambar eksternal)
        landing.js, app-data.js, app.js, insights.js
  img/  logo-mark.svg, logo-mark-light.svg
```

## Catatan prototipe

- Semua kreator, ulasan, dan pesanan di prototipe adalah data contoh.
- Pembayaran di prototipe adalah simulasi; tidak ada data pembayaran yang dikumpulkan.
- Formulir daftar tunggu belum terhubung ke server; data hanya tersimpan di `localStorage` browser.
- State prototipe tersimpan di `localStorage`; gunakan "Mulai ulang demo" untuk mengatur ulang.
- Coba kode promo `VHBARU`, pilih tanggal Senin–Kamis (hemat 10%), atau ketik nomor WhatsApp di chat workspace untuk melihat aturan harga dan peringatan transaksi di luar platform.

## Tim

Muhammad Syazidan, Zayyan Muhammad L.N, Muhammad Thoriq A, M. Naufal Hidayat.
