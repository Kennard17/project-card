"use client";

import { AnimatePresence, motion } from "framer-motion";

const COLORS = ["#d97596", "#f2b6c8", "#6c1f3d", "#ded0f2", "#f6c6d5", "#fff3d6"];

function seeded(n: number) {
  const x = Math.sin(n * 91.7 + 14.3) * 43758.5453;
  return x - Math.floor(x);
}

type Props = {
  active: boolean;
  intensity?: "burst" | "soft";
  seed?: number;
};

export function ConfettiHearts({ active, intensity = "burst", seed = 1 }: Props) {
  const count = intensity === "burst" ? 38 : 20;

  const particles = Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2 + seeded(i + seed) * 0.5;
    const spread = intensity === "burst" ? 90 + seeded(i * 3 + seed) * 210 : 40 + seeded(i * 3 + seed) * 110;
    const rise = intensity === "burst" ? 140 + seeded(i * 5 + seed) * 220 : 180 + seeded(i * 5 + seed) * 140;
    return {
      dx: Math.cos(angle) * spread,
      rise,
      fall: intensity === "burst" ? rise * 0.35 : -20,
      size: 10 + seeded(i * 7 + seed) * 16,
      delay: seeded(i * 11 + seed) * (intensity === "burst" ? 0.32 : 0.9),
      duration: (intensity === "burst" ? 1.5 : 2.6) + seeded(i * 13 + seed) * 0.9,
      spin: (seeded(i * 17 + seed) - 0.5) * 420,
      color: COLORS[i % COLORS.length],
      kind: i % 4 === 0 ? "sparkle" : i % 5 === 0 ? "star" : "heart",
    };
  });

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key={`confetti-${seed}`}
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
        >
          {particles.map((p, i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 bottom-[38%]"
              style={{ width: p.size, height: p.size, color: p.color }}
              initial={{ x: 0, y: 0, scale: 0.2, rotate: 0, opacity: 0 }}
              animate={{
                x: [0, p.dx * 0.55, p.dx],
                y: [0, -p.rise, p.fall],
                scale: [0.2, 1.2, 0.9],
                rotate: [0, p.spin],
                opacity: [0, 1, 1, 0],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: [0.22, 1, 0.36, 1],
                times: [0, 0.25, 0.72, 1],
              }}
            >
              {p.kind === "heart" ? (
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              ) : p.kind === "star" ? (
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
                  <path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-full w-full">
                  <path d="M12 0.5c.6 7.2 4.3 10.9 11.5 11.5-7.2.6-10.9 4.3-11.5 11.5-.6-7.2-4.3-10.9-11.5-11.5C7.7 11.4 11.4 7.7 12 0.5z" />
                </svg>
              )}
            </motion.span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
