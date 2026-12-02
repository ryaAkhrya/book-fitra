# Catatan Pengisian Cerita — Buku Cerita Interaktif

Halo! Dokumen ini dibuat khusus supaya kamu bisa menyiapkan seluruh cerita, catatan kecil, dan foto untuk website buku cerita ini **tanpa perlu menyentuh kode sama sekali**.

Semua halaman di website sudah dirancang menyerupai buku fisik yang bisa dibolak-balik, lengkap dengan tab bab, pita pembatas, foto yang bisa dibalik, catatan terlipat, amplop surat, hingga pilihan jawaban di bagian akhir. Tugasmu hanya mengisi kotak-kotak di bawah ini dengan ceritamu sendiri yang jujur dan hangat.

---

## Cara Menggunakan Dokumen Ini (Alur Kerja)

1. **Buka dan baca dokumen ini pelan-pelan** dari atas ke bawah. Kamu tidak harus menyelesaikannya dalam sekali duduk.
2. **Isi bagian bertanda `[ISI DI SINI]` atau `[TULISKAN CERITANYA DI SINI]`** langsung di file `CONTENT_NOTES.md` ini.
   - Kalau ada bagian opsional yang tidak ingin dipakai, tulis `KOSONGKAN` atau hapus isinya — tampilan website sudah diatur agar tetap rapi walaupun ada bagian yang dikosongkan.
   - Jangan khawatir kalau ceritamu lebih panjang dari saran panjang tulisan; halaman buku otomatis bisa digulir ke bawah agar tetap nyaman dibaca.
3. **Siapkan foto-foto kalian** sesuai panduan di bagian **Panduan Foto & Aset** di bawah, beri nama file persis seperti di tabel, lalu taruh ke dalam folder `assets/story/`.
4. **Serahkan `CONTENT_NOTES.md` yang sudah diisi beserta foto di `assets/story/` ke Claude Code.**
5. **Claude Code akan memetakan seluruh isi tulisan dan foto ke file data website (`src/data/storyContent.js`)** secara otomatis tanpa mengubah tampilan dan animasi bukunya.

> **Tips menulis:** Tulis saja seperti kamu sedang bercerita langsung ke dia—santai, jujur, tidak perlu terlalu puitis kalau memang bukan gayamu. Detail kecil yang spesifik justru jauh lebih berkesan daripada kalimat umum.

---

## BAGIAN PEMBUKA — Sampul Depan, Sampul Dalam (Hal. 0) & Daftar Isi (Hal. 1)

**Tujuan bagian:**
Memberi kesan pertama saat buku masih tertutup di atas meja, lalu menyapa pembaca lewat label kepemilikan di sampul dalam (*bookplate*) dan daftar isi sebelum masuk ke cerita utama.

**Apa yang perlu ditulis:**
Nama panggilan dia dan namamu sendiri, judul sampul (boleh tetap pakai versi bawaan atau diganti), tulisan kecil di punggung buku, waktu penulisan buku, serta kalimat catatan kecil di bagian atas daftar isi.

**Panjang tulisan yang disarankan:**
Masing-masing 1–8 kata (singkat agar pas di label sampul).

**Isi di bawah ini:**

Nama panggilan dia (penerima buku — muncul di sampul, sampul dalam, pertanyaan, dan penutup):
[ISI DI SINI]

Namamu (penulis buku — muncul di sampul, sampul dalam, dan tanda tangan surat):
[ISI DI SINI]

