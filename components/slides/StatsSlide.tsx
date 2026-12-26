"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SlideShell } from "@/components/SlideShell";
import { SlideHeading } from "@/components/SlideHeading";
import { CountUp } from "@/components/CountUp";
import { story, type StoryStat } from "@/lib/story-data";

const THEMES: Record<StoryStat["theme"], string> = {
  burgundy: "bg-gradient-to-br from-[#7a2446] to-[#4d142c] text-cream",
  blush: "bg-gradient-to-br from-[#fbe3ea] to-[#f3c3d3] text-burgundy border border-white/70",
  lavender: "bg-gradient-to-br from-[#e9ddf9] to-[#d6c2ef] text-plum border border-white/70",
  cream: "bg-gradient-to-br from-[#fffaf2] to-[#fbe8dc] text-burgundy border border-white/80",
};

export function StatsSlide() {
  return (
    <SlideShell
      decorTone="dark"
      background="bg-[radial-gradient(ellipse_at_80%_0%,#8a345c_0%,#5e1a38_45%,#3c1024_100%)]"
      className="justify-center"
    >
      <SlideHeading
        eyebrow={story.statsEyebrow}
        title={story.statsTitle}
        subtitle={story.statsSubtitle}
        tone="dark"
      />

      <div className="mt-5 flex flex-col gap-3">
        {story.stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 26, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.14 + i * 0.11, ease: [0.22, 1, 0.36, 1] }}
            className={`relative flex items-center gap-4 overflow-hidden rounded-3xl px-4 py-4 shadow-[0_12px_30px_rgba(30,5,18,0.18)] ${THEMES[stat.theme]}`}
          >
            <Sparkles
              aria-hidden="true"
              className="absolute -right-3 -bottom-4 h-20 w-20 opacity-10"
            />

            <div className="flex w-[78px] shrink-0 items-center justify-center font-serif text-[3.4rem] leading-none font-bold">
              {stat.number !== undefined ? (
                <CountUp value={stat.number} />
              ) : (
                <motion.span
                  initial={{ scale: 0.3, opacity: 0, rotate: -20 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.3 + i * 0.1 }}
                >
                  {stat.symbol}
                </motion.span>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[9px] font-bold tracking-[0.2em] uppercase opacity-65">
                Stat 0{i + 1}
              </p>
              <h2 className="mt-0.5 font-serif text-[18px] leading-[1.15] font-semibold">
                {stat.label}
              </h2>
              <p className="mt-1 text-[11px] leading-snug opacity-75">{stat.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="mt-4 text-center text-[11px] text-petal/70">
        *officially unscientific, 100% from the heart ♡
      </p>
    </SlideShell>
  );
}
