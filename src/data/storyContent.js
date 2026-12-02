/**
 * DATA TERPUSAT KONTEN BUKU CERITA
 * =================================
 * File ini memisahkan seluruh isi cerita, label, foto, surat, dan pesan
 * dari tampilan website (HTML/CSS/JS).
 *
 * Cara mengisi:
 * 1. Pemilik cerita cukup mengisi `CONTENT_NOTES.md` (berbahasa Indonesia).
 * 2. Taruh foto-foto di folder `assets/story/` sesuai nama file yang disarankan.
 * 3. Petakan isi `CONTENT_NOTES.md` ke field di bawah ini.
 *
 * Catatan tanda `[...]`:
 * - Teks yang masih berada di dalam `[ ... ]` otomatis diberi sorotan stabilo
 *   kuning tipis agar mudah dikenali sebagai placeholder.
 * - Begitu diganti dengan teks asli (tanpa tanda `[ ]`), sorotan otomatis hilang.
 * - Token `[NAMA DIA]` dan `[NAMAMU]` pada judul/pertanyaan otomatis memakai nilai
 *   dari `book.recipientName` dan `book.authorName` jika sudah diisi.
 */
window.STORY_CONTENT = {
  book: {
    pageTitle: 'Buku cerita kecil untuk kamu',
    srTitle: 'Buku cerita kecil',
    spineTitle: 'cerita kecil',
    kicker: 'buku nomor satu',
    title: 'Sebuah cerita pendek, buat kamu.',
    recipientName: '[NAMA DIA]',
    authorName: '[NAMAMU]',
    openButtonLabel: 'Buka bukunya',
    coverHelpText: 'Balik halaman lewat sudut kertas, tombol di bawah buku, geser layar, atau panah keyboard.',
    coverLabelKeys: {
      to: 'Untuk',
      from: 'Dari'
    }
  },

  navigation: {
    prevLabel: 'Kembali',
    prevAria: 'Halaman sebelumnya',
    tocLabel: 'Daftar isi',
    tocAria: 'Buka daftar isi',
    markLabel: 'Tandai',
    unmarkLabel: 'Lepas',
    gotoMarkLabel: 'Ke pembatas',
    closeLabel: 'Tutup',
    closeAria: 'Tutup buku',
    nextLabel: 'Lanjut',
    nextAria: 'Halaman berikutnya'
  },

  endpaper: {
    chapterName: 'Sampul dalam',
    dotColor: '#2B4AA8',
    ownerPrefix: 'buku ini milik',
    authorPrefix: 'ditulis pelan-pelan oleh',
    date: '[bulan, tahun]'
  },

  toc: {
    chapterName: 'Daftar isi',
    dotColor: '#FFFDF7',
    tabLabel: 'Daftar isi',
    tabShort: 'Isi',
    tabMini: 'Isi',
    tabColor: '#FFFDF7',
    note: 'boleh loncat-loncat, tapi bab lima paling enak dibaca terakhir',
    title: 'Daftar isi',
    markNoticePrefix: 'Pita pembatas ada di',
    markGotoLabel: 'Buka halamannya',
    closeBookLabel: 'Tutup buku'
  },

  chapter01: {
    id: 'chapter01',
    numberLabel: 'bab satu',
    tocNumber: '1',
    chapterName: 'Bab 1: Awal mula',
    tocTitle: 'Awal mula',
    tabLabel: 'Awal mula',
    tabShort: 'Awal',
    tabMini: '1',
    color: '#F4CF57',
    chipCssVar: 'var(--butter)',
    title: 'Awal mulanya sederhana.',
    runningHead: 'Awal mula',
    dateNote: '[tanggal pertama ketemu]',
    map: {
      ariaLabel: 'Peta coretan: dua jalur putus-putus dari dua tempat berbeda bertemu di satu titik',
      originAuthor: '[tempatmu]',
      originRecipient: '[tempatnya]',
      meetingPlace: '[tempat pertama ketemu]'
    },
    photo: {
      // Isi `src` dengan jalur foto asli saat siap, misal: 'assets/story/chapter-01-meeting.jpg'
      src: '',
      recommendedPath: 'assets/story/chapter-01-meeting.jpg',
      alt: 'Foto pertemuan pertama',
      placeholderKey: 'sunset-walk',
      placeholderAria: 'Ilustrasi konsep: dua orang fiktif berjalan berdampingan saat senja, dilihat dari belakang',
      placeholderTag: 'Ilustrasi konsep, ganti dengan foto kalian',
      caption: '[KETERANGAN FOTO]',
      flipHint: 'ketuk fotonya, ada tulisan di belakang',
      backLabel: 'di balik foto:',
      backNote: '[CATATAN RAHASIA DI BALIK FOTO]'
    },
    paragraphs: [
      '[TULIS CERITA PERTEMUAN DI SINI. Di mana, kapan, dan apa yang pertama kali kamu perhatikan.]',
      '[SATU DETAIL KECIL YANG MASIH KAMU INGAT DARI HARI ITU.]'
    ]
  },

  chapter02: {
    id: 'chapter02',
    numberLabel: 'bab dua',
    tocNumber: '2',
    chapterName: 'Bab 2: Hal-hal kecil',
    tocTitle: 'Hal-hal kecil',
    tabLabel: 'Hal-hal kecil',
    tabShort: 'Kecil',
    tabMini: '2',
    color: '#A9DEC6',
    chipCssVar: 'var(--mint)',
    title: 'Hal-hal kecil, satu per satu.',
    runningHead: 'Hal-hal kecil',
    intro: '[KALIMAT PEMBUKA SINGKAT, kenapa hal kecil ini berarti.]',
    items: [
      { when: '[minggu pertama]', what: '[HAL KECIL YANG KAMU SUKA]' },
      { when: '[beberapa hari kemudian]', what: '[HAL KECIL KEDUA]' },
      { when: '[waktu itu]', what: '[HAL KECIL KETIGA]' }
    ],
    continuedItems: [
      { when: '[akhir-akhir ini]', what: '[HAL KECIL KEEMPAT]' }
    ],
    foldedNote: {
      when: 'dan satu lagi',
      title: 'Yang ini aku lipat dulu.',
      openPrompt: 'Buka lipatannya',
      closePrompt: 'Lipat lagi',
      body: '[HAL KECIL YANG PALING BIKIN KAMU SENYUM]'
    },
    closingNote: '(daftar aslinya jauh lebih panjang)'
  },

  chapter03: {
    id: 'chapter03',
    numberLabel: 'bab tiga',
    tocNumber: '3',
    chapterName: 'Bab 3: Kenangan favorit',
    tocTitle: 'Kenangan favorit',
    tabLabel: 'Kenangan favorit',
    tabShort: 'Kenangan',
    tabMini: '3',
    color: '#A8CBEE',
    chipCssVar: 'var(--sky)',
    title: 'Kenangan favorit',
    runningHead: 'Kenangan favorit',
    heroPhoto: {
      // Isi `src` dengan jalur foto asli saat siap, misal: 'assets/story/chapter-03-memory-01.jpg'
      src: '',
      recommendedPath: 'assets/story/chapter-03-memory-01.jpg',
      alt: 'Foto kenangan favorit utama',
      placeholderKey: 'cafe-table',
      placeholderAria: 'Ilustrasi konsep: meja kafe fiktif dilihat dari atas, dua cangkir kopi dan sepotong kue',
      caption: ''
    },
    secondaryPhoto: {
      // Set `enabled: false` jika hanya menggunakan satu foto di kolase Bab 3
      enabled: true,
      // Isi `src` dengan jalur foto asli saat siap, misal: 'assets/story/chapter-03-memory-02.jpg'
      src: '',
      recommendedPath: 'assets/story/chapter-03-memory-02.jpg',
      alt: 'Foto kenangan favorit kedua',
      placeholderKey: 'flower-bouquet',
      placeholderAria: 'Ilustrasi konsep: seikat bunga kecil fiktif di atas kertas',
      caption: ''
    },
    ticketLabel: '[TEMPAT DAN TANGGAL]',
    placeholderTag: 'Ilustrasi konsep, ganti dengan foto kalian',
    subheading: 'Satu hari yang masih sering aku ingat.',
    paragraphs: [
      '[CERITAKAN SATU KENANGAN FAVORIT. Apa yang terjadi, dan kenapa hari itu terasa beda.]'
    ],
    letter: {
      envelopeTo: 'untuk kamu',
      openPrompt: 'Buka amplopnya',
      openedPrompt: 'Surat sedang dibuka',
      greeting: 'Hai,',
      body: '[ISI SURAT PENDEK. Dua sampai tiga kalimat.]',
      signature: '[namamu]',
      closeButtonLabel: 'Masukkan lagi ke amplop'
    }
  },

  chapter04: {
    id: 'chapter04',
    numberLabel: 'bab empat',
    tocNumber: '4',
    chapterName: 'Bab 4: Yang aku hargai',
    tocTitle: 'Yang aku hargai',
    tabLabel: 'Yang aku hargai',
    tabShort: 'Hargai',
    tabMini: '4',
    color: '#C3B2E8',
    chipCssVar: 'var(--lilac)',
    title: 'Yang aku hargai',
    runningHead: 'Yang aku hargai',
    quote: {
      text: '[SATU KALIMAT YANG PALING MEWAKILI DIA]',
      datePrefix: 'catatanku,',
      date: '[tanggal]'
    },
    subheading: 'Tiga hal, sejujurnya.',
    reasons: [
      '[ALASAN PERTAMA, SINGKAT DAN JUJUR]',
      '[ALASAN KEDUA]',
      '[ALASAN KETIGA]'
    ],
    herbarium: {
      enabled: true,
      slotLabel: 'tempel di sini',
      hint: 'ketuk bunganya untuk menempelkan',
      labels: {
        from: 'Dari',
        date: 'Tanggal',
        note: 'Catatan'
      },
      from: '[tempat]',
      date: '[tanggal]',
      note: '[catatan kecil]'
    }
  },

  chapter05: {
    id: 'chapter05',
    numberLabel: 'bab lima',
    tocNumber: '5',
    chapterName: 'Bab 5: Pertanyaan',
    tocTitle: 'Pertanyaan',
    tabLabel: 'Pertanyaan',
    tabShort: 'Tanya',
    tabMini: '5',
    color: '#EE7A62',
    chipCssVar: '#EE7A62',
    title: 'Pertanyaan',
    pauseLine: 'Sebelum balik halaman, tarik napas dulu. Aku juga.',
    questionKicker: 'Oke. Ini bagian yang bikin aku deg-degan.',
    questionTitle: '[NAMA DIA], mau jadi pacarku?',
    questionBody: 'Jawab jujur aja, ya. Dua jawaban di bawah sama-sama boleh, dan aku tetap senang kamu sudah baca sampai sini.',
    yesButtonLabel: 'Iya, mau',
    talkButtonLabel: 'Aku mau ngobrol dulu',
    answerNote: 'Halaman penutup terbuka setelah kamu memilih.'
  },

  ending: {
    id: 'ending',
    chapterName: 'Penutup',
    tocTitle: 'Penutup',
    tabLabel: 'Penutup',
    tabShort: 'Akhir',
    tabMini: '★',
    color: '#F7C9BC',
    chipCssVar: 'var(--peach)',
    lockNote: 'terbuka setelah bab lima dijawab',
    kicker: 'penutup',
    yesReply: {
      title: 'Makasih, [NAMA DIA].',
      stampLabel: 'diterima',
      paragraphs: [
        'Aku senang banget. Mungkin lagi senyum-senyum sendiri pas kamu baca ini.',
        '[PESAN PENUTUP UNTUK JAWABAN IYA, misalnya rencana kecil berikutnya.]'
      ]
    },
    talkReply: {
      title: 'Boleh banget. Kita ngobrol, ya.',
      paragraphs: [
        'Makasih udah jujur sama aku. Nggak ada yang perlu buru-buru, kabari aja kapan kamu siap.',
        '[PESAN PENUTUP UNTUK JAWABAN INI, misalnya ajakan ngobrol santai.]'
      ]
    },
    tamat: {
      title: 'Tamat.',
      subtitle: 'untuk sekarang',
      emptyFrameText: 'halaman ini sengaja dikosongin',
      // Opsional: isi src jika ingin meletakkan foto di bingkai halaman Tamat
      photo: {
        src: '',
        recommendedPath: 'assets/story/chapter-06-future.jpg',
        alt: 'Foto kenangan untuk halaman berikutnya'
      },
      foundPrefix: 'Kamu menemukan',
      foundMiddle: 'dari',
      foundSuffix: 'catatan tersembunyi.',
      tocButtonLabel: 'Ke daftar isi',
      closeButtonLabel: 'Tutup buku'
    }
  },

  audio: {
    // Opsional: ubah `enabled: true` dan isi `src: 'assets/story/backsound.mp3'` bila ingin lagu latar
    enabled: false,
    src: '',
    title: '',
    artist: '',
    playLabel: 'Putar lagu',
    pauseLabel: 'Jeda lagu'
  }
};
