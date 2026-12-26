"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Heart, Sparkles } from "lucide-react";
import { SlideShell } from "@/components/SlideShell";
import { ConfettiHearts } from "@/components/ConfettiHearts";
import { story } from "@/lib/story-data";

type Props = {
  onAnswered: () => void;
  onNext: () => void;
};

const q = story.question;

export function QuestionSlide({ onAnswered, onNext }: Props) {
  const areaRef = useRef<HTMLDivElement>(null);
  const noRef = useRef<HTMLButtonElement>(null);
  const yesRef = useRef<HTMLButtonElement>(null);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [dodges, setDodges] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [confetti, setConfetti] = useState(false);

  const dodge = () => {
    const area = areaRef.current;
    const no = noRef.current;
    if (!area || !no) return;

    // If the dodge area is scrolled out of view (short screens), bring it back first.
    const visibleFrame = area.closest("main")?.getBoundingClientRect();
    const a0 = area.getBoundingClientRect();
    if (
      visibleFrame &&
      (a0.bottom > visibleFrame.bottom || a0.top < visibleFrame.top)
    ) {
      area.scrollIntoView({ block: "center", behavior: "smooth" });
    }

    const a = area.getBoundingClientRect();
    const bw = no.offsetWidth;
    const bh = no.offsetHeight;
    const pad = 10;
    const centerX = a.left + a.width / 2;
    const centerY = a.top + a.height / 2;

    // Clamp to the intersection of the dodge area AND the visible scroll viewport,
    // so NO can never leave the screen even on compact Android viewports.
    const view = visibleFrame ?? { top: 0, bottom: window.innerHeight, left: 0, right: window.innerWidth };
    const minDx = Math.max(a.left, view.left) + bw / 2 + pad - centerX;
    const maxDx = Math.min(a.right, view.right) - bw / 2 - pad - centerX;
    const minDy = Math.max(a.top, view.top) + bh / 2 + pad - centerY;
    const maxDy = Math.min(a.bottom, view.bottom) - bh / 2 - pad - centerY;

    const clampRange = (min: number, max: number) => (max < min ? 0 : min + Math.random() * (max - min));

    // YES is in its own row above this area, but we still check for overlap defensively.
    const yesRect = yesRef.current?.getBoundingClientRect();
    const overlapYes = (dx: number, dy: number) => {
      if (!yesRect) return false;
      const cx = centerX + dx;
      const cy = centerY + dy;
      const noRect = { left: cx - bw / 2, right: cx + bw / 2, top: cy - bh / 2, bottom: cy + bh / 2 };
      const margin = 14;
      return !(
        noRect.right < yesRect.left - margin ||
        noRect.left > yesRect.right + margin ||
        noRect.bottom < yesRect.top - margin ||
        noRect.top > yesRect.bottom + margin
      );
    };

    let chosen = { x: 0, y: 0 };
    let bestScore = -Infinity;
    for (let i = 0; i < 30; i++) {
      const dx = clampRange(minDx, maxDx);
      const dy = clampRange(minDy, maxDy);
      if (overlapYes(dx, dy)) continue;
      const distance = Math.hypot(dx - noOffset.x, dy - noOffset.y);
      if (distance > bestScore) {
        bestScore = distance;
        chosen = { x: dx, y: dy };
      }
      if (distance > 120) break;
    }

    setNoOffset(chosen);
    setDodges((d) => d + 1);
  };

  const handleYes = () => {
    if (answered) return;
    setAnswered(true);
    setConfetti(true);
    onAnswered();
  };

  return (
    <SlideShell
      decorTone="dark"
      background="bg-[radial-gradient(ellipse_at_50%_42%,#9d3d67_0%,#6c1f3d_52%,#3e1025_100%)]"
      className="items-center justify-center text-center"
    >
      <ConfettiHearts active={confetti} intensity="burst" seed={42} />

      {/* Soft glowing heart halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[34%] left-1/2 flex h-72 w-72 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
      >
        <div className="absolute inset-0 rounded-full bg-rose/25 blur-3xl animate-slow-pulse" />
        <Heart className="h-44 w-44 fill-blush/10 text-blush/15" />
      </div>

      {!answered ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 flex w-full flex-col items-center"
        >
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-petal uppercase backdrop-blur-md">
            <Sparkles className="h-3 w-3" />
            {q.eyebrow}
          </span>

          <h1 className="max-w-[330px] font-serif text-[clamp(2rem,8.2vw,2.6rem)] leading-[1.12] font-semibold text-cream">
            {q.title}
          </h1>

          <p className="mt-3 text-xs text-blush/75">Choose wisely, my love ♡</p>

          {/* YES — stable, prominent, thumb-friendly */}
          <div className="relative mt-6 flex justify-center">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-petal/30 blur-xl animate-slow-pulse"
            />
            <motion.button
              ref={yesRef}
              type="button"
              onClick={handleYes}
              whileTap={{ scale: 0.95 }}
              className="relative flex h-15 min-w-[190px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-petal via-blush to-[#ffe7ef] px-8 text-lg font-extrabold text-plum shadow-[0_14px_34px_rgba(246,198,213,0.32)]"
            >
              {q.yesLabel}
            </motion.button>
          </div>

          {/* Playful teasing line */}
          <div className="mt-4 flex h-6 items-center justify-center">
            {dodges > 0 && (
              <motion.p
                key={dodges}
                initial={{ opacity: 0, y: 8, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className="text-xs font-medium text-petal"
              >
                {q.teases[(dodges - 1) % q.teases.length]}
              </motion.p>
            )}
          </div>

          {/* Bounded dodge area for NO — never leaves viewport or overlaps YES */}
          <div ref={areaRef} className="relative mt-1 h-[150px] w-full">
            <div
              aria-hidden="true"
              className="absolute inset-3 rounded-3xl border border-dashed border-white/15 bg-white/[0.03]"
            />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <motion.button
                ref={noRef}
                type="button"
                animate={{ x: noOffset.x, y: noOffset.y }}
                transition={{ type: "spring", stiffness: 340, damping: 24 }}
                onPointerDown={(e) => {
                  e.preventDefault();
                  dodge();
                }}
                onClick={(e) => e.preventDefault()}
                aria-label="No (it runs away)"
                className="flex h-12 min-w-[104px] cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/12 px-5 text-sm font-semibold text-blush/90 backdrop-blur-md select-none"
              >
                {q.noLabel}
              </motion.button>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="celebration"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 18 }}
          className="relative z-10 flex w-full flex-col items-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.25, 1] }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-petal to-rose shadow-[0_0_50px_rgba(246,198,213,0.5)]"
          >
            <Heart className="h-10 w-10 fill-white text-white" />
          </motion.div>

          <h1 className="mt-6 max-w-[330px] font-serif text-[clamp(1.7rem,7vw,2.25rem)] leading-tight font-semibold text-cream">
            {q.celebration}
          </h1>
          <p className="mt-3 max-w-[280px] text-xs leading-relaxed text-blush/80">
            {q.celebrationSub}
          </p>

          <motion.button
            type="button"
            onClick={onNext}
            whileTap={{ scale: 0.96 }}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="mt-8 flex h-13 items-center gap-2 rounded-full bg-gradient-to-r from-petal to-blush px-7 text-sm font-bold text-plum shadow-lg active:scale-95"
          >
            {q.continueLabel}
            <ArrowRight className="h-4.5 w-4.5" />
          </motion.button>
        </motion.div>
      )}

      <p className="relative z-10 mt-auto pt-4 text-[10px] tracking-[0.18em] text-blush/40 uppercase">
        {answered ? "you just made my month ♡" : "psst… the other button is shy"}
      </p>
    </SlideShell>
  );
}
