"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Flower2, Heart, RotateCcw, Stamp } from "lucide-react";
import { SlideShell } from "@/components/SlideShell";
import { SlideHeading } from "@/components/SlideHeading";
import { story } from "@/lib/story-data";

const letter = story.letter;
const fullText = letter.body;

function LetterContent({ onReplay }: { onReplay: () => void }) {
  const [count, setCount] = useState(0);
  const [skip, setSkip] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const done = skip || count >= fullText.length;

  useEffect(() => {
    if (done) return;
    const timer = window.setInterval(() => {
      setCount((c) => Math.min(fullText.length, c + 2));
    }, 22);
    return () => window.clearInterval(timer);
  }, [done]);

  useEffect(() => {
    if (!done && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [count, done]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 22, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: -0.5 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="letter-paper relative mt-4 rounded-[22px] px-5 pt-6 pb-5"
      >
        {/* Washi tape */}
        <div
          aria-hidden="true"
          className="absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-2 rounded-sm bg-petal/55 backdrop-blur-sm"
        />

        {/* Postage stamp corner */}
        <div className="absolute top-4 right-4 flex h-11 w-10 flex-col items-center justify-center rounded-sm border border-dashed border-rose/45 bg-blush/45 text-rose/75">
          <Stamp className="h-4 w-4" />
          <span className="mt-0.5 text-[7px] font-bold tracking-wider uppercase">1 mo</span>
        </div>

        <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-rose/70 uppercase">
          {letter.date}
        </p>

        <div
          ref={scrollRef}
          className="soft-scroll max-h-[48vh] min-h-[230px] overflow-y-auto pr-1 text-[13px] leading-[32px] whitespace-pre-wrap text-ink/90"
        >
          <p className="font-serif text-[15px] italic text-burgundy">{letter.salutation}</p>
          <p className="mt-3">{fullText.slice(0, done ? fullText.length : count)}</p>
          {!done && (
            <span
              aria-hidden="true"
              className="typing-caret ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-rose align-baseline"
            />
          )}
        </div>

        {done && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-4 flex items-center justify-between border-t border-dashed border-rose/25 pt-3"
          >
            <div className="flex items-center gap-1.5 text-rose/70">
              <Flower2 className="h-4 w-4" />
              <span className="font-serif text-sm italic text-burgundy">{letter.signature}</span>
            </div>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-rose to-burgundy text-blush shadow-md">
              <Heart className="h-4 w-4 fill-current" />
            </span>
          </motion.div>
        )}
      </motion.div>

      <div className="mt-4 flex items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={onReplay}
          className="flex h-10 items-center gap-1.5 rounded-full border border-burgundy/15 bg-white/75 px-4 text-xs font-semibold text-burgundy shadow-sm active:scale-95"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {letter.readAgainLabel}
        </button>

        {!done && (
          <button
            type="button"
            onClick={() => setSkip(true)}
            aria-label="Show full letter immediately"
            className="flex h-10 items-center rounded-full border border-burgundy/12 bg-white/50 px-4 text-xs font-medium text-burgundy/70 active:scale-95"
          >
            {letter.skipLabel}
          </button>
        )}
      </div>
    </>
  );
}

export function LetterSlide() {
  const [runId, setRunId] = useState(0);

  return (
    <SlideShell
      background="bg-[linear-gradient(160deg,#f6e4ea_0%,#fae9e2_45%,#e9dcf4_100%)]"
      className="justify-start"
    >
      <div className="pt-1">
        <SlideHeading eyebrow={letter.eyebrow} title={letter.title} />
      </div>

      <LetterContent key={runId} onReplay={() => setRunId((id) => id + 1)} />

      <p className="mt-3 text-center text-[10px] text-burgundy/45">
        every word is true, every feeling is yours ♡
      </p>
    </SlideShell>
  );
}
