"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { SlideShell } from "@/components/SlideShell";
import { ConfettiHearts } from "@/components/ConfettiHearts";
import { story } from "@/lib/story-data";

export function FinalSlide({ onReplay }: { onReplay: () => void }) {
  const photos = story.finale.slideshow;
  const [photoIndex, setPhotoIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPhotoIndex((i) => (i + 1) % photos.length);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [photos.length]);

  return (
    <SlideShell
      decorTone="dark"
      background="bg-[radial-gradient(ellipse_at_50%_15%,#9e456c_0%,#6c1f3d_50%,#3d1024_100%)]"
      className="items-center justify-center text-center"
    >
      <ConfettiHearts active intensity="soft" seed={99} />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-petal uppercase backdrop-blur-md"
      >
        <Sparkles className="h-3 w-3" />
        {story.finale.eyebrow}
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.08 }}
        className="mt-4 max-w-[330px] font-serif text-[clamp(1.9rem,7.8vw,2.5rem)] leading-[1.12] font-semibold text-cream"
      >
        {story.finale.title}
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.18 }}
        className="mt-2.5 max-w-[300px] text-[13px] leading-relaxed text-blush/85"
      >
        {story.finale.subtitle}
      </motion.p>

      {/* Best-moments slideshow */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.26 }}
        className="mt-6 w-full max-w-[320px]"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[26px] border-[4px] border-white/80 shadow-[0_20px_48px_rgba(25,4,15,0.4)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={photos[photoIndex].src}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <Image
                src={photos[photoIndex].src}
                alt={photos[photoIndex].caption}
                fill
                sizes="(max-width: 480px) 86vw, 320px"
                className="object-cover"
                priority={photoIndex === 0}
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum/80 via-plum/25 to-transparent px-4 pt-12 pb-3">
                <p className="font-serif text-sm italic text-cream">
                  {photos[photoIndex].caption}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              aria-label={`Show photo ${i + 1}: ${p.caption}`}
              onClick={() => setPhotoIndex(i)}
              className={`h-1.5 rounded-full transition-all active:scale-95 ${
                i === photoIndex ? "w-6 bg-petal" : "w-1.5 bg-white/35"
              }`}
            />
          ))}
        </div>
      </motion.div>

      <motion.button
        type="button"
        onClick={onReplay}
        whileTap={{ scale: 0.96 }}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-6 flex h-13 items-center gap-2 rounded-full bg-gradient-to-r from-petal to-blush px-6 text-sm font-bold text-plum shadow-[0_12px_30px_rgba(246,198,213,0.28)] active:scale-95"
      >
        <RotateCcw className="h-4 w-4" />
        {story.finale.replayLabel}
        <Heart className="h-4 w-4 fill-current" />
      </motion.button>

      <p className="mt-4 text-[10px] tracking-[0.16em] text-blush/45 uppercase">
        {story.finale.footerNote}
      </p>
    </SlideShell>
  );
}
