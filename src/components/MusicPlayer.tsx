"use client";

import React, { useEffect, useRef } from "react";
import { relationshipConfig } from "@/config/relationship";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const startedRef = useRef(false);

  useEffect(() => {
    if (!relationshipConfig.music.enabled) return;
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.4;

    const tryPlay = () => {
      if (startedRef.current) return;
      audio
        .play()
        .then(() => {
          startedRef.current = true;
          window.removeEventListener("pointerdown", tryPlay);
          window.removeEventListener("keydown", tryPlay);
        })
        .catch(() => {
          // Browser blocked autoplay until first user interaction
        });
    };

    tryPlay();
    window.addEventListener("pointerdown", tryPlay, { passive: true });
    window.addEventListener("keydown", tryPlay, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", tryPlay);
      window.removeEventListener("keydown", tryPlay);
    };
  }, []);

  if (!relationshipConfig.music.enabled) return null;

  return (
    <audio
      ref={audioRef}
      src={relationshipConfig.music.src}
      loop
      autoPlay
      preload="auto"
    />
  );
}
