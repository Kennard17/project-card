"use client";

import { motion } from "framer-motion";
import { Heart, Volume2, VolumeX } from "lucide-react";
import { story, TOTAL_SLIDES } from "@/lib/story-data";

type Props = {
  current: number;
  tone?: "light" | "dark";
  musicOn: boolean;
  musicStarted: boolean;
  onToggleMusic: () => void;
};

export function ProgressHeader({ current, tone = "light", musicOn, musicStarted, onToggleMusic }: Props) {
  const dark = tone === "dark";

  return (
    <header
      className={`relative z-20 shrink-0 px-5 pt-[max(env(safe-area-inset-top),14px)] pb-3 backdrop-blur-md ${
        dark ? "bg-plum/25" : "bg-cream/75"
      }`}
    >
      <div className="mb-2.5 flex items-center justify-between gap-3">
        <div
          className={`flex items-center gap-2 text-[10px] font-bold tracking-[0.16em] uppercase ${
            dark ? "text-petal/90" : "text-burgundy/80"
          }`}
        >
          <span
            className={`flex h-6 w-6 items-center justify-center rounded-full ${
              dark ? "bg-white/15" : "bg-burgundy/10"
            }`}
          >
            <Heart className="h-3.5 w-3.5 fill-rose text-rose" />
          </span>
          <span className="truncate">{story.chapterLabel}</span>
        </div>

        <div className="flex items-center gap-2.5">
          <span
            className={`font-serif text-sm font-semibold tabular-nums ${
              dark ? "text-cream" : "text-burgundy"
            }`}
          >
            {String(current + 1).padStart(2, "0")}
            <span className="mx-0.5 text-rose/60">/</span>
            {String(TOTAL_SLIDES).padStart(2, "0")}
          </span>

          <button
            type="button"
            onClick={onToggleMusic}
            aria-label={musicOn ? "Mute background music" : "Play background music"}
            title={
              !musicStarted
                ? "Music starts when you open the envelope"
                : musicOn
                  ? "Mute music"
                  : "Unmute music"
            }
            className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition active:scale-95 ${
              dark
                ? musicOn
                  ? "border-white/30 bg-white/20 text-cream"
                  : "border-white/20 bg-white/10 text-cream/60"
                : musicOn
                  ? "border-white/60 bg-white/75 text-burgundy shadow-sm"
                  : "border-burgundy/15 bg-white/50 text-burgundy/55"
            }`}
          >
            {musicOn && (
              <span className="absolute inset-0 rounded-full bg-rose/20 animate-slow-pulse" />
            )}
            {musicOn ? (
              <Volume2 className="relative h-4.5 w-4.5" />
            ) : (
              <VolumeX className="relative h-4.5 w-4.5" />
            )}
          </button>
        </div>
      </div>

      {/* Spotify Wrapped-style segmented progress */}
      <div
        className="flex items-center gap-1"
        role="progressbar"
        aria-valuenow={current + 1}
        aria-valuemin={1}
        aria-valuemax={TOTAL_SLIDES}
      >
        {Array.from({ length: TOTAL_SLIDES }, (_, i) => (
          <div
            key={i}
            className={`relative h-1.5 flex-1 overflow-hidden rounded-full ${
              dark ? "bg-white/20" : "bg-burgundy/12"
            }`}
          >
            {i < current && (
              <div
                className={`absolute inset-0 rounded-full ${
                  dark ? "bg-petal/60" : "bg-rose/55"
                }`}
              />
            )}
            {i === current && (
              <motion.div
                layoutId="progress-active"
                className={`absolute inset-0 rounded-full ${
                  dark
                    ? "bg-gradient-to-r from-petal to-blush"
                    : "bg-gradient-to-r from-burgundy via-rose to-petal"
                }`}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
              />
            )}
          </div>
        ))}
      </div>
    </header>
  );
}