Judul utama di sampul depan *(bawaan: "Sebuah cerita pendek, buat kamu.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Keterangan kecil di atas judul sampul *(bawaan: "buku nomor satu")*:
[ISI DI SINI / BIARKAN BAWAAN]

Tulisan singkat di punggung buku *(bawaan: "cerita kecil", maks. 2–3 kata)*:
[ISI DI SINI / BIARKAN BAWAAN]

Judul tab browser *(opsional — bawaan: "Buku cerita kecil untuk kamu")*:
[ISI DI SINI / BIARKAN BAWAAN]

Bulan dan tahun pembuatan buku *(muncul di sampul dalam, misal: "Desember 2026")*:
[ISI DI SINI]

Catatan kecil di bagian atas Daftar Isi *(opsional — bawaan: "boleh loncat-loncat, tapi bab lima paling enak dibaca terakhir")*:
[ISI DI SINI / BIARKAN BAWAAN]

---

## BAB 01 — Awal Mula (Halaman 2–3)

**Tujuan chapter:**
Membuka cerita dari titik paling awal—membawa dia kembali ke momen pertama kali kalian bertemu atau mulai saling kenal, lengkap dengan ilustrasi peta dua jalur yang bertemu di satu titik dan satu foto kenangan awal.

**Apa yang perlu ditulis:**
- **Halaman 2 (Pembuka Bab & Peta):** Judul bab, tanggal/waktu perkiraan pertama kali bertemu, nama kota/tempat asalmu, nama kota/tempat asalnya (atau titik berangkat masing-masing, misal nama kampus/kantor/daerah), dan nama tempat pertemuan pertama kalian.
- **Halaman 3 (Foto Bisa Dibalik & Cerita):** Ceritakan bagaimana kalian pertama kali bertemu—kapan, di mana, bagaimana awal obrolannya, dan satu detail kecil yang masih kamu ingat sampai sekarang. Sertakan juga satu **catatan rahasia di balik foto** yang baru muncul saat dia mengetuk/membalik foto polaroidnya.

**Panjang tulisan yang disarankan:**
- Label peta: masing-masing 1–4 kata.
- Cerita utama: 80–160 kata (dibagi 2 paragraf pendek agar enak dibaca di satu halaman buku).
- Catatan di balik foto: 15–35 kata (1–2 kalimat singkat).

**Isi di bawah ini:**

Judul chapter *(bawaan: "Awal mulanya sederhana.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Nama pendek di tab bab *(maks. 2 kata, bawaan: "Awal mula")*:
[ISI DI SINI / BIARKAN BAWAAN]

Tanggal atau keterangan waktu pertemuan pertama:
[ISI DI SINI]

Label peta — titik berangkatmu *(misal: nama kota/kampus/kosmu)*:
[ISI DI SINI]

Label peta — titik berangkatnya *(misal: nama kota/tempat tinggalnya)*:
[ISI DI SINI]

Label peta — tempat kalian pertama bertemu *(titik bintang merah)*:
[ISI DI SINI]

Cerita pertemuan pertama (Paragraf 1 — kapan, di mana, suasana awal, dan hal pertama yang kamu perhatikan):
[TULISKAN CERITANYA DI SINI]

Cerita pertemuan pertama (Paragraf 2 — satu detail kecil yang masih membekas dari hari itu):
[TULISKAN CERITANYA DI SINI]

Foto yang dibutuhkan:
- Foto Bab 1 (`assets/story/chapter-01-meeting.jpg`): Foto kalian berdua dari masa-masa awal kenal, atau foto tempat/suasana yang mewakili pertemuan pertama kalian.

Caption foto *(ditulis di bawah bingkai polaroid, maks. 6–10 kata)*:
[ISI DI SINI]

Catatan rahasia di balik foto *(interaksi khusus: muncul saat foto diketuk & dibalik)*:
[ISI DI SINI]

Detail tambahan *(opsional)*:
[OPSIONAL]

---

## BAB 02 — Hal-hal Kecil (Halaman 4–5)

**Tujuan chapter:**
Menunjukkan bahwa kamu benar-benar memperhatikan dia—bukan cuma momen besar, tapi kebiasaan kecil, cara bicara, selera, atau kejadian ringan sehari-hari yang diam-diam bikin kamu senang.

**Apa yang perlu ditulis:**
- **Halaman 4 (Pembuka & Garis Waktu):** Satu kalimat pengantar kenapa hal-hal kecil ini berarti, lalu 3 poin hal kecil beserta keterangan waktu/momennya (misal: "minggu pertama", "beberapa hari kemudian", "waktu itu").
- **Halaman 5 (Lanjutan Garis Waktu & Kartu Lipatan):** Poin ke-4 ("akhir-akhir ini" atau momen terbaru), lalu satu **rahasia di dalam kartu lipat interaktif** ("Yang ini aku lipat dulu") berisi hal kecil yang paling bikin kamu senyum atau hal yang sedikit malu-malu untuk diakui langsung.

**Panjang tulisan yang disarankan:**
- Kalimat pembuka: 15–30 kata.
- Tiap poin garis waktu (poin 1–4): 15–35 kata per poin.
- Isi di dalam kartu lipatan: 25–50 kata.

**Isi di bawah ini:**

Judul chapter *(bawaan: "Hal-hal kecil, satu per satu.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Nama pendek di tab bab *(maks. 2 kata, bawaan: "Hal-hal kecil")*:
[ISI DI SINI / BIARKAN BAWAAN]

Kalimat pembuka singkat (kenapa hal-hal kecil ini berarti buatmu):
[ISI DI SINI]

Poin 1 — Waktu / momen *(misal: "minggu pertama")*:
[ISI DI SINI]

Poin 1 — Hal kecil yang kamu suka:
[TULISKAN DI SINI]

Poin 2 — Waktu / momen *(misal: "beberapa hari kemudian")*:
[ISI DI SINI]

Poin 2 — Hal kecil kedua:
[TULISKAN DI SINI]

Poin 3 — Waktu / momen *(misal: "waktu itu")*:
[ISI DI SINI]

Poin 3 — Hal kecil ketiga:
[TULISKAN DI SINI]

Poin 4 — Waktu / momen *(misal: "akhir-akhir ini")*:
[ISI DI SINI]

Poin 4 — Hal kecil keempat:
[TULISKAN DI SINI]

*(Opsional: kalau mau menambah poin ke-5 sebelum kartu lipat, tulis di sini beserta waktunya)*:
[OPSIONAL]

Judul kartu lipatan *(bawaan: "Yang ini aku lipat dulu.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Isi rahasia di dalam kartu lipatan *(interaksi khusus: terbuka saat kartu diklik — hal kecil yang paling bikin kamu senyum)*:
[TULISKAN DI SINI]

Catatan penutup kecil di bawah daftar *(opsional — bawaan: "(daftar aslinya jauh lebih panjang)")*:
[ISI DI SINI / BIARKAN BAWAAN]

---

## BAB 03 — Kenangan Favorit (Halaman 6–7)

**Tujuan chapter:**
Mengangkat satu kenangan paling berkesan yang kalian lewati bersama lewat kolase foto bergaya *scrapbook* dan amplop surat yang bisa dibuka—membawa suasana hangat sebelum masuk ke bagian refleksi perasaan.

**Apa yang perlu ditulis:**
- **Halaman 6 (Kolase Foto):** Dua foto terbaik dari momen kenangan tersebut (atau 1 foto saja jika hanya punya satu—tata letak otomatis menyesuaikan) beserta satu label tiket kecil berisi nama tempat dan tanggal kejadiannya.
- **Halaman 7 (Cerita & Amplop Surat):** Ceritakan satu hari/momen favorit kalian—apa yang terjadi hari itu dan kenapa rasanya berbeda. Lalu tuliskan **isi surat pendek di dalam amplop** yang akan meluncur keluar saat dia menekan tombol amplop.

**Panjang tulisan yang disarankan:**
- Label tiket tempat & tanggal: 3–8 kata.
- Cerita kenangan favorit: 60–120 kata.
- Isi surat di dalam amplop: 35–70 kata (sekitar 2–4 kalimat hangat).

**Isi di bawah ini:**

Judul chapter *(bawaan: "Kenangan favorit")*:
[ISI DI SINI / BIARKAN BAWAAN]

Subjudul cerita di halaman 7 *(bawaan: "Satu hari yang masih sering aku ingat.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Foto yang dibutuhkan:
- Foto utama (`assets/story/chapter-03-memory-01.jpg`): Foto utama dari kenangan favorit kalian (misal foto bersama, meja makan/kafe saat jalan bareng, atau pemandangan hari itu).
- Foto kecil kedua (`assets/story/chapter-03-memory-02.jpg`, opsional): Foto pendamping dari hari yang sama atau benda/suasana kecil yang mengingatkan ke hari itu. *(Kalau hanya punya 1 foto, tulis "TIDAK PAKAI FOTO KEDUA" di sini.)*

Teks pada tiket di halaman 6 (tempat dan tanggal kenangan tersebut):
[ISI DI SINI]

Caption tambahan pada foto kolase *(opsional — biasanya kosong karena sudah diwakili tiket)*:
[OPSIONAL]

Cerita kenangan favorit (apa yang terjadi dan kenapa hari itu terasa spesial buatmu):
[TULISKAN CERITANYA DI SINI]

Label luar amplop *(bawaan: "untuk kamu")*:
[ISI DI SINI / BIARKAN BAWAAN]

Isi surat di dalam amplop — Sapaan awal *(bawaan: "Hai,")*:
[ISI DI SINI / BIARKAN BAWAAN]

Isi surat di dalam amplop *(interaksi khusus: muncul keluar dari amplop saat dibuka — 2 sampai 4 kalimat personal dari hati)*:
[TULISKAN ISI SURAT DI SINI]

Tanda tangan di akhir surat *(jika berbeda dari namamu di bagian pembuka)*:
[ISI DI SINI / PAKAI NAMAMU]

---

## BAB 04 — Yang Aku Hargai (Halaman 8–9)

**Tujuan chapter:**
Mengubah nada buku menjadi lebih tenang dan tulus—merangkum siapa dia di matamu lewat satu kutipan utama, tiga hal yang paling kamu hargai dari dirinya, serta sebuah kenang-kenangan bunga kering (*herbarium*) lengkap dengan catatan tanggal dan tempat.

**Apa yang perlu ditulis:**
- **Halaman 8 (Kartu Kutipan Reflektif):** Satu kalimat pendek yang paling menggambarkan dirinya atau perasaanmu saat bersamanya, beserta tanggal/keterangan catatan kecil di bawah kutipan.
- **Halaman 9 (Alasan & Herbarium Bunga Kering):** Tiga alasan jujur kenapa kamu menghargai dan menyukainya (boleh lebih dari tiga jika perlu), serta tiga detail kecil untuk kartu label bunga kering (tempat, tanggal, dan catatan pendek tentang kenangan/perasaanmu).

**Panjang tulisan yang disarankan:**
- Kutipan utama: 10–25 kata (kalimat pendek agar tampil besar dan rapi di kartu ungu).
- Masing-masing alasan (3 poin): 12–30 kata per poin.
- Catatan herbarium: masing-masing 2–12 kata.

**Isi di bawah ini:**

Judul chapter *(bawaan: "Yang aku hargai")*:
[ISI DI SINI / BIARKAN BAWAAN]

Kalimat kutipan utama yang paling mewakili dia (halaman 8):
[ISI DI SINI]

Keterangan / tanggal di bawah kutipan *(bawaan: "catatanku, [tanggal]")*:
[ISI DI SINI]

Subjudul daftar alasan di halaman 9 *(bawaan: "Tiga hal, sejujurnya.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Alasan pertama (singkat dan jujur):
[TULISKAN DI SINI]

Alasan kedua:
[TULISKAN DI SINI]

Alasan ketiga:
[TULISKAN DI SINI]

*(Opsional: alasan keempat jika ada)*:
[OPSIONAL]

Kartu label bunga kering / herbarium *(interaksi khusus: bunga bisa diketuk untuk ditempel dengan selotip)*:
- Dari *(nama tempat atau momen asal kenangan/bunga ini)*: [ISI DI SINI]
- Tanggal *(tanggal penting atau tanggal menulis catatan ini)*: [ISI DI SINI]
- Catatan *(1 kalimat manis pendek tentang bunga/momen ini)*: [ISI DI SINI]

---

## BAB 05 — Pertanyaan (Halaman 10–11)

**Tujuan chapter:**
Memberi ruang jeda emosional sebelum sampai ke inti dari seluruh buku ini—menyampaikan maksud hatimu dengan jelas namun tetap hangat, tanpa menekan dia dalam memilih jawaban.

**Apa yang perlu ditulis:**
- **Halaman 10 (Halaman Jeda):** Kalimat singkat sebelum dia membalik ke halaman pertanyaan.
- **Halaman 11 (Halaman Pertanyaan):** Kalimat pembuka yang jujur, **pertanyaan utamanya**, kalimat penenang di bawah pertanyaan, serta teks untuk dua tombol pilihan jawaban (misal: jawaban "iya" dan jawaban "ngobrol dulu").

**Panjang tulisan yang disarankan:**
- Kalimat jeda: 8–18 kata.
- Pertanyaan utama: 4–10 kata (tampil sangat besar di halaman merah).
- Kalimat pengantar/penenang: 15–35 kata.

**Isi di bawah ini:**

Judul chapter *(bawaan: "Pertanyaan")*:
[ISI DI SINI / BIARKAN BAWAAN]

Kalimat di halaman jeda *(bawaan: "Sebelum balik halaman, tarik napas dulu. Aku juga.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Kalimat pengantar kecil di atas pertanyaan *(bawaan: "Oke. Ini bagian yang bikin aku deg-degan.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Pertanyaan utama *(bawaan: "[NAMA DIA], mau jadi pacarku?" — nama dia otomatis mengikuti bagian pembuka jika memakai `[NAMA DIA]`)*:
[ISI DI SINI / BIARKAN BAWAAN]

Paragraf penenang di bawah pertanyaan *(bawaan: "Jawab jujur aja, ya. Dua jawaban di bawah sama-sama boleh, dan aku tetap senang kamu sudah baca sampai sini.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Teks tombol jawaban pertama *(positif — bawaan: "Iya, mau")*:
[ISI DI SINI / BIARKAN BAWAAN]

Teks tombol jawaban kedua *(butuh waktu/diskusi — bawaan: "Aku mau ngobrol dulu")*:
[ISI DI SINI / BIARKAN BAWAAN]

Catatan kecil di bawah tombol *(bawaan: "Halaman penutup terbuka setelah kamu memilih.")*:
[ISI DI SINI / BIARKAN BAWAAN]

---

## PENUTUP — Balasan & Halaman Tamat (Halaman 12–13)

**Tujuan chapter:**
Halaman ini terkunci sampai dia memilih salah satu jawaban di Bab 5. Isinya adalah respons tulusmu atas pilihannya—baik saat dia langsung menjawab "iya" (dengan efek stempel dan taburan kelopak) maupun saat dia memilih "ngobrol dulu" (dengan ilustrasi cangkir teh hangat), ditutup oleh halaman Tamat.

**Apa yang perlu ditulis:**
- **Halaman 12 — Balasan jika dia memilih jawaban pertama ("Iya"):** Judul balasan, paragraf ungkapan bahagia, dan satu kalimat ajakan rencana kecil berikutnya (misal ajak ketemu, makan es krim, atau teleponan).
- **Halaman 12 — Balasan jika dia memilih jawaban kedua ("Ngobrol dulu"):** Judul balasan, kalimat pengertian bahwa tidak perlu terburu-buru, dan ajakan ngobrol santai kapan pun dia siap.
- **Halaman 13 — Halaman Tamat:** Teks penutup dan teks di dalam bingkai foto kosong (melambangkan ruang untuk foto kalian setelah ini—atau bisa diisi foto opsional jika mau).

**Panjang tulisan yang disarankan:**
- Masing-masing pesan balasan: 30–70 kata (1–2 paragraf).

**Isi di bawah ini:**

### Jika dia memilih jawaban pertama ("Iya"):

Judul penutup *(bawaan: "Makasih, [NAMA DIA].")*:
[ISI DI SINI / BIARKAN BAWAAN]

Teks stempel *(bawaan: "diterima")*:
[ISI DI SINI / BIARKAN BAWAAN]

Paragraf 1 *(bawaan: "Aku senang banget. Mungkin lagi senyum-senyum sendiri pas kamu baca ini.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Paragraf 2 — Rencana kecil atau ajakan setelah ini:
[TULISKAN DI SINI]

### Jika dia memilih jawaban kedua ("Ngobrol dulu"):

Judul penutup *(bawaan: "Boleh banget. Kita ngobrol, ya.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Paragraf 1 *(bawaan: "Makasih udah jujur sama aku. Nggak ada yang perlu buru-buru, kabari aja kapan kamu siap.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Paragraf 2 — Ajakan ngobrol santai atau pesan menenangkan:
[TULISKAN DI SINI]

### Halaman Tamat (Halaman 13):

Judul akhir *(bawaan: "Tamat.")*:
[ISI DI SINI / BIARKAN BAWAAN]

Sub-catatan kecil *(bawaan: "untuk sekarang")*:
[ISI DI SINI / BIARKAN BAWAAN]

Teks di dalam bingkai kosong *(bawaan: "halaman ini sengaja dikosongin")*:
[ISI DI SINI / BIARKAN BAWAAN]

Foto opsional di halaman Tamat *(jika ingin mengisi bingkai dengan foto alih-alih dibiarkan kosong — tulis "BIARKAN KOSONG" jika tetap ingin kosong)*:
[BIARKAN KOSONG / SEBUTKAN FILE FOTO]

---

## AUDIO / MUSIK LATAR (OPSIONAL)

**Tujuan:**
Jika kamu ingin ada lagu pelan yang bisa diputar pembaca sambil membuka halaman buku (tidak wajib—kalau dikosongkan, tidak ada tombol audio yang muncul dan tampilan sama persis dengan desain awal).

**Isi di bawah ini (opsional):**
- Nama file audio di folder `assets/story/` *(misal `backsound.mp3`, format `.mp3` / `.ogg` / `.m4a`)*: [KOSONGKAN / NAMA FILE]
- Judul lagu & penyanyi *(opsional)*: [KOSONGKAN / JUDUL LAGU]

---

## PANDUAN FOTO & ASET (`assets/story/`)

Semua foto untuk buku cerita ini disimpan di dalam folder:
`assets/story/`

Saat kamu belum memasukkan foto asli, website secara otomatis menampilkan **ilustrasi konsep buatan tangan** agar tidak ada kotak kosong yang rusak. Begitu fotomu siap, ikuti panduan berikut.

### Daftar Nama File Foto

| Nama File yang Disarankan | Lokasi di Website | Orientasi & Rasio Ideal | Ukuran yang Disarankan | Wajib / Opsional |
|---|---|---|---|---|
| `chapter-01-meeting.jpg` | **Bab 1 · Hal. 3** (Foto polaroid yang bisa dibalik) | **Persegi (1:1)** — subjek di tengah | Minimal `800 × 800 px` (ideal `1000 × 1000 px`) | Sangat disarankan (punya placeholder ilustrasi jika belum ada) |
| `chapter-03-memory-01.jpg` | **Bab 3 · Hal. 6** (Foto besar utama di kolase) | **Persegi (1:1) atau Mendatar tipis (4:3)** | Minimal `900 × 900 px` (ideal `1200 × 1000 px`) | Sangat disarankan (punya placeholder ilustrasi jika belum ada) |
| `chapter-03-memory-02.jpg` | **Bab 3 · Hal. 6** (Foto kecil pendamping di kolase) | **Potret (3:4) atau Persegi (1:1)** | Minimal `600 × 800 px` (ideal `900 × 1200 px`) | Opsional (jika tidak dipakai, kolase otomatis merapat untuk 1 foto) |
| `chapter-06-future.jpg` | **Penutup · Hal. 13** (Bingkai halaman Tamat) | **Persegi (1:1)** | Minimal `800 × 800 px` | Opsional (bawaan sengaja dibiarkan kosong) |

### Ketentuan Teknis Foto

- **Format file yang didukung:** `.jpg`, `.jpeg`, `.png`, atau `.webp` (disarankan `.jpg` atau `.webp` agar ringan dan cepat dibuka di HP).
- **Ukuran file:** Sebaiknya di bawah `2 MB` per foto supaya halaman buku terbuka seketika di koneksi seluler.
- **Posisi objek foto:** Karena bingkai foto otomatis menyesuaikan potongan (`object-fit: cover`), pastikan wajah atau objek terpenting berada agak di tengah agar tidak terpotong di pinggir bingkai.
- **Cara mengganti foto placeholder:**
  1. Siapkan foto pilihanmu.
  2. Ubah nama file persis sesuai tabel di atas (misalnya `chapter-01-meeting.jpg`).
  3. Salin file foto tersebut ke dalam folder `assets/story/`.
  4. Beritahu Claude Code bahwa foto sudah ditaruh di `assets/story/` agar diaktifkan di `src/data/storyContent.js` (dan label *"Ilustrasi konsep, ganti dengan foto kalian"* otomatis hilang).
- **Cara menambah foto baru di luar daftar di atas:**
  Jika suatu saat ingin menambah foto ekstra di cerita (misalnya di Bab 1 atau kolase Bab 3), cukup beri nama berurutan seperti `chapter-03-memory-03.jpg`, taruh di `assets/story/`, lalu tuliskan di bagian **Detail tambahan** pada bab yang sesuai agar Claude Code menambahkannya ke struktur cerita.
