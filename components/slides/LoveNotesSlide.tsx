"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Coffee, Flower2, Heart, Smile, Sparkles, Star, type LucideIcon } from "lucide-react";
import { SlideShell } from "@/components/SlideShell";
import { SlideHeading } from "@/components/SlideHeading";
import { story, type LoveNote } from "@/lib/story-data";

const ICONS: Record<LoveNote["icon"], LucideIcon> = {
  sparkles: Sparkles,
  heart: Heart,
  smile: Smile,
  star: Star,
  flower: Flower2,
  coffee: Coffee,
};

const FRONT_STYLES = [
  "from-[#fbe1e9] to-[#f5c5d5]",
  "from-[#efe3fa] to-[#dcc8f0]",
  "from-[#fff0df] to-[#f8d9ca]",
  "from-[#f9e4ec] to-[#ecc0d3]",
  "from-[#e9e0f7] to-[#d6c4ec]",
  "from-[#fff5e9] to-[#f6dce3]",
];

export function LoveNotesSlide() {
  const [flipped, setFlipped] = useState<boolean[]>(() => story.loveNotes.map(() => false));
  const openedCount = flipped.filter(Boolean).length;

  const toggle = (index: number) => {
    setFlipped((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  return (
    <SlideShell
      background="bg-[linear-gradient(160deg,#fff9f4_0%,#fbe9ee_50%,#efe4f8_100%)]"
      className="justify-start"
    >
      <div className="pt-2">
        <SlideHeading
          eyebrow={story.loveEyebrow}
          title={story.loveTitle}
          subtitle={story.loveSubtitle}
        />
      </div>

      <div className="mt-3 flex justify-center">
        <span className="rounded-full border border-rose/20 bg-white/70 px-3 py-1 text-[10px] font-bold tracking-[0.12em] text-burgundy/70 uppercase">
          {openedCount} / {story.loveNotes.length} reasons uncovered
        </span>
      </div>

      <div className="mt-4 flex flex-col gap-2.5">
        {story.loveNotes.map((note, i) => {
          const Icon = ICONS[note.icon];
          const isFlipped = flipped[i];

          return (
            <motion.button
              key={note.teaser}
              type="button"
              onClick={() => toggle(i)}
              aria-pressed={isFlipped}
              aria-label={`Reason ${i + 1}: ${note.teaser}. Tap to ${isFlipped ? "hide" : "reveal"}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.1 + i * 0.06 }}
              whileTap={{ scale: 0.98 }}
              className="flip-scene h-[126px] w-full cursor-pointer rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-rose"
            >
              <motion.div
                className="flip-inner relative h-full w-full"
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Front */}
                <div
                  className={`flip-face absolute inset-0 flex items-center gap-3.5 rounded-2xl border border-white/80 bg-gradient-to-br ${FRONT_STYLES[i % FRONT_STYLES.length]} px-4 shadow-[0_8px_22px_rgba(108,31,61,0.08)]`}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/70 text-burgundy shadow-sm">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1 text-left">
                    <p className="text-[9px] font-bold tracking-[0.18em] text-burgundy/55 uppercase">
                      Reason #{String(i + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-0.5 font-serif text-lg font-semibold text-burgundy">
                      {note.teaser}
                    </p>
                    <p className="mt-0.5 text-[10px] text-burgundy/55">tap to reveal ✨</p>
                  </div>
                  <Heart className="h-4 w-4 shrink-0 fill-white/70 text-white/70" />
                </div>

                {/* Back */}
                <div className="flip-face flip-back absolute inset-0 flex flex-col justify-center rounded-2xl border border-white/50 bg-gradient-to-br from-burgundy to-[#8c2c52] px-4 py-3 text-left text-cream shadow-lg">
                  <div className="mb-1 flex items-center gap-1.5 text-petal">
                    <Heart className="h-3 w-3 fill-current" />
                    <span className="text-[9px] font-bold tracking-[0.18em] uppercase">
                      Reason #{String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-[12px] leading-[1.45] text-cream/95">{note.reason}</p>
                </div>
              </motion.div>
            </motion.button>
          );
        })}
      </div>
    </SlideShell>
  );
}
