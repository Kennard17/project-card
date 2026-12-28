"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { SlideShell } from "@/components/SlideShell";
import { ConfettiHearts } from "@/components/ConfettiHearts";
import { story } from "@/lib/story-data";

type Props = {
  onStartMusic: () => void;
  onNext: () => void;
};

export function OpeningSlide({ onStartMusic, onNext }: Props) {
  const [opened, setOpened] = useState(false);
  const [sparks, setSparks] = useState(false);

  useEffect(() => {
    if (!sparks) return;
    const timer = setTimeout(() => setSparks(false), 2800);
    return () => clearTimeout(timer);
  }, [sparks]);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    setSparks(true);
    onStartMusic(); // Called inside a real user gesture — required by Android browsers.
  };

  return (
    <SlideShell
      decorTone="dark"
      background="bg-[radial-gradient(ellipse_at_50%_18%,#a2466d_0%,#6c1f3d_48%,#3d1024_100%)]"
      className="items-center justify-center text-center"
    >
      <ConfettiHearts active={sparks} intensity="soft" seed={7} />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.2em] text-blush uppercase backdrop-blur-md"
      >
        <Sparkles className="h-3.5 w-3.5 text-petal" />
        Untuk Satu Bulan Kita
        <Sparkles className="h-3.5 w-3.5 text-petal" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.08 }}
        className="max-w-[320px] font-serif text-[clamp(2rem,8.4vw,2.65rem)] leading-[1.1] font-semibold text-cream"
      >
        {story.opening.greeting}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="mt-3 max-w-[280px] text-sm text-blush/85"
      >
        {story.opening.subheading}
      </motion.p>

      {/* Interactive envelope */}
      <motion.button
        type="button"
        onClick={handleOpen}
        aria-label={opened ? "Envelope opened" : "Tap to open your envelope"}
        disabled={opened}
        initial={{ opacity: 0, y: 24, scale: 0.9 }}
        animate={{
          opacity: 1,
          y: opened ? -6 : [0, -6, 0],
          scale: opened ? 1.03 : 1,
        }}
        transition={{
          opacity: { duration: 0.6, delay: 0.3 },
          y: opened
            ? { type: "spring", stiffness: 200, damping: 16 }
            : { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
          scale: { type: "spring", stiffness: 220, damping: 18 },
        }}
        whileTap={opened ? undefined : { scale: 0.95 }}
        className="relative my-8 h-[156px] w-[236px] cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-petal"
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#fffaf4] via-[#fbe2ea] to-[#f3c6d6] shadow-[0_22px_50px_rgba(30,5,18,0.45)]" />

        {/* Rising letter card */}
        <motion.div
          initial={false}
          animate={{ y: opened ? -62 : 6, opacity: opened ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 170, damping: 18, delay: opened ? 0.12 : 0 }}
          className="absolute inset-x-4 top-3 flex h-[110px] flex-col items-center justify-center rounded-xl border border-rose/15 bg-ivory shadow-md"
        >
          <Heart className="mb-1 h-4 w-4 fill-rose text-rose" />
          <span className="font-serif text-sm italic text-burgundy">To my favorite person</span>
          <span className="mt-0.5 text-[9px] font-semibold tracking-[0.18em] text-rose uppercase">
            Happy Sebulan Sayaangg ♡
          </span>
        </motion.div>

        {/* Front pocket */}
        <svg viewBox="0 0 236 156" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="pocketGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fbe6ee" />
              <stop offset="100%" stopColor="#efbfd1" />
            </linearGradient>
          </defs>
          <path d="M0 156 L0 10 L118 92 L236 10 L236 156 Z" fill="url(#pocketGrad)" />
          <path d="M0 156 L118 80 L236 156 Z" fill="#f6d2df" opacity="0.85" />
          <path d="M0 10 L118 92 L236 10" fill="none" stroke="#e6a9bf" strokeWidth="1.5" opacity="0.7" />
        </svg>

        {/* Top flap */}
        <motion.svg
          viewBox="0 0 236 92"
          className={`absolute -top-0.5 left-0 h-[92px] w-full ${opened ? "z-0" : "z-20"}`}
          style={{ transformOrigin: "top center", transformPerspective: 600 }}
          initial={false}
          animate={{ rotateX: opened ? 165 : 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fff7f9" />
              <stop offset="100%" stopColor="#f3cbd9" />
            </linearGradient>
          </defs>
          <path d="M0 0 L236 0 L118 88 Z" fill="url(#flapGrad)" stroke="#e8b5c7" strokeWidth="1" />
        </motion.svg>

        {/* Wax seal */}
        <motion.span
          initial={false}
          animate={{ opacity: opened ? 0 : 1, scale: opened ? 0.4 : 1 }}
          transition={{ duration: 0.3 }}
          className="absolute top-[69px] left-1/2 z-30 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-[#b8436a] to-[#7b2344] shadow-[0_4px_12px_rgba(70,15,35,0.4)] ring-2 ring-white/40"
        >
          <Heart className="h-5 w-5 fill-blush text-blush" />
        </motion.span>

        {!opened && (
          <motion.span
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 1.6, repeat: Infinity }}
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tracking-wide text-petal/90"
          >
            {story.opening.envelopeHint}
          </motion.span>
        )}
      </motion.button>

      <motion.div
        initial={false}
        animate={{
          opacity: opened ? 1 : 0,
          y: opened ? 0 : 18,
          scale: opened ? 1 : 0.94,
        }}
        transition={{ duration: 0.55, delay: opened ? 0.25 : 0 }}
        className="flex flex-col items-center"
      >
        <h2 className="font-serif text-[clamp(1.7rem,7vw,2.2rem)] leading-tight font-semibold text-cream">
          {story.opening.revealTitle}
        </h2>
        <p className="mt-2 max-w-[270px] text-xs leading-relaxed text-blush/80">
          {story.opening.revealSubtitle}
        </p>

        <motion.button
          type="button"
          onClick={onNext}
          whileTap={{ scale: 0.96 }}
          className="mt-7 flex h-13 items-center gap-2 rounded-full bg-gradient-to-r from-petal to-blush px-6 text-sm font-bold text-plum shadow-[0_12px_28px_rgba(246,198,213,0.28)] active:scale-95"
        >
          {story.opening.cta}
          <ArrowRight className="h-4.5 w-4.5" />
        </motion.button>
      </motion.div>

      <p className="mt-2 text-center text-[10px] tracking-[0.18em] text-blush/40 uppercase">
        made with love, just for you
      </p>
    </SlideShell>
  );
}
