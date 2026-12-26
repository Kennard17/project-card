# 💗 Our 1 Month Story — Interactive Anniversary Presentation

A mobile-first, Spotify Wrapped–inspired interactive love story built with **Next.js 16**, **React 19**, **Tailwind CSS 4**, **Framer Motion**, and **Lucide React**.

## Jalankan lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Untuk produksi: `npm run build && npm start`.

## Cara mem-personalisis (paling penting)

Semua teks, tanggal, statistik, caption, alasan, dan surat ada di satu file:

**`lib/story-data.ts`**

- `ourStory.milestones` — tanggal pertama kenal, tanggal jadian, dan hari anniversary
- `ourStory.intro` & `ourStory.quote` — cerita singkat kalian
- `stats` — angka & label ala Wrapped
- `memories` — 8 slot foto + caption + tag
- `loveNotes` — 6 kartu flip berisi alasan menyayangi
- `question` — pertanyaan, teks godaan tombol NO, dan pesan perayaan
- `letter.body` — isi surat panjang (typing animation otomatis)
- `finale.slideshow` — foto terbaik untuk slideshow penutup

### Mengganti foto

Taruh foto kamu di **`public/images/`** dengan nama yang sama:

```
public/images/memory-01.png … memory-08.png
```

Boleh JPG / PNG / WebP — kalau nama filenya berbeda, cukup update field `src` di `lib/story-data.ts`. Semua foto placeholder sudah tersedia dan tidak ada broken image. Untuk membuat ulang placeholder: `node scripts/generate-placeholders.mjs`.

### Mengganti musik

Musik latar default adalah loop music-box lembut buatan sendiri di `public/audio/our-song.wav` (tidak autoplay; hanya mulai saat amplop dibuka). Ganti file ini dengan lagu favoritmu berformat `.wav`, atau ubah path di `hooks/useBackgroundMusic.ts`. Untuk membuat ulang audio default: `node scripts/generate-audio.mjs`.

## Fitur

- 8 slide dengan identitas visual berbeda (opening amplop, timeline editorial, Wrapped stats, kolase foto + lightbox, flip cards, tombol NO yang menghindar, surat dengan typing animation, slideshow penutup)
- Progress bar ala Spotify Wrapped, tombol Back/Next, swipe kiri/kanan, dan navigasi keyboard
- Tombol mute/unmute musik; musik baru berjalan setelah interaksi pengguna
- Mobile-first untuk Android (`100dvh`, safe-area inset, tombol ≥ 48px, tanpa scroll horizontal)
- Reduce-motion friendly

## Deploy ke Vercel

Import repository ini ke Vercel (framework otomatis terdeteksi sebagai Next.js), lalu klik **Deploy**. Tidak ada environment variable yang dibutuhkan.
