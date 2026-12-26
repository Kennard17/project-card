/**
 * Generates a tiny, gentle music-box loop (public/audio/our-song.wav).
 * No external audio file or copyright worries — 100% synthesized here.
 *
 * Run with: node scripts/generate-audio.mjs
 */
import fs from "node:fs";
import path from "node:path";

const SAMPLE_RATE = 22050;
const DURATION = 16; // seconds, loops seamlessly
const NUM_SAMPLES = SAMPLE_RATE * DURATION;
const OUT_DIR = path.resolve("public/audio");
fs.mkdirSync(OUT_DIR, { recursive: true });

// A warm music-box progression: Cmaj7 → Am7 → Fmaj7 → G6 (4s each)
const chords = [
  [261.63, 329.63, 392.0, 493.88],
  [220.0, 261.63, 329.63, 392.0],
  [174.61, 220.0, 261.63, 329.63],
  [196.0, 246.94, 293.66, 329.63],
];

// Gentle melody notes (time in seconds, frequency in Hz)
const melody = [
  [0, 523.25], [0.75, 659.25], [1.5, 783.99], [2.25, 659.25], [3, 587.33],
  [4, 440.0], [4.75, 523.25], [5.5, 659.25], [6.25, 523.25], [7, 493.88],
  [8, 349.23], [8.75, 440.0], [9.5, 523.25], [10.25, 659.25], [11, 587.33],
  [12, 392.0], [12.75, 493.88], [13.5, 587.33], [14.25, 659.25], [15, 523.25],
];

const pcm = Buffer.alloc(NUM_SAMPLES * 2);

for (let i = 0; i < NUM_SAMPLES; i++) {
  const t = i / SAMPLE_RATE;
  let sample = 0;

  // Soft sustained pad per chord
  const chordIndex = Math.floor(t / 4) % chords.length;
  const chordLocal = t % 4;
  const padEnv = Math.sin((Math.PI * chordLocal) / 4) * 0.055;
  for (const f of chords[chordIndex]) {
    sample += (Math.sin(2 * Math.PI * f * t) + 0.18 * Math.sin(2 * Math.PI * f * 2 * t)) * padEnv;
  }

  // Plucked music-box notes
  for (const [start, freq] of melody) {
    const dt = t - start;
    if (dt >= 0 && dt < 1.6) {
      const env = Math.min(1, dt / 0.008) * Math.exp(-dt * 3.2);
      sample +=
        (Math.sin(2 * Math.PI * freq * dt) +
          0.32 * Math.sin(2 * Math.PI * freq * 2 * dt) +
          0.1 * Math.sin(2 * Math.PI * freq * 3 * dt)) *
        env *
        0.12;
    }
  }

  // Fade in/out at loop boundary for zero clicks
  const edge = Math.min(1, t / 0.08, (DURATION - t) / 0.08);
  sample *= Math.max(0, edge);
  const clamped = Math.max(-1, Math.min(1, sample));
  pcm.writeInt16LE(Math.round(clamped * 32767), i * 2);
}

const header = Buffer.alloc(44);
header.write("RIFF", 0);
header.writeUInt32LE(36 + pcm.length, 4);
header.write("WAVE", 8);
header.write("fmt ", 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20); // PCM
header.writeUInt16LE(1, 22); // mono
header.writeUInt32LE(SAMPLE_RATE, 24);
header.writeUInt32LE(SAMPLE_RATE * 2, 28);
header.writeUInt16LE(2, 32);
header.writeUInt16LE(16, 34);
header.write("data", 36);
header.writeUInt32LE(pcm.length, 40);

const outFile = path.join(OUT_DIR, "our-song.wav");
fs.writeFileSync(outFile, Buffer.concat([header, pcm]));
console.log("Wrote", path.relative(process.cwd(), outFile), `(${(pcm.length / 1024).toFixed(0)} KB)`);
