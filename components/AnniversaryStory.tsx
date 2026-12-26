"use client";

import { useCallback, useEffect, useRef, useState, type TouchEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProgressHeader } from "@/components/ProgressHeader";
import { BottomNav } from "@/components/BottomNav";
import { OpeningSlide } from "@/components/slides/OpeningSlide";
import { OurStorySlide } from "@/components/slides/OurStorySlide";
import { StatsSlide } from "@/components/slides/StatsSlide";
import { MemoriesSlide } from "@/components/slides/MemoriesSlide";
import { LoveNotesSlide } from "@/components/slides/LoveNotesSlide";
import { QuestionSlide } from "@/components/slides/QuestionSlide";
import { LetterSlide } from "@/components/slides/LetterSlide";
import { FinalSlide } from "@/components/slides/FinalSlide";
import { useBackgroundMusic } from "@/hooks/useBackgroundMusic";
import { TOTAL_SLIDES } from "@/lib/story-data";

const SLIDE_TONES: Array<"light" | "dark"> = [
  "dark", // 1 Opening
  "light", // 2 Our Story
  "dark", // 3 Stats
  "light", // 4 Memories
  "light", // 5 Love Notes
  "dark", // 6 Question
  "light", // 7 Letter
  "dark", // 8 Finale
];

const QUESTION_SLIDE = 5;

const variants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 44, scale: 0.97 }),
  center: { opacity: 1, x: 0, scale: 1 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -44, scale: 0.98 }),
};

export function AnniversaryStory() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [questionAnswered, setQuestionAnswered] = useState(false);
  const [runId, setRunId] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const music = useBackgroundMusic();

  const tone = SLIDE_TONES[index];

  const goTo = useCallback((target: number, dir: number) => {
    setDirection(dir);
    setIndex(Math.max(0, Math.min(TOTAL_SLIDES - 1, target)));
  }, []);

  const handleNext = useCallback(() => {
    if (index === QUESTION_SLIDE && !questionAnswered) return;
    if (index < TOTAL_SLIDES - 1) goTo(index + 1, 1);
  }, [index, questionAnswered, goTo]);

  const handleBack = useCallback(() => {
    if (index > 0) goTo(index - 1, -1);
  }, [index, goTo]);

  const handleReplay = useCallback(() => {
    setQuestionAnswered(false);
    setRunId((id) => id + 1);
    goTo(0, -1);
  }, [goTo]);

  // Keyboard navigation for desktop previews
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handleBack();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [handleNext, handleBack]);

  const onTouchStart = (e: TouchEvent<HTMLElement>) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a, input, textarea, [data-no-swipe]")) {
      touchStart.current = null;
      return;
    }
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const onTouchEnd = (e: TouchEvent<HTMLElement>) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    if (dx < 0) handleNext();
    else handleBack();
  };

  const renderSlide = () => {
    switch (index) {
      case 0:
        return <OpeningSlide onStartMusic={music.start} onNext={handleNext} />;
      case 1:
        return <OurStorySlide />;
      case 2:
        return <StatsSlide />;
      case 3:
        return <MemoriesSlide />;
      case 4:
        return <LoveNotesSlide />;
      case 5:
        return (
          <QuestionSlide
            onAnswered={() => setQuestionAnswered(true)}
            onNext={handleNext}
          />
        );
      case 6:
        return <LetterSlide />;
      default:
        return <FinalSlide onReplay={handleReplay} />;
    }
  };

  const showBottomNav = index !== 0;
  const hideNext = index === QUESTION_SLIDE && !questionAnswered;
  const canNext = index < TOTAL_SLIDES - 1 && !(index === QUESTION_SLIDE && !questionAnswered);

  return (
    <div className="flex min-h-[100dvh] w-full items-center justify-center bg-[radial-gradient(ellipse_at_50%_0%,#f7dce5_0%,#e9c9dc_55%,#c9a3c2_100%)] sm:p-5">
      <div className="relative flex h-[100dvh] w-full max-w-[460px] flex-col overflow-hidden bg-cream sm:h-[min(92dvh,900px)] sm:rounded-[36px] sm:border sm:border-white/80 sm:shadow-[0_28px_80px_rgba(70,20,42,0.28)]">
        <ProgressHeader
          current={index}
          tone={tone}
          musicOn={music.started && !music.muted}
          musicStarted={music.started}
          onToggleMusic={music.toggle}
        />

        <main
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="soft-scroll relative flex-1 overflow-x-hidden overflow-y-auto overscroll-y-contain"
        >
          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={`${runId}-${index}`}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-full"
            >
              {renderSlide()}
            </motion.div>
          </AnimatePresence>
        </main>

        {showBottomNav && (
          <BottomNav
            tone={tone}
            canBack={index > 0}
            canNext={canNext}
            hideNext={hideNext}
            onBack={handleBack}
            onNext={handleNext}
            hint={
              index === QUESTION_SLIDE && !questionAnswered
                ? "say YES to continue"
                : index === TOTAL_SLIDES - 1
                  ? "with all my love"
                  : undefined
            }
          />
        )}
      </div>
    </div>
  );
}
