"use client";

import { ChevronLeft, ChevronRight, Heart } from "lucide-react";

type Props = {
  canBack: boolean;
  canNext: boolean;
  hideNext?: boolean;
  onBack: () => void;
  onNext: () => void;
  nextLabel?: string;
  hint?: string;
  tone?: "light" | "dark";
};

export function BottomNav({
  canBack,
  canNext,
  hideNext = false,
  onBack,
  onNext,
  nextLabel = "Next",
  hint,
  tone = "light",
}: Props) {
  const dark = tone === "dark";

  return (
    <nav
      aria-label="Story navigation"
      className="relative z-20 shrink-0 px-5 pt-2 pb-[max(env(safe-area-inset-bottom),16px)]"
    >
      <div className="flex items-center justify-between gap-3">
        {canBack ? (
          <button
            type="button"
            onClick={onBack}
            className={`flex h-12 items-center gap-1 rounded-full px-4 text-sm font-semibold transition active:scale-95 ${
              dark
                ? "border border-white/25 bg-white/12 text-white backdrop-blur-md"
                : "border border-burgundy/15 bg-white/70 text-burgundy shadow-sm"
            }`}
          >
            <ChevronLeft className="h-4.5 w-4.5" />
            Back
          </button>
        ) : (
          <span className="h-12 w-[84px]" aria-hidden="true" />
        )}

        <span
          className={`flex items-center gap-1 text-center text-[11px] font-medium ${
            dark ? "text-white/65" : "text-burgundy/45"
          }`}
        >
          {hint ? (
            <>
              <Heart className="h-3 w-3 fill-current opacity-70" />
              {hint}
            </>
          ) : (
            "swipe to explore"
          )}
        </span>

        {!hideNext && (
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            className={`flex h-12 min-w-[104px] items-center justify-center gap-1 rounded-full px-5 text-sm font-bold shadow-lg transition active:scale-95 disabled:pointer-events-none disabled:opacity-40 ${
              dark
                ? "bg-gradient-to-r from-petal to-blush text-plum shadow-plum/30"
                : "bg-gradient-to-r from-burgundy to-rose text-white shadow-rose/30"
            }`}
          >
            {nextLabel}
            <ChevronRight className="h-4.5 w-4.5" />
          </button>
        )}
      </div>
    </nav>
  );
}
