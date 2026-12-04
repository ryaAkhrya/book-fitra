/**
 * DATA TERPUSAT KONTEN BUKU CERITA
 * =================================
 * Seluruh isi cerita, label, foto, surat, dan pesan dipisah dari tampilan.
 *
 * ATURAN PENTING
 * - Teks cerita (blok bertipe `p`, `chat`, `notif`, `pull`, `list`, `fold`, `quote`)
 *   disalin kata per kata dari naskah asli. Jangan diubah.
 * - Teks di dalam `[ ... ]` adalah placeholder yang belum diisi. Placeholder otomatis
 *   diberi sorotan stabilo kuning tipis dan hilang setelah diganti teks asli.
 * - Token `[NAMA DIA]` dan `[NAMAMU]` otomatis diganti dengan `book.recipientName`
 *   dan `book.authorName` jika sudah diisi.
 * - Halaman dipecah otomatis sesuai ukuran layar oleh `src/js/storyRenderer.js`,
 *   jadi cukup tulis isi babnya sebagai daftar blok berurutan.
 *
 * JENIS BLOK DI `blocks`
 *   { type: 'p', text }            paragraf biasa
 *   { type: 'chat', text }         gelembung chat
 *   { type: 'notif', text }        notifikasi ponsel
 *   { type: 'pull', text }         kutipan sorot di tengah cerita
 *   { type: 'list', items: [] }    kartu daftar (tiap item satu paragraf)
 *   { type: 'fold', title, body }  kartu lipat yang bisa dibuka
 *   { type: 'photo', ... }         foto polaroid yang bisa dibalik
 *   { type: 'envelope', ... }      amplop berisi surat
 *   { type: 'quote', ... }         kartu kutipan besar
 *   { type: 'herbarium', ... }     bunga kering + label
 */
