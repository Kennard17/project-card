"use client";

import type { CSSProperties } from "react";

type Particle = {
  kind: "heart" | "sparkle";
  left: number;
  bottom: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
};

// Deterministic positions: no Math.random() during render (hydration-safe).
const PARTICLES: Particle[] = [
  { kind: "heart", left: 6, bottom: 5, size: 16, duration: 10, delay: 0, opacity: 0.55 },
  { kind: "sparkle", left: 16, bottom: 24, size: 12, duration: 5, delay: 0.6, opacity: 0.7 },
  { kind: "heart", left: 26, bottom: 2, size: 11, duration: 12, delay: 2.1, opacity: 0.4 },
  { kind: "sparkle", left: 38, bottom: 40, size: 9, duration: 4.4, delay: 1.3, opacity: 0.55 },
  { kind: "heart", left: 72, bottom: 6, size: 18, duration: 11, delay: 1.1, opacity: 0.5 },
  { kind: "sparkle", left: 84, bottom: 30, size: 13, duration: 5.6, delay: 0.2, opacity: 0.75 },
  { kind: "heart", left: 92, bottom: 14, size: 12, duration: 9.5, delay: 3.2, opacity: 0.42 },
  { kind: "sparkle", left: 62, bottom: 20, size: 10, duration: 4.8, delay: 2.6, opacity: 0.6 },
  { kind: "heart", left: 49, bottom: 4, size: 14, duration: 13, delay: 4.4, opacity: 0.35 },
  { kind: "sparkle", left: 9, bottom: 58, size: 10, duration: 6.2, delay: 3.8, opacity: 0.5 },
  { kind: "heart", left: 89, bottom: 62, size: 13, duration: 10.5, delay: 2.9, opacity: 0.35 },
  { kind: "sparkle", left: 52, bottom: 68, size: 8, duration: 5.2, delay: 1.7, opacity: 0.45 },
];

export function FloatingDecor({ tone = "light" }: { tone?: "light" | "dark" }) {
  const color = tone === "dark" ? "#ffd9e6" : "#d97596";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {PARTICLES.map((p, i) => {
        const style = {
          left: `${p.left}%`,
          bottom: `${p.bottom}%`,
          width: p.size,
          height: p.size,
          color,
          opacity: p.opacity,
          "--duration": `${p.duration}s`,
          "--delay": `${p.delay}s`,
        } as CSSProperties;

        return (
          <span
            key={i}
            className={p.kind === "heart" ? "absolute animate-float-heart" : "absolute animate-twinkle"}
            style={style}
          >
            {p.kind === "heart" ? (
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
                <path d="M12 0.5c.6 7.2 4.3 10.9 11.5 11.5-7.2.6-10.9 4.3-11.5 11.5-.6-7.2-4.3-10.9-11.5-11.5C7.7 11.4 11.4 7.7 12 0.5z" />
              </svg>
            )}
          </span>
        );
      })}
    </div>
  );
}
