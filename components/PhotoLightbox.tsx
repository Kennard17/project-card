"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Memory } from "@/lib/story-data";

type Props = {
  memories: Memory[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
};

export function PhotoLightbox({ memories, index, onClose, onChange }: Props) {
  const touchStartX = useRef<number | null>(null);
  const isOpen = index !== null;

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && index !== null) onChange((index + 1) % memories.length);
      if (e.key === "ArrowLeft" && index !== null) onChange((index - 1 + memories.length) % memories.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, index, memories.length, onClose, onChange]);

  const current = index !== null ? memories[index] : null;

  return (
    <AnimatePresence>
      {current && index !== null && (
        <motion.div
          data-no-swipe
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(dx) > 55) {
              onChange((index + (dx < 0 ? 1 : -1) + memories.length) % memories.length);
            }
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-plum/95 px-4 backdrop-blur-lg"
        >
          <div
            className="flex w-full max-w-[460px] items-center justify-between pb-4 text-white/85"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs font-semibold tracking-[0.16em] uppercase">
              {String(index + 1).padStart(2, "0")} / {String(memories.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 active:scale-95"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <motion.div
            key={current.src}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square w-full max-w-[420px] overflow-hidden rounded-3xl border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={current.src}
              alt={current.caption}
              fill
              sizes="(max-width: 480px) 92vw, 420px"
              className="object-cover"
              priority
            />
          </motion.div>

          <div
            className="mt-5 flex w-full max-w-[420px] items-center justify-between gap-3 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => onChange((index - 1 + memories.length) % memories.length)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <div className="min-w-0 flex-1 text-center">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-petal uppercase">
                {current.tag}
              </p>
              <p className="mt-0.5 truncate font-serif text-lg italic">{current.caption}</p>
            </div>

            <button
              type="button"
              aria-label="Next photo"
              onClick={() => onChange((index + 1) % memories.length)}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 active:scale-95"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