window.STORY_CONTENT = {
  book: {
    pageTitle: 'Buku cerita kecil untuk kamu',
    srTitle: 'Buku cerita kecil',
    spineTitle: 'cerita kecil',
    kicker: '',
    // Baris baru (\n) di judul sampul ditampilkan sebagai pindah baris
    title: 'Dear\nNini',
    recipientName: 'Agni',
    authorName: 'Alfitra N.M',
    openButtonLabel: 'Buka bukunya',
    coverHelpText: '',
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
    closeLabel: 'Tutup',
    closeAria: 'Tutup buku',
    nextLabel: 'Lanjut',
    nextAria: 'Halaman berikutnya'
  },

  endpaper: {
    chapterName: 'Sampul dalam',
    dotColor: '#2B4AA8',
    ownerPrefix: 'buku ini milik',
    authorPrefix: 'ditulis oleh',
    date: 'Desember, 2026'
  },

  toc: {
    chapterName: 'Daftar isi',
    dotColor: '#FFFDF7',
    tabLabel: 'Daftar isi',
    tabShort: 'Isi',
    tabMini: 'Isi',
    tabColor: '#FFFDF7',
    note: '',
    title: 'Daftar isi',
    closeBookLabel: 'Tutup buku'
  },

  chapters: [
    {
      id: 'dear',
      layout: 'letter',
      tocTitle: 'Dear Nini',
      tabLabel: 'Dear Nini',
      tabShort: 'Dear',
      tabMini: '✉',
      color: '#F7C9BC',
      title: 'DEAR NINI',
      blocks: [
        { type: 'p', text: `Meminta orang yang jago nulis kayak aku buat bikin satu paragraf khusus untuk muji kecantikan kamu rasanya terlalu remeh. Jadi, sekalian aja aku bikin sebuah buku.` },
        { type: 'p', text: `Awalnya memang cuma mau memenuhi janji sederhana yang pernah aku buat. Tapi, makin dipikirin, rasanya ada terlalu banyak hal tentang kamu yang pengen aku ceritain. Sayang banget kalau semuanya cuma dirangkum dalam satu paragraf.` },
        { type: 'p', text: `Jadi, daripada cuma ngomongin betapa cantiknya kamu, aku pengen sedikit cerita tentang gimana aku mengenal kamu, hal-hal kecil yang aku ingat, beberapa kenangan yang pernah kita buat, dan hal-hal yang masih pengen aku lakuin bareng kamu.` }
      ]
    },

    {
      id: 'prologue',
      layout: 'map',
      tocTitle: 'Prologue',
      tabLabel: 'Prologue',
      tabShort: 'Prologue',
      tabMini: 'P',
      color: '#F4CF57',
      heading: 'PROLOGUE',
      title: `Every story has its own beginning.`,
      runningHead: 'Prologue',
      dateNote: '11 Juli 2026',
      map: {
        ariaLabel: 'Peta coretan: dua jalur putus-putus dari foto kamu dan foto aku bertemu di Kopken PCI',
        // Dua foto bulat di ujung jalur, muncul pelan-pelan setelah jalurnya tergambar
        recipientPhoto: { src: 'assets/story/agni-bubble.jpg', alt: 'Foto Agni' },
        authorPhoto: { src: 'assets/story/fitra-bubble.jpg', alt: 'Foto Alfitra' },
        meetingPlace: 'Kopken PCI'
      },
      blocks: [
        { type: 'p', text: `Nggak pernah kepikiran sebelumnya kalau semua ini bakal dimulai dari Kopken PCI, tempat yang setiap kali aku lihat rasanya selalu bikin aku nggak mau datang. Gila, ramenya bukan main. Lihat suasananya aja udah nggak betah, rasanya mending di kamar aja.` },
        { type: 'p', text: `Waktu itu aku cuma punya niatan buat belajar, sambil berharap nggak ada kenalan yang aku temuin di sana. Eh, ternyata ada si makhluk kecil bernama Legi, yang selama kuliah ini udah nggak pernah main lagi sama aku. Mukanya panik banget, padahal harusnya justru itu role aku.` },
        { type: 'p', text: `Waktu itu aku cuma turun buat ambil pesanan. Sempat noleh sekilas ke arah tempat duduk Legi, tapi mata aku malah salfok ke cewek yang duduk di depannya.` },
        { type: 'p', text: `Nggak lama kemudian, Legi tiba-tiba chat buat minta maaf karena udah lama nggak main sama aku. Padahal aku juga nggak ada masalah soal itu, karena ya itu hak dia juga. Tapi di tengah percakapan itu, aku malah cuma kepikiran satu hal dan langsung jawab,` },
        { type: 'chat', text: `"Itu temen lu cantik juga ya, Leg..."` },
        { type: 'p', text: `Pada akhirnya, semuanya kembali kayak biasa aja. Sampai akhirnya, di suatu malam muncul notifikasi di layar ponselku.` },
        { type: 'notif', text: `nur.agni was following you.` },
        { type: 'p', text: `Nama yang rasanya nggak asing. Nggak lama kemudian Legi ikut ngasih tahu kalau ada yang follow tuh. Padahal aku juga udah lebih dulu lihat notifikasinya. Barangkali ini yang disebut rezeki anak soleh.` },
        { type: 'p', text: `Meski aku tahu akhirnya mungkin kita cuma bakal follow-follow-an, tapi siapa juga yang nggak akan punya sedikit keberanian lebih setelah melihat foto cewek cantik di samping sebuah mobil antik di salah satu highlight Instagram-nya?` },
        { type: 'p', text: `Dan begitulah, dari sebuah tempat yang awalnya bahkan nggak ingin kudatangi, sebuah pertemuan singkat, sampai notifikasi sederhana di malam hari. Tanpa pernah benar-benar direncanakan, ternyata ada cerita yang mulai berjalan.` }
      ]
    },

    {
      id: 'ch1',
      layout: 'band',
      band: 'peach',
      tocTitle: 'Once Upon a Time',
      tabLabel: 'Chapter I: Once Upon a Time',
      tabShort: 'Ch. I',
      tabMini: 'I',
      color: '#F3A98F',
      heading: 'CHAPTER I',
      title: 'Once Upon a Time',
      blocks: [
        { type: 'p', text: `Sebenernya aku selalu kepikiran buat ngajak kamu ke tempat yang lebih bagus sebagai awal pertemuan kita. Tapi waktu itu mata kamu katanya lagi bintitan. Lagian, cantik-cantik bintitan. Kebetulan aku punya obatnya, jadi langsung aja nawarin tanpa pikir panjang.` },
        { type: 'p', text: `Padahal sebenernya aku masih takut dan malu buat ketemu kamu, apalagi ini bakal jadi pertama kalinya. Aku juga belum pernah ke rumah perempuan sendirian sebelumnya. Tapi lagi-lagi, entah kenapa aku selalu ngerasa lebih berani kalau soal kamu.` },
        { type: 'p', text: `Waktu itu aku datang cuma bermodalkan nekat, bawain obat yang udah nggak ada kemasannya, pernah dipakai sekali juga lagi, sama sebuah es krim. Kalau dipikir-pikir lagi, rasanya bodoh banget.` },
        { type: 'p', text: `Sepanjang jalan aku cuma mikirin harus ngomong apa pas ketemu nanti. Sampai akhirnya, pas di depan kasir Mixue, aku cuma dapet ide buat bilang, "Ini aku ada es krim, ada kakek-kakek yang nawarin katanya buat orang yang matanya bintitan. Lah, aku kan nggak bintitan, makanya aku bawain buat kamu."` },
        { type: 'p', text: `Walaupun akhirnya, pas beneran ketemu, aku malah kayak orang yang mau maling rumah warga, celingak-celinguk dan gagap waktu kamu ada di hadapan aku. Rasanya malu banget, pengen cepet-cepet pulang. Dan ya, setelah aku ngasih semuanya, nggak lama langsung pergi. Kayak kurir aja.` },
        { type: 'p', text: `Tapi di situ juga jadi kali pertama mataku bisa melihat kamu secara jelas. Kamu keluar pakai kerudung bunga legendaris itu. Dan yang bisa aku pikirin waktu itu cuma rasa takjub dan heran. Kamu cantik banget. Matanya lucu, sipit-sipit gitu, mukanya cerah banget. Aku bahkan sempat heran sendiri, kok bisa-bisanya aku punya keberanian buat mendekati perempuan secantik kamu.` }
      ]
    },

    {
      id: 'ch2',
      layout: 'band',
      band: 'sky',
      tocTitle: 'Little Things About You',
      tabLabel: 'Chapter II: Little Things About You',
      tabShort: 'Ch. II',
      tabMini: 'II',
      color: '#B5D0F0',
      heading: 'CHAPTER II',
      title: 'Little Things About You',
      blocks: [
        { type: 'p', text: `Cantik itu hal yang mutlak dari kamu. Tapi kalau ditanya apa yang paling aku suka, mungkin jawabannya lebih dari sekadar itu. Kamu orangnya nggak ribet, seru buat diajak ngobrol, dan punya banyak ketertarikan terhadap berbagai hal. Rasanya nggak pernah kehabisan bahan buat dibicarakan sama kamu. Bahkan meskipun kita belum banyak melakukan hal-hal menarik bersama, aku selalu merasa ada banyak hal yang bisa dieksplorasi bareng kamu nantinya.` },
        { type: 'p', text: `Dan karena itu juga, ada banyak hal kecil tentang kamu yang ternyata aku ingat. Mulai dari yang penting, yang nggak penting, sampai yang super nggak penting, tapi lucu buat diingat.` },
        {
          type: 'list',
          items: [
            `Sejauh ini aku tahu kamu punya enam ponakan, suka banget keju, pernah punya sepeda warna ijo, suka Lego, punya kura-kura bernama Bagong, pernah kecelakaan di depan RJ sampai nggak mau lewat sana lagi, dan punya Pak RT yang kalau Agustusan sering nggak ngadain lomba.`,
            `Kamu juga suka jamur shimeji, kalau makan seblak harus pedas banget dan kuahnya banjir. Kamu suka dengerin lagu-lagu galau di TikTok, pernah ikut Marawis, silat, dan PIK-R. Selain itu, kamu juga suka merajut, melukis, punya banyak pengetahuan soal bunga, dan pernah punya pengalaman plafon kamar amblas gara-gara polisi jatuh dari atas saat menyelidiki sindikat.`,
            `Oh iya, satu lagi. Kamu juga suka main game Stardew Valley.`
          ]
        },
        { type: 'p', text: `Kayaknya segitu dulu aja, sebelum tulisan ini malah berubah jadi ribuan fakta unik tentang kamu. Padahal masih banyak hal yang bisa aku ceritain, dan mungkin nanti akan ada lebih banyak lagi yang aku temukan tentang kamu.` },
        { type: 'p', text: `Tapi, rasanya sayang juga kalau bagian ini aku akhiri tanpa membahas satu hal yang dari awal memang sudah aku janjikan. Karena bagaimanapun, di antara semua hal menarik yang ada pada diri kamu, ada satu hal yang rasanya nggak akan pernah bosan aku puji.` },
        { type: 'p', text: `Kecantikan kamu.` },
        {
          type: 'fold',
          title: 'Yang ini aku lipat dulu.',
          openPrompt: 'Buka lipatannya',
          closePrompt: 'Lipat lagi',
          body: `Mau rambut pendek atau panjang, pakai kerudung atau nggak, berkacamata ataupun tanpa kacamata, pakai makeup ataupun nggak, aku nggak tahu harus memilih versi yang mana. Sepertinya memang nggak ada versi kamu yang nggak aku suka. Pokoknya, u da real art. Kayak yang selalu aku bilang, Mona Lisa kalau dijejerin sama foto kamu pasti jadi MONAngis karena ada yang lebih indah dari dia. What a craftsmanship.`,
          // Dua foto sejajar di dalam lipatan: kiri foto dia, kanan Mona Lisa yang nangis (animasi berulang)
          pair: {
            left: { src: 'assets/story/agni-portrait.jpg', alt: 'Foto Agni', caption: 'karya asli' },
            right: { src: 'assets/story/monalisa-face.jpg', alt: 'Lukisan Mona Lisa yang sedang menangis', caption: 'Mona Lisa, lagi nangis' }
          },
          museumButtonLabel: 'Lanjut ke pameran'
        }
      ]
    },

    {
      id: 'ch3',
      layout: 'collage',
      tocTitle: 'Our Little Memories',
      tabLabel: 'Chapter III: Our Little Memories',
      tabShort: 'Ch. III',
      tabMini: 'III',
      color: '#93A8EA',
      heading: 'CHAPTER III',
      title: 'Our Little Memories',
      collage: {
        heroPhoto: {
          // Isi `src` saat foto siap, misal: 'assets/story/chapter-03-memory-01.jpg'
          src: 'assets/story/memori.jpg',
          recommendedPath: 'assets/story/memori.jpg',
          alt: 'Foto kenangan berdua',
          // Rasio asli foto (lebar / tinggi) supaya tidak terpotong
          ratio: 1400 / 788,
          placeholderKey: 'cafe-table',
          placeholderAria: 'Ilustrasi konsep: meja kafe fiktif dilihat dari atas, dua cangkir kopi dan sepotong kue',
          caption: ''
        },
        secondaryPhoto: {
          // Set `enabled: false` jika hanya memakai satu foto
          enabled: false,
          src: '',
          recommendedPath: 'assets/story/chapter-03-memory-02.jpg',
          alt: 'Foto kenangan favorit kedua',
          placeholderKey: 'flower-bouquet',
          placeholderAria: 'Ilustrasi konsep: seikat bunga kecil fiktif di atas kertas',
          caption: ''
        },
        ticketLabel: '7 November 2026',
        placeholderTag: ''
      },
      blocks: [
        { type: 'p', text: `Ada satu hal yang selalu aku sesali setiap kali jalan sama kamu. Rasanya aku terlalu malu buat mengabadikan hal-hal yang kita lakuin bersama. Mungkin karena aku belum terbiasa, atau karena masih ada rasa takut kalau itu justru bikin kamu nggak nyaman.` },
        { type: 'p', text: `Padahal, kalau dipikir-pikir lagi, ada banyak momen kecil yang sebenernya pengen aku simpan. Sayangnya, nggak semuanya sempat aku abadikan. Tapi, ada beberapa kok.` },
        { type: 'p', text: `Salah satunya waktu kita pergi ke Janoor. Itu pertama kalinya kita pergi ke kafe bareng, dan pertama kalinya juga aku datang ke tempat seperti itu. Kalau kamu tahu, sebelumnya aku sampai nanya ke banyak teman soal tempatnya, gimana cara pesannya, sampai menu apa yang harus dicoba. Pokoknya, aku mau sesiap mungkin sebelum sampai di sana. Tapi ternyata, pas udah di sana, aku tetap kelihatan kayak orang ansos yang nggak pernah keluar kamar.` },
        { type: 'p', text: `Hari itu kamu cantik banget. Sayangnya, aku nggak sempat foto bareng kamu. Sempat sih aku ambil foto, tapi hasilnya kurang bagus. Dan sekarang, fotonya malah hilang. Padahal hari itu berkesan banget buat aku. Aku bisa melihat kamu lebih lama dan mendengar banyak cerita dari kamu.` },
        { type: 'p', text: `Setelah dari sana, kita lanjut jalan-jalan. Di situ kamu berubah jadi Google Maps cantik berkat pengetahuan kamu soal jalanan di Cilegon. Setelahnya, kita juga sempat makan nasi goreng di tempat yang cukup suram. Tapi justru itu yang bikin hari itu punya banyak cerita buat diingat.` },
        { type: 'p', text: `Oh iya, ada satu pengakuan dari aku. Sebenarnya kamu udah cukup terkenal, loh, di saluran. Tapi tenang aja, aku nggak pernah nyebut nama kamu. Semua orang di sana cuma mengenal kamu sebagai "dearest paramour".` },
        {
          type: 'photo',
          src: 'assets/story/somewhere.jpg',
          alt: 'Tangkapan layar saluran Jajanan Orang Baik yang menyebut dearest paramour',
          ratio: 1080 / 1011,
          caption: ''
        },
        { type: 'p', text: `Kebanyakan foto yang aku ambil memang cuma foto makanan. Kayak waktu di Mantang Terindah, di mana kamu cuma ikut-ikutan fomo dan akhirnya makanan sama minumannya malah nggak kemakan. Terus ada juga waktu kita makan mi yamin. Waktu itu aku lagi kepengen banget nyobain, bahkan sempat punya rencana makan di rooftop-nya, meskipun akhirnya kita malah makan di lantai dasar. Dan bodohnya, aku lupa bilang kalau mienya nggak usah pakai sayuran.` },
        { type: 'p', text: `Terus ini yang paling bikin gigi aku kering, waktu kita makan ramen dan nyobain sushi untuk pertama kalinya. Kamu tiba-tiba nge-tag aku, dan rasanya seneng banget, bahkan mungkin lebih seneng daripada waktu keterima UTBK di FT ITB. WKWK.` },
        { type: 'p', text: `Ada satu pengalaman lucu yang kayaknya bakal terus aku ingat setelah makan ramen hari itu. Kita sempat nyasar gara-gara ada perbaikan jalan, terus malah diikutin sama ibu-ibu yang ngira kita tahu jalan. Padahal kita sendiri juga sama-sama nggak tahu harus ke mana.` },
        {
          type: 'envelope',
          envelopeTo: 'untuk kamu',
          openPrompt: 'Buka amplopnya',
          openedPrompt: 'Surat sedang dibuka',
          greeting: '',
          body: `Aku harap kamu selalu bisa kayak malam itu. Karena meskipun kadang jalan yang kita lewati nggak sesuai sama yang kita mau, kamu tetap nemenin aku dan kita masih bisa ngetawain semuanya bareng.`,
          signature: '[NAMAMU]',
          closeButtonLabel: 'Masukkan lagi ke amplop'
        }
      ]
    },

    {
      id: 'ch4',
      layout: 'band',
      band: 'cornflower',
      tocTitle: 'I Hope You Know',
      tabLabel: 'Chapter IV: I Hope You Know',
      tabShort: 'Ch. IV',
      tabMini: 'IV',
      color: '#5F7BD6',
      tabInk: '#FFF6E6',
      heading: 'CHAPTER IV',
      title: 'I Hope You Know',
      blocks: [
        { type: 'p', text: `Aku tahu mungkin apa yang kita jalanin selama ini terasa terlalu lama dan terlalu bertele-tele buat kamu. Tapi kayak yang selalu aku bilang, sebenernya aku nggak pernah bingung soal keinginanku untuk sama kamu. Aku cuma pengen memastikan apakah aku benar-benar orang yang kamu mau. Jadi, semua yang aku lakuin sampai saat ini juga merupakan bentuk usaha aku buat bikin kamu yakin.` },
        { type: 'p', text: `Kamu pernah bilang kalau kamu pengen dicintai, tapi di saat yang sama kamu takut seseorang bakal menyesal setelah tahu seberapa berantakannya diri kamu. Takut kalau pada akhirnya orang itu menyesal karena udah memilih kamu.` },
        { type: 'p', text: `Tapi aku nggak pernah takut akan hal itu. Aku tahu semua orang pasti punya kekurangan, begitu juga aku. Bahkan kalau kamu ceritain semua hal buruk tentang diri kamu, aku tetap pengen jadi orang yang menerima kamu. Bukan karena aku nganggep kamu sempurna, tapi karena menurut aku kamu nggak harus jadi sempurna buat bisa dicintai.` },
        { type: 'p', text: `Aku juga pengen jadi orang yang bisa bikin kamu jatuh cinta tanpa harus terus-terusan mempertanyakan apa yang kurang dari diri kamu. Aku pengen kamu bisa jadi diri sendiri tanpa harus takut kalau kekurangan kamu bakal bikin aku berubah pikiran. Aku mau kamu tahu kalau kamu nggak perlu selalu punya alasan buat merasa pantas dicintai.` },
        { type: 'p', text: `Tapi kalau pada akhirnya ternyata aku memang bukan orang yang kamu inginkan, aku bakal berusaha mengerti. Jangan pernah merasa bersalah atau berutang budi atas semua yang aku lakuin selama ini. Karena selama ada kamu, tanpa sadar ada banyak hal baik yang ikut datang ke hidup aku.` },
        { type: 'p', text: `Kamu bikin aku punya semangat baru, kamu ngasih warna lain di hidup aku. Kamu benar-benar mengubah banyak hal dalam hidup pria ini.` },
        {
          type: 'quote',
          text: `Every place that I go, every rose that I touch, it's always you.`
        },
        {
          type: 'herbarium',
          slotLabel: 'tempel di sini',
          hint: 'klik bunganya'
        }
      ]
    },

    {
      id: 'ch5',
      layout: 'band',
      band: 'cobalt',
      tocTitle: 'Someday, Somewhere',
      tabLabel: 'Chapter V: Someday, Somewhere',
      tabShort: 'Ch. V',
      tabMini: 'V',
      color: '#2B4AA8',
      tabInk: '#FFF6E6',
      heading: 'CHAPTER V',
      title: 'Someday, Somewhere',
      blocks: [
        { type: 'p', text: `Semenjak kenal kamu, aku jadi tahu banyak hal, mulai dari jalan yang belum pernah aku lewati, makanan yang belum pernah aku coba, sampai tempat yang belum pernah aku singgahi. Karena itu, sekarang aku punya keinginan untuk pergi ke tempat yang jauh, nemuin banyak cerita di jalan, dan nyobain makanan yang nggak pernah kepikiran buat dicoba.` },
        { type: 'p', text: `Aku nggak tahu akan ada berapa banyak tempat yang nantinya aku kunjungi atau berapa banyak cerita yang akan aku buat. Tapi aku berharap, di setiap rencana yang belum terlaksana itu, masih ada kita di dalamnya. Semoga masih ada banyak kesempatan untuk pergi lebih jauh, mencoba hal-hal baru, dan menemukan banyak hal menyenangkan bersama.` },
        { type: 'p', text: `Kayaknya masih banyak hal yang belum aku tahu tentang dunia ini, begitu juga tentang kamu. Jadi, aku harap kita masih punya cukup banyak waktu untuk saling mengenal, bertukar cerita, dan sesekali tersesat di tempat-tempat yang bahkan belum pernah kita rencanakan.` }
      ]
    },

    {
      id: 'ch6',
      layout: 'pause',
      tocTitle: 'The Next Chapter',
      tabLabel: 'Chapter VI: The Next Chapter',
      tabShort: 'Ch. VI',
      tabMini: 'VI',
      heading: 'CHAPTER VI',
      title: 'The Next Chapter',
      color: '#E0533A',
      tabInk: '#FFF6E6',
      // Kertas di halaman setelah judul Chapter VI
      note: {
        lines: ['This chapter is waiting to be written.', "Ask the author what's next."],
        tocButtonLabel: 'Ke daftar isi',
        closeButtonLabel: 'Tutup buku'
      }
    }
  ],

  /**
   * PAMERAN (dibuka dari tombol di dalam lipatan Chapter II)
   * Tiap karya: src foto, judul plakat, dan medium. Urutan = urutan di dinding galeri.
   */
  museum: {
    kicker: 'Pameran Tunggal',
    title: 'Agni',
    subtitle: 'Mahakarya yang bikin Mona Lisa nangis',
    meta: '17 karya · Koleksi pribadi Alfitra N.M · 2026',
    enterHint: 'geser atau pakai tombol panah untuk keliling galeri',
    artist: 'Agni',
    year: '2026',
    exitLabel: 'Keluar dari pameran',
    prevLabel: 'Karya sebelumnya',
    nextLabel: 'Karya berikutnya',
    closingTitle: 'Terima kasih sudah berkunjung.',
    closingNote: 'Dilarang menyentuh karya. Kecuali sudah dapat izin dari kurator.',
    backLabel: 'Kembali ke buku',
    works: [
      { src: 'assets/story/pameran/pameran-01.jpg', title: 'Potret dengan Kacamata Bulat', medium: 'Kamera depan di atas kenyataan' },
      { src: 'assets/story/pameran/pameran-02.jpg', title: 'Studi Manyun, No. 1', medium: 'Medium campuran: gemas dan cantik' },
      { src: 'assets/story/pameran/pameran-03.jpg', title: 'Senyum Tipis di Bawah Lampu Kuning', medium: 'Cahaya seadanya, hasil luar biasa' },
      { src: 'assets/story/pameran/pameran-04.jpg', title: 'Studi Manyun, No. 2', medium: 'Medium campuran: gemas dan cantik' },
      { src: 'assets/story/pameran/pameran-05.jpg', title: 'Navy, Hangat', medium: 'Kamera depan di atas kenyataan' },
      { src: 'assets/story/pameran/pameran-06.jpg', title: 'Tatapan yang Bikin Salah Tingkah', medium: 'Tatapan langsung ke hati kurator' },
      { src: 'assets/story/pameran/pameran-07.jpg', title: 'Senyum Malu-Malu', medium: 'Cahaya seadanya, hasil luar biasa' },
      { src: 'assets/story/pameran/pameran-08.jpg', title: 'Close-Up Tanpa Izin Kurator', medium: 'Jarak dekat, efek maksimal' },
      { src: 'assets/story/pameran/pameran-09.jpg', title: 'Senyum di Depan Mural', medium: 'Kamera depan di atas kenyataan' },
      { src: 'assets/story/pameran/pameran-10.jpg', title: 'Tanpa Kacamata, Tetap Mahakarya', medium: 'Kecantikan, tanpa aksesori' },
      { src: 'assets/story/pameran/pameran-11.jpg', title: 'Mode Kalem', medium: 'Cahaya seadanya, hasil luar biasa' },
      { src: 'assets/story/pameran/pameran-12.jpg', title: 'Abu-Abu Nggak Pernah Semenarik Ini', medium: 'Kamera depan di atas kenyataan' },
      { src: 'assets/story/pameran/pameran-13.jpg', title: 'Abu-Abu, Bagian Kedua', medium: 'Sekuel yang sama bagusnya' },
      { src: 'assets/story/pameran/pameran-14.jpg', title: 'Siang Hari di Bawah Pohon', medium: 'Cahaya matahari asli' },
      { src: 'assets/story/pameran/pameran-15.jpg', title: 'Langit Biru, Kerudung Navy', medium: 'Cahaya matahari asli' },
      { src: 'assets/story/pameran/pameran-16.jpg', title: 'Melet, Edisi Kacamata', medium: 'Medium campuran: gemas dan cantik' },
      { src: 'assets/story/pameran/pameran-17.jpg', title: 'Melet di Antara Daun', medium: 'Medium campuran: gemas dan iseng' }
    ]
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
