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
    greeting: "Hey, my favorite person!",
    subheading: "I made something special for you...",
    envelopeHint: "Tap the envelope to open",
    revealTitle: "Happy 1 Month Anniversary!",
    revealSubtitle: "A tiny universe of us, made just for you.",
    cta: "Open Your Surprise",
  },

  // ---------------------------------------------------------------------------
  // PAGE 2 — Our Little Story (edit dates and your story below)
  // ---------------------------------------------------------------------------
  ourStory: {
    eyebrow: "Chapter 01 · The Beginning",
    title: "How It All Started",
    intro:
      "It started with one conversation that felt a little different from all the rest. Somewhere between the laughs and the late-night messages, everything quietly became warmer.",
    milestones: [
      {
        date: "Nov 20, 2026", // ← change to the day you first met
        label: "The First Hello",
        note: "The day my ordinary suddenly got a little brighter.",
      },
      {
        date: "Nov 26, 2026", // ← change to the day you got together
        label: "The Day We Became Us",
        note: "When 'you and me' became my favorite thing to say.",
      },
      {
        date: "Dec 26, 2026", // ← change to your anniversary date
        label: "One Month Later",
        note: "Thirty days of smiles, and I still get butterflies.",
      },
    ],
    quote: "And somehow, one month feels like both a blink and a whole lifetime.",
  },

  // ---------------------------------------------------------------------------
  // PAGE 3 — A Month With You (Spotify Wrapped-style stats)
  // ---------------------------------------------------------------------------
  statsEyebrow: "Chapter 02 · Wrapped",
  statsTitle: "30 Days, Countless Memories",
  statsSubtitle: "A little data, a lot of feelings.",
  stats: [
    {
      number: 1,
      label: "month together",
      detail: "The best chapter I've ever lived.",
      theme: "burgundy",
    },
    {
      symbol: "∞",
      label: "countless reasons to smile",
      detail: "Your laugh is still my favorite sound.",
      theme: "blush",
    },
    {
      symbol: "∞",
      label: "endless memories",
      detail: "And we've only just begun collecting them.",
      theme: "lavender",
    },
    {
      number: 1,
      label: "person who makes my days better",
      detail: "You. Always you. 🌷",
      theme: "cream",
    },
  ] satisfies StoryStat[],

  // ---------------------------------------------------------------------------
  // PAGE 4 — Our Memories
  // Replace `public/images/memory-01.png` ... `memory-08.png` with your photos
  // (JPG/PNG/WebP all work — just update `src` if you change the extension).
  // ---------------------------------------------------------------------------
  memoriesEyebrow: "Chapter 03 · The Album",
  memoriesTitle: "Little Moments, Big Memories",
  memoriesSubtitle: "Tap any photo to see it up close.",
  memories: [
    {
      src: "/images/memory-01.png",
      caption: "The very first smile",
      tag: "Day 01",
      tall: true,
    },
    {
      src: "/images/memory-02.png",
      caption: "Our first coffee date",
      tag: "Day 03",
    },
    {
      src: "/images/memory-03.png",
      caption: "That walk we didn't want to end",
      tag: "Day 07",
    },
    {
      src: "/images/memory-04.png",
      caption: "Late night talks",
      tag: "Day 11",
    },
    {
      src: "/images/memory-05.png",
      caption: "You, laughing at my joke",
      tag: "Day 15",
    },
    {
      src: "/images/memory-06.png",
      caption: "Little surprises",
      tag: "Day 19",
      tall: true,
    },
    {
      src: "/images/memory-07.png",
      caption: "Golden hour with you",
      tag: "Day 24",
    },
    {
      src: "/images/memory-08.png",
      caption: "Still my favorite view",
      tag: "Day 30",
    },
  ] satisfies Memory[],

  // ---------------------------------------------------------------------------
  // PAGE 5 — Things I Love About You (tap each card to flip)
  // ---------------------------------------------------------------------------
  loveEyebrow: "Chapter 04 · Reasons",
  loveTitle: "A Few Things I Love About You",
  loveSubtitle: "Tap a card to uncover a little secret.",
  loveNotes: [
    {
      teaser: "Your smile",
      reason:
        "The way your whole face lights up when you laugh — it makes even the most ordinary day feel like something worth remembering.",
      icon: "smile",
    },
    {
      teaser: "Your heart",
      reason:
        "You care so deeply about the people you love, and somehow you make me feel like I'm the luckiest person in the room.",
      icon: "heart",
    },
    {
      teaser: "Our little talks",
      reason:
        "Whether it's 2 minutes or 2 hours, talking to you always feels like coming home.",
      icon: "coffee",
    },
    {
      teaser: "The way you listen",
      reason:
        "You make me feel truly heard, even when my words come out messy. That means more than you know.",
      icon: "star",
    },
    {
      teaser: "Your quirks",
      reason:
        "Every tiny habit, every random thought, every silly inside joke — I adore all of it. Especially the parts only we get.",
      icon: "sparkles",
    },
    {
      teaser: "Just being you",
      reason:
        "I don't need you to be anything else. Being exactly who you are is already my favorite thing in the world.",
      icon: "flower",
    },
  ] satisfies LoveNote[],

  // ---------------------------------------------------------------------------
  // PAGE 6 — Interactive Question
  // ---------------------------------------------------------------------------
  question: {
    eyebrow: "One little question",
    title: "Will you spend more months with me?",
    yesLabel: "YES ❤️",
    noLabel: "NO 💔",
    teases: [
      "Nice try, but... 💕",
      "Are you sure about that? 👀",
      "Hmm, the YES button looks nicer ✨",
      "Nope, not today! 😉",
      "My heart says try again 💗",
      "Catch it if you can~ 🏃‍♀️",
    ],
    celebration: "YAYYY! Here's to more memories with you! ❤️",
    celebrationSub: "Best answer ever. I'm so happy you're mine.",
    continueLabel: "Continue",
  },

  // ---------------------------------------------------------------------------
  // PAGE 7 — A Letter For You
  // Edit `body` freely — line breaks are preserved.
  // ---------------------------------------------------------------------------
  letter: {
    eyebrow: "Chapter 05 · From My Heart",
    title: "A Little Letter For My Favorite Person",
    date: "One month in",
    salutation: "My dearest you,",
    body: `Happy one month to us. 🌷

I wanted to make you something that feels a little like us — soft, a little messy, full of little surprises, and made with so much love.

This past month has been the gentlest reminder that the best things in life aren't grand gestures. They're the tiny moments: your messages in the morning, the way you laugh at the dumbest things, how comfortable it feels to just be quiet together, and the way you make me feel like I can be completely myself.

I'm so grateful you walked into my life. You make the ordinary feel magical, and you make the hard days feel a whole lot lighter. If I could bottle up how happy you make me, I'd keep it forever.

I don't know exactly what the next month holds, but I know I want to spend it with you. And the month after that. And all the little ones after those.

Thank you for being you. Thank you for being mine. Here's to us, always. ❤️`,
    signature: "Forever yours, ♡",
    readAgainLabel: "Read Again",
    skipLabel: "Show all",
  },

  // ---------------------------------------------------------------------------
  // PAGE 8 — Final Page
  // Pick your favorite photos for the closing slideshow.
  // ---------------------------------------------------------------------------
  finale: {
    eyebrow: "The Final Chapter (For Now)",
    title: "And this is just the beginning...",
    subtitle:
      "Happy 1st Month Anniversary. I can't wait to make more memories with you.",
    slideshow: [
      { src: "/images/memory-01.png", caption: "Where it all began" },
      { src: "/images/memory-04.png", caption: "My favorite kind of night" },
      { src: "/images/memory-07.png", caption: "Every moment with you" },
      { src: "/images/memory-08.png", caption: "Here's to many more ♡" },
    ],
    replayLabel: "Replay Our Story",
    footerNote: "Made with all my love, just for you.",
  },
};

export const TOTAL_SLIDES = 8;
