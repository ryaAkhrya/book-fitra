# Buku Cerita Interaktif — Proyek Website Romantis

Website buku cerita interaktif bergaya *scrapbook* fisik dengan animasi membalik halaman, tab bab, kartu lipat berisi Mona Lisa yang menangis, pameran foto layar penuh, amplop surat, dan herbarium bunga kering.

## Struktur Proyek

```text
.
├── index.html                  # Shell utama buku & markup aksesibilitas
├── CONTENT_NOTES.md            # Panduan pengisian cerita berbahasa Indonesia untuk pemilik konten
├── README.md                   # Dokumentasi proyek & panduan Claude Code mengisi konten
├── assets/
│   └── story/                  # Foto yang dipakai buku (sudah dipotong & dikompres)
│       └── pameran/            # 17 foto untuk pameran
└── src/
    ├── data/
    │   └── storyContent.js     # Data terpusat seluruh teks, label, foto, dan interaksi
    ├── js/
    │   ├── storyRenderer.js    # Renderer DOM dari storyContent.js dengan fallback aman
    │   ├── storybook.js        # Mesin interaktif buku (flip 3D, tab, discovery)
    │   └── museum.js           # Pameran foto layar penuh (dibuka dari lipatan Chapter II)
    └── styles/
        ├── storybook.css       # Seluruh gaya visual, tekstur kertas, warna, dan animasi
        └── museum.css          # Tampilan galeri pameran
```

## Menjalankan Secara Lokal

Proyek ini murni HTML, CSS, dan JavaScript statis tanpa langkah *build*. Kamu bisa langsung membuka `index.html` di browser, atau menjalankannya lewat server lokal:

```powershell
python -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser.

---

## Mengubah Isi

Semua teks, foto, dan label ada di `src/data/storyContent.js`. Halaman dipecah otomatis sesuai ukuran layar, jadi cukup ubah datanya.

- **Sampul & sampul dalam:** `book.title` (pakai `
` untuk pindah baris), `book.recipientName`, `book.authorName`, `endpaper.date`.
- **Bab:** tiap bab di `chapters` berisi daftar `blocks` (`p`, `chat`, `notif`, `list`, `fold`, `photo`, `envelope`, `quote`, `herbarium`).
  - `photo` dengan `ratio` (lebar / tinggi) tampil utuh tanpa terpotong.
  - `fold` bisa punya `pair` (dua foto sejajar; foto kanan diberi animasi air mata Mona Lisa) dan `museumButtonLabel` (tombol masuk pameran).
- **Prologue:** `map.recipientPhoto` dan `map.authorPhoto` adalah dua foto bulat di ujung jalur peta.
- **Chapter VI:** `note.lines` berisi tulisan di kertas "waiting to be written".
- **Pameran:** `museum.works` berisi daftar foto beserta judul dan medium di plakatnya.

Foto baru sebaiknya dikompres dulu (sisi terpanjang ±1400 px) sebelum ditaruh di `assets/story/`.

Saat menguji, cek tampilan desktop (*spread* dua halaman) dan HP (*single* satu halaman), buka semua interaksi tersembunyi, lalu keliling pameran sampai pintu keluar.
