"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Music never autoplays: the audio element is created on mount but has
 * `preload="none"`, and `play()` is only called from a user gesture.
 */
export function useBackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const audio = new Audio("/audio/our-song.wav");
    audio.loop = true;
    audio.preload = "none";
    audio.volume = 0.5;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeAttribute("src");
      audioRef.current = null;
    };
  }, []);

  const start = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = false;
    setMuted(false);
    setStarted(true);
    audio.play().catch(() => {
      // Some browsers block playback; the user can retry with the sound button.
    });
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!started) {
      start();
      return;
    }
    const nextMuted = !audio.muted;
    audio.muted = nextMuted;
    setMuted(nextMuted);
    if (!nextMuted && audio.paused) {
      audio.play().catch(() => {});
    }
  }, [started, start]);

  return { started, muted, start, toggle };
}
