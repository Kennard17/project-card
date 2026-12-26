"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Camera } from "lucide-react";
import { SlideShell } from "@/components/SlideShell";
import { SlideHeading } from "@/components/SlideHeading";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { story } from "@/lib/story-data";

const TILTS = ["-rotate-1", "rotate-1", "rotate-[-0.5deg]", "rotate-[1.5deg]", "-rotate-[1deg]", "rotate-0", "rotate-1", "-rotate-1"];

export function MemoriesSlide() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const memories = story.memories;

  return (
    <SlideShell
      background="bg-[linear-gradient(155deg,#fff7f0_0%,#fdeef2_55%,#f2e2f6_100%)]"
      className="justify-start"
    >
      <div className="pt-2">
        <SlideHeading
          eyebrow={story.memoriesEyebrow}
          title={story.memoriesTitle}
          subtitle={story.memoriesSubtitle}
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-4 grid grid-cols-2 gap-2.5"
        style={{ gridAutoRows: "124px", gridAutoFlow: "dense" }}
      >
        {memories.map((memory, i) => (
          <motion.button
            key={memory.src}
            type="button"
            onClick={() => setLightboxIndex(i)}
            aria-label={`Open photo: ${memory.caption}`}
            initial={{ opacity: 0, y: 18, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.12 + i * 0.055, ease: [0.22, 1, 0.36, 1] }}
            whileTap={{ scale: 0.97 }}
            className={`group flex flex-col overflow-hidden rounded-2xl border-[3px] border-white bg-white text-left shadow-[0_8px_20px_rgba(108,31,61,0.1)] ${memory.tall ? "row-span-2" : ""} ${TILTS[i % TILTS.length]}`}
          >
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-t-xl bg-blush">
              <Image
                src={memory.src}
                alt={memory.caption}
                fill
                sizes="(max-width: 480px) 46vw, 210px"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                loading={i < 4 ? "eager" : "lazy"}
              />
              <span className="absolute top-1.5 left-1.5 rounded-full bg-white/80 px-2 py-0.5 text-[9px] font-bold tracking-wider text-burgundy uppercase backdrop-blur-sm">
                {memory.tag}
              </span>
            </div>
            <div className="flex items-center gap-1 px-2 py-1.5">
              <Camera className="h-2.5 w-2.5 shrink-0 text-rose" />
              <span className="truncate text-[10px] font-medium text-ink/75">
                {memory.caption}
              </span>
            </div>
          </motion.button>
        ))}
      </motion.div>

      <p className="mt-4 text-center text-[11px] text-burgundy/50">
        {memories.length} little moments, one big feeling ♡
      </p>

      <PhotoLightbox
        memories={memories}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={setLightboxIndex}
      />
    </SlideShell>
  );
}
