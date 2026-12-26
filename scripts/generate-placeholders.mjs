/**
 * Generates 8 dreamy, self-contained placeholder PNGs in `public/images/`.
 * Replace them with your own photos whenever you're ready — no code changes needed
 * if you keep the same filenames (memory-01.png ... memory-08.png).
 *
 * Run with: node scripts/generate-placeholders.mjs
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const SIZE = 640;
const OUT_DIR = path.resolve("public/images");
fs.mkdirSync(OUT_DIR, { recursive: true });

const themes = [
  { from: [255, 224, 232], to: [222, 165, 190], glow: [255, 250, 245], heart: [255, 245, 248] },
  { from: [238, 224, 250], to: [220, 178, 214], glow: [255, 248, 252], heart: [255, 240, 248] },
  { from: [142, 47, 79], to: [224, 140, 168], glow: [255, 226, 236], heart: [255, 236, 242] },
  { from: [255, 236, 218], to: [236, 186, 195], glow: [255, 250, 240], heart: [255, 246, 242] },
  { from: [232, 198, 226], to: [190, 150, 205], glow: [255, 245, 252], heart: [255, 240, 250] },
  { from: [250, 215, 224], to: [168, 92, 127], glow: [255, 246, 248], heart: [255, 238, 244] },
  { from: [255, 232, 206], to: [232, 172, 172], glow: [255, 252, 242], heart: [255, 244, 240] },
  { from: [128, 44, 82], to: [206, 152, 200], glow: [255, 230, 244], heart: [255, 238, 248] },
];

// Deterministic pseudo-random so generated art is reproducible.
function rand(seed) {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function writePng(filePath, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(SIZE, 0);
  ihdr.writeUInt32BE(SIZE, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  const raw = Buffer.alloc((SIZE * 4 + 1) * SIZE);
  for (let y = 0; y < SIZE; y++) {
    raw[y * (SIZE * 4 + 1)] = 0;
    rgba.copy(raw, y * (SIZE * 4 + 1) + 1, y * SIZE * 4, (y + 1) * SIZE * 4);
  }
  const png = Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw, { level: 6 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  fs.writeFileSync(filePath, png);
}

const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));

themes.forEach((theme, index) => {
  const rgba = Buffer.alloc(SIZE * SIZE * 4);
  const bokeh = Array.from({ length: 9 }, (_, i) => ({
    x: rand(index * 31 + i * 3 + 1) * SIZE,
    y: rand(index * 31 + i * 3 + 2) * SIZE,
    r: 45 + rand(index * 31 + i * 3 + 3) * 120,
    a: 0.07 + rand(index * 31 + i * 3 + 4) * 0.13,
  }));
  const angle = 0.5 + rand(index * 7 + 9) * 0.8;

  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      const t = Math.max(0, Math.min(1, (x / SIZE) * angle + (y / SIZE) * (1 - angle)));
      let r = theme.from[0] + (theme.to[0] - theme.from[0]) * t;
      let g = theme.from[1] + (theme.to[1] - theme.from[1]) * t;
      let b = theme.from[2] + (theme.to[2] - theme.from[2]) * t;

      // Soft bokeh lights
      for (const c of bokeh) {
        const dx = x - c.x;
        const dy = y - c.y;
        const d2 = dx * dx + dy * dy;
        const r2 = c.r * c.r;
        if (d2 < r2) {
          const falloff = Math.pow(1 - d2 / r2, 1.6) * c.a;
          r += (theme.glow[0] - r) * falloff;
          g += (theme.glow[1] - g) * falloff;
          b += (theme.glow[2] - b) * falloff;
        }
      }

      // Translucent heart silhouette in the center
      const u = (x / SIZE - 0.5) * 2.6;
      const v = -(y / SIZE - 0.5) * 2.6 + 0.18;
      const h = Math.pow(u * u + v * v - 1, 3) - u * u * v * v * v;
      const heartAlpha = (1 / (1 + Math.exp(h * 20))) * 0.24;
      r += (theme.heart[0] - r) * heartAlpha;
      g += (theme.heart[1] - g) * heartAlpha;
      b += (theme.heart[2] - b) * heartAlpha;

      // Gentle vignette + fine grain
      const cx = (x / SIZE - 0.5) * 2;
      const cy = (y / SIZE - 0.5) * 2;
      const vignette = 1 - Math.min(0.16, (cx * cx + cy * cy) * 0.07);
      const grain = (rand(x * 1.13 + y * 97.31 + index * 999) - 0.5) * 6;

      const o = (y * SIZE + x) * 4;
      rgba[o] = clamp(r * vignette + grain);
      rgba[o + 1] = clamp(g * vignette + grain);
      rgba[o + 2] = clamp(b * vignette + grain);
      rgba[o + 3] = 255;
    }
  }

  const file = path.join(OUT_DIR, `memory-${String(index + 1).padStart(2, "0")}.png`);
  writePng(file, rgba);
  console.log("Wrote", path.relative(process.cwd(), file));
});
