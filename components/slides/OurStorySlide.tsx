"use client";

import { motion } from "framer-motion";
import { CalendarHeart, Flower2, Heart } from "lucide-react";
import { SlideShell } from "@/components/SlideShell";
import { SlideHeading } from "@/components/SlideHeading";
import { story } from "@/lib/story-data";

const content = story.ourStory;

export function OurStorySlide() {
  return (
    <SlideShell
      background="bg-[linear-gradient(165deg,#fffaf3_0%,#fff1ec_45%,#f9dfe7_100%)]"
      className="justify-start"
    >
      <div className="pt-3">
        <SlideHeading
          eyebrow={content.eyebrow}
          title={content.title}
          align="left"
        />
      </div>

      {/* Editorial intro */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.1 }}
        className="relative mt-5 rounded-2xl border border-rose/15 bg-white/65 p-4 shadow-sm backdrop-blur-md"
      >
        <span
          aria-hidden="true"
          className="absolute -top-3 left-3 font-serif text-5xl leading-none text-petal/80"
        >
          “
        </span>
        <p className="mt-1 font-serif text-[15px] leading-[1.65] italic text-ink/85">
          {content.intro}
        </p>
        <div className="mt-2 flex justify-end">
          <Flower2 className="h-4 w-4 text-rose/70" />
        </div>
      </motion.div>

      {/* Timeline */}
      <div className="relative mt-7 pl-2">
        <div
          aria-hidden="true"
          className="absolute top-3 bottom-5 left-[21px] w-px bg-gradient-to-b from-rose/60 via-petal/70 to-lavender/60"
        />

        <div className="space-y-5">
          {content.milestones.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.13 }}
              className="relative flex gap-4"
            >
              <div className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white bg-gradient-to-br from-rose to-burgundy text-cream shadow-md">
                {i === 2 ? (
                  <Heart className="h-4 w-4 fill-current" />
                ) : (
                  <CalendarHeart className="h-4 w-4" />
                )}
              </div>

              <div className="min-w-0 flex-1 rounded-2xl border border-rose/12 bg-white/70 px-4 py-3 shadow-[0_6px_20px_rgba(108,31,61,0.05)]">
                <p className="text-[10px] font-bold tracking-[0.16em] text-rose uppercase">
                  {m.date}
                </p>
                <h2 className="mt-0.5 font-serif text-base font-semibold text-burgundy">
                  {m.label}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-ink/65">{m.note}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Editorial pull-quote */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.62 }}
        className="mt-6 rounded-2xl bg-gradient-to-r from-burgundy to-[#8a2d52] px-5 py-4 text-center text-cream shadow-lg"
      >
        <p className="font-serif text-[15px] leading-relaxed italic">
          {content.quote}
        </p>
      </motion.div>
    </SlideShell>
  );
}
