# Buku Cerita Interaktif — Proyek Website Romantis

Website buku cerita interaktif bergaya *scrapbook* fisik dengan animasi membalik halaman, tab bab, pita pembatas, kartu lipat, amplop surat, herbarium bunga kering, dan pilihan jawaban di halaman penutup.

## Struktur Proyek

```text
.
├── index.html                  # Shell utama buku & markup aksesibilitas
├── CONTENT_NOTES.md            # Panduan pengisian cerita berbahasa Indonesia untuk pemilik konten
├── README.md                   # Dokumentasi proyek & panduan Claude Code mengisi konten
├── assets/
│   └── story/                  # Folder tempat menyimpan foto-foto & audio opsional
└── src/
    ├── data/
    │   └── storyContent.js     # Data terpusat seluruh teks, label, foto, dan interaksi
    ├── js/
    │   ├── storyRenderer.js    # Renderer DOM dari storyContent.js dengan fallback aman
    │   └── storybook.js        # Mesin interaktif buku (flip 3D, tab, bookmark, discovery)
    └── styles/
        └── storybook.css       # Seluruh gaya visual, tekstur kertas, warna, dan animasi
```

## Menjalankan Secara Lokal

Proyek ini murni HTML, CSS, dan JavaScript statis tanpa langkah *build*. Kamu bisa langsung membuka `index.html` di browser, atau menjalankannya lewat server lokal:

```powershell
python -m http.server 8080
```

Lalu buka `http://localhost:8080` di browser.

---

## Panduan untuk Claude Code: Mempopulasikan Website dari `CONTENT_NOTES.md`

Saat pemilik konten menyerahkan file `CONTENT_NOTES.md` yang sudah terisi dan foto-foto di `assets/story/`, ikuti langkah berikut **tanpa mengubah desain visual atau komponen UI**:

1. **Baca `CONTENT_NOTES.md` secara menyeluruh** dan periksa file yang ada di `assets/story/`.
2. **Edit hanya `src/data/storyContent.js`:**
   - **Bagian Pembuka (`book` & `endpaper` & `toc`):**
     - Isi `book.recipientName` dan `book.authorName`. Mengisi dua field ini otomatis menggantikan seluruh token `[NAMA DIA]` dan `[NAMAMU]` di sampul, sampul dalam, pertanyaan Bab 5, surat Bab 3, dan ucapan penutup Bab Penutup.
     - Perbarui `book.title`, `book.kicker`, `book.spineTitle`, `book.pageTitle`, `endpaper.date`, dan `toc.note` bila pemilik konten mengubahnya dari bawaan (`BIARKAN BAWAAN` berarti pertahankan nilai awal).
   - **Bab 1 (`chapter01`):**
     - Isi `title`, `tabLabel`, `dateNote`, `map.originAuthor`, `map.originRecipient`, `map.meetingPlace`.
     - Masukkan paragraf cerita ke array `chapter01.paragraphs` (`[p1, p2, ...]`).
     - Jika `assets/story/chapter-01-meeting.jpg` (atau format gambar lain yang disediakan) ada, isi `chapter01.photo.src = 'assets/story/chapter-01-meeting.jpg'` dan perbarui `alt`, `caption`, serta `backNote`.
     - Jika `backNote` sengaja dikosongkan pemilik konten, set `backNote: ''` — renderer otomatis menampilkan polaroid statis tanpa tombol balik yang kosong.
   - **Bab 2 (`chapter02`):**
     - Isi `title`, `tabLabel`, `intro`, daftar `items` (halaman 4), `continuedItems` (halaman 5), `foldedNote` (`title` & `body`), dan `closingNote`.
     - Jika ada poin ke-5 opsional, tambahkan ke `continuedItems`. Jika `foldedNote.body` dikosongkan, set `''` agar kartu lipat tidak dirender dalam keadaan kosong.
   - **Bab 3 (`chapter03`):**
     - Isi `title`, `subheading`, `ticketLabel`, dan `paragraphs`.
     - Untuk foto kolase: isi `heroPhoto.src` (`assets/story/chapter-03-memory-01.jpg`) dan `secondaryPhoto.src` (`assets/story/chapter-03-memory-02.jpg`). Bila pemilik konten hanya menyediakan satu foto, set `secondaryPhoto.enabled = false`.
     - Isi bagian amplop surat pada `letter.envelopeTo`, `letter.greeting`, `letter.body`, dan `letter.signature`.
   - **Bab 4 (`chapter04`):**
     - Isi `title`, `quote.text`, `quote.date`, `subheading`, dan array `reasons`.
     - Isi metadata bunga kering pada `herbarium.from`, `herbarium.date`, dan `herbarium.note`.
   - **Bab 5 (`chapter05`):**
     - Isi `title`, `pauseLine`, `questionKicker`, `questionTitle`, `questionBody`, `yesButtonLabel`, `talkButtonLabel`, dan `answerNote`.
   - **Penutup (`ending`):**
     - Isi `yesReply.title`, `yesReply.stampLabel`, `yesReply.paragraphs`, serta `talkReply.title` dan `talkReply.paragraphs`.
     - Isi bagian `tamat`: `title`, `subtitle`, `emptyFrameText`. Bila ada foto penutup (`assets/story/chapter-06-future.jpg`), isi `tamat.photo.src`; bila tidak, biarkan `''`.
   - **Audio Opsional (`audio`):**
     - Jika pemilik konten menaruh file audio di `assets/story/`, set `audio.enabled = true`, isi `audio.src` (mis. `'assets/story/backsound.mp3'`), dan `audio.title`.
3. **Verifikasi perilaku setelah pembaruan:**
   - Pastikan tidak ada lagi tanda `[...]` placeholder yang masih menyorot teks di UI kecuali memang sengaja dipertahankan.
   - Pastikan tidak ada gambar `404` dan label *"Ilustrasi konsep, ganti dengan foto kalian"* hilang otomatis saat foto asli dipakai.
   - Uji tampilan desktop (*spread* dua halaman) dan mobile (*single* satu halaman), termasuk membuka semua interaksi tersembunyi dan memilih kedua opsi jawaban di Bab 5.
