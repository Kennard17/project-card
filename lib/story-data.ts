/**
 * ✨ EDIT EVERYTHING HERE ✨
 * This is the single source of truth for the whole experience.
 * Change the dates, captions, reasons, letter, and image paths here —
 * then drop your own photos into `public/images/` with the same filenames.
 */

export type Memory = {
  src: string;
  caption: string;
  tag: string;
  /** Layout hint used by the collage grid */
  tall?: boolean;
};

export type LoveNote = {
  teaser: string;
  reason: string;
  icon: "sparkles" | "heart" | "smile" | "star" | "flower" | "coffee";
};

export type StoryStat = {
  /** Big animated number, when the stat is numeric */
  number?: number;
  /** Big text used instead of a number (e.g. ∞) */
  symbol?: string;
  label: string;
  detail: string;
  theme: "burgundy" | "blush" | "lavender" | "cream";
};

export const story = {
  // ---------------------------------------------------------------------------
  // Names & general
  // ---------------------------------------------------------------------------
  recipientName: "My Favorite Person",
  senderName: "Yours, always",
  chapterLabel: "Our 1 Month Story",

  // ---------------------------------------------------------------------------
  // PAGE 1 — Opening
  // ---------------------------------------------------------------------------
  opening: {
    greeting: "Hay My Biniii",
    subheading: "Kali ini aku buatin kamu sesuatu",
    envelopeHint: "Klik dong suratnyaaa",
    revealTitle: "Selamat 1 Bulan Yaa sayaangg",
    revealSubtitle: "Aku buat ini cuma buat kamuuu",
    cta: "Buka surprisenyaaa",
  },

  // ---------------------------------------------------------------------------
  // PAGE 2 — Our Little Story (edit dates and your story below)
  // ---------------------------------------------------------------------------
  ourStory: {
    eyebrow: "Chapter 01 · The Beginning",
    title: "Dimana Semuanya Dimulai",
    intro:
      "Kamu bukan seseorang yang baru dihidup aku, kamu ibarat lembaran buku yang sempat aku abaikan dulu.",
    milestones: [
      {
        date: "September, 2026", // ← change to the day you first met
        label: "Pertemuan Kembali",
        note: "Untungnya, semesta mempertemukan kita lagi ya sayang :)",
      },
      {
        date: "Oktober 31, 2026", // ← change to the day you got together
        label: "Aku Beraniin Diri",
        note: "Akhirnya kita break 'no contact' itu setelah 7 tahun.",
      },
      {
        date: "November 27, 2026", // ← change to your anniversary date
        label: "Ketika Kita akhirnya jadi 'kita'",
        note: "Aku akhirnya coba buat confess perasaan aku ke kamu.",
      },
      {
        date: "Desember 27, 2026", // ← change to your anniversary date
        label: "Sebulan Sama Kamu",
        note: "Sebulan aku ga pernah seindah ini sebelum sebelumnya sayaanggg.",
      },
    ],
    quote: "Dan somehow, aku ngerasa sebulan berasa cepat dan indah secara bersamaan.",
  },

  // ---------------------------------------------------------------------------
  // PAGE 3 — A Month With You (Spotify Wrapped-style stats)
  // ---------------------------------------------------------------------------
  statsEyebrow: "Chapter 02 · Wrapped",
  statsTitle: "30 Hari, Memori Yang Gak Terhitung",
  statsSubtitle: "wahhh banyak banget dehh pokoknyaaa",
  stats: [
    {
      number: 1,
      label: "Sebulan Bersama",
      detail: "Aku udah ngerasain banyak hal indah sama kamu.",
      theme: "burgundy",
    },
    {
      symbol: "∞",
      label: "Always Buat Aku Senyum",
      detail: "Your laugh is still my favorite sound.",
      theme: "blush",
    },
    {
      symbol: "∞",
      label: "Memori Kita",
      detail: "Kita selalu ngelakuin sesuatu yang akan kita inget selamanyaaa.",
      theme: "lavender",
    },
    {
      number: 1,
      label: "Seseorang yang akan selalu aku cari-cari",
      detail: "Kamu. Ya cuma kamu Namira Zaviola. 🌷",
      theme: "cream",
    },
  ] satisfies StoryStat[],

  // ---------------------------------------------------------------------------
  // PAGE 4 — Our Memories
  // Replace `public/images/memory-01.png` ... `memory-08.png` with your photos
  // (JPG/PNG/WebP all work — just update `src` if you change the extension).
  // ---------------------------------------------------------------------------
  memoriesEyebrow: "Chapter 03 · The Album",
  memoriesTitle: "Ehh, ada sedikit dari isi galeri kita nihh",
  memoriesSubtitle: "klik fotonya kalo mau liat fullnya.",
  memories: [
    {
      src: "/images/memory-01.jpeg",
      caption: "First time potobooth masih malu",
      tag: "",
      tall: true,
    },
    {
      src: "/images/memory-02.jpeg",
      caption: "Fm after muterin gintung",
      tag: "",
    },
    {
      src: "/images/memory-03.jpeg",
      caption: "Pap pertama dari kamu",
      tag: "",
    },
    {
      src: "/images/memory-04.jpeg",
      caption: "Koptree nih tiba tiba",
      tag: "",
    },
    {
      src: "/images/memory-05.jpeg",
      caption: "First flower ceunahh, semoga suka :)",
      tag: "",
    },
    {
      src: "/images/memory-06.jpeg",
      caption: "Blok emmm lagiiii",
      tag: "",
      tall: true,
    },
    {
      src: "/images/memory-07.jpeg",
      caption: "Photobooth favorit aku",
      tag: "",
    },
    {
      src: "/images/memory-08.jpeg",
      caption: "Laundry date",
      tag: "",
    },
  ] satisfies Memory[],

  // ---------------------------------------------------------------------------
  // PAGE 5 — Things I Love About You (tap each card to flip)
  // ---------------------------------------------------------------------------
  loveEyebrow: "Chapter 04 · Reasons",
  loveTitle: "Beberapa hal yang aku suka dari kamu",
  loveSubtitle: "Tap kartunya buat liat isinya.",
  loveNotes: [
    {
      teaser: "Senyum Kamu",
      reason:
        "Aku ga pernah nemu senyum seindah ini sebelumnya, senyum yang selalu buat aku kangen walaupun aku udah sering liatnya.",
      icon: "smile",
    },
    {
      teaser: "Hati Kamu",
      reason:
        "Kamu yang seperhatian itu sama aku bikin aku ngerasa aku orang paling beruntung di duniaaa.",
      icon: "heart",
    },
    {
      teaser: "Obrolan Kita",
      reason:
        "Apapun topiknya, dimanapun kita ngobrol, ngobrol sama kamu adalah moment yang selalu aku tunggu.",
      icon: "coffee",
    },
    {
      teaser: "Cara Kamu Dengerin",
      reason:
        "Kamu selalu dengerin cerita atau keluh kesah aku walau kadang bikin kamu sendiri bingung HEHEHEHE.",
      icon: "star",
    },
    {
      teaser: "Asbunnya Kamu",
      reason:
        "Walaupun aku selalu keliatan kesel kalo kamu ngomong 'apantat', sebenernya aku seneng tau sayangg digituin sama kamuu.",
      icon: "sparkles",
    },
    {
      teaser: "Jadi Diri Sendiri",
      reason:
        "Kamu ga perlu jadi orang lain yaaa sayaanggg, aku selalu cinta sama kamu mau gimana pun mood kamu :).",
      icon: "flower",
    },
  ] satisfies LoveNote[],

  // ---------------------------------------------------------------------------
  // PAGE 6 — Interactive Question
  // ---------------------------------------------------------------------------
  question: {
    eyebrow: "Satu Pertanyaan Terakhir",
    title: "Bulan Selanjutnya Tetap Mau Sama Aku?",
    yesLabel: "YES ❤️",
    noLabel: "NO 💔",
    teases: [
      "IHHH macaacii ga mauu... 💕",
      "Beneran no nihh? 👀",
      "Hmm, keknya kamu salah klik deh ✨",
      "Wopp, tak dapat tangkap! 😉",
      "Kata hati aku coba lagi 💗",
      "Masih gabisaaa~ 🏃‍♀️",
    ],
    celebration: "YAYYY! Terus sama aku ya dibulan berikutnya! ❤️",
    celebrationSub: "Jawaban terbaik! I'm so happy you're mine.",
    continueLabel: "Lanjuttt",
  },

  // ---------------------------------------------------------------------------
  // PAGE 7 — A Letter For You
  // Edit `body` freely — line breaks are preserved.
  // ---------------------------------------------------------------------------
  letter: {
    eyebrow: "Chapter 05 · From My Heart",
    title: "Sedikit Kata Buat 1 Bulan Kita",
    date: "One month in",
    salutation: "Buat Cantiknya Aku,",
    body: `Happy one month to us. 🌷

Aku ga jago buat nulis surat panjang, tapi buat kamu pasti akan aku coba. Sama seperti hal lain, akan selalu aku usahakan buat kamu.

Sebulan ini mengingatkan aku bahwa hal indah kadang selalu dateng tiba tiba. Dan juga hal indah bukan berarti ga ada naik turun di dalamnya, kita pernah debat, kamu marah, namun pada akhirnya kita selalu sama sama lagi.

Aku sangat bersyukur kamu datang di hidup aku sayangg, ga pernah aku bayangin sebelumnya gimana aku jalanin sisa tahun ini tanpa kamu. Dari random DM di sore-sore, sekarang kamu berarti banget buat aku.

Aku ga tau bagaimana bulan bulan kedepan akan berjalan, toh kita juga ga bisa ngeramal kan? Selalu temenin aku yaa sayaangg walau ada apapun di depan nanti, aku selalu percaya kamu bakal ada di sisi aku selamanyaaa.

Thank you for being you. Thank you for being mine. Here's to us, always. ❤️`,
    signature: "Forever yours, ♡",
    readAgainLabel: "Baca Lagi",
    skipLabel: "Lihat Semua",
  },

  // ---------------------------------------------------------------------------
  // PAGE 8 — Final Page
  // Pick your favorite photos for the closing slideshow.
  // ---------------------------------------------------------------------------
  finale: {
    eyebrow: "The Final Chapter (For Now)",
    title: "Dan ini semua baru awal...",
    subtitle:
      "Happy sebulan sayangku. Aku ga sabar buat bulan seterusnya sama kamu.",
    slideshow: [
      { src: "/images/memory-01.jpeg", caption: "Where it all began" },
      { src: "/images/memory-04.jpeg", caption: "My favorite kind of night" },
      { src: "/images/memory-07.jpeg", caption: "Every moment with you" },
      { src: "/images/memory-08.jpeg", caption: "Here's to many more ♡" },
    ],
    replayLabel: "Mulai dari awal",
    footerNote: "Made with all my love, just for you.",
  },
};

export const TOTAL_SLIDES = 8;
