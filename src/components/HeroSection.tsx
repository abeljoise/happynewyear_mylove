"use client";

import React, { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, Heart, Sparkles, Star } from "lucide-react";
import { relationshipConfig } from "@/config/relationship";
import { useInteractionEffects } from "./InteractionEffects";

interface HeroSectionProps {
  onEnter: () => void;
}

const PLAYFUL_TEASERS = [
  "tap anywhere on the sky for magic ✨",
  "warning: unreasonable levels of affection inside",
  "dec 5 → dec 8 → dec 29 → dec 30 → 2027",
  "contains certified boyfriend nonsense",
  "yes, I made a whole little universe for you",
];

const CHAPTER_CHIPS = [
  { label: "Dec 5", note: "Matched", tilt: -6, top: "24%", left: "6%" },
  { label: "Dec 8", note: "First Date", tilt: 5, top: "48%", left: "4%" },
  { label: "Dec 29", note: "Proposed", tilt: 6, top: "30%", right: "6%" },
  { label: "Dec 30", note: "First Kiss", tilt: -5, top: "56%", right: "5%" },
];

export default function HeroSection({ onEnter }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const { spawnFromEvent } = useInteractionEffects();
  const [teaserIdx, setTeaserIdx] = useState(0);
  const [skyTaps, setSkyTaps] = useState(0);
  const [moonWink, setMoonWink] = useState(false);
  const [starCompliment, setStarCompliment] = useState(false);

  // Cycle playful rotating teaser message under the CTA
  useEffect(() => {
    const id = window.setInterval(() => {
      setTeaserIdx((i) => (i + 1) % PLAYFUL_TEASERS.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, []);

  // Deterministic starfield so SSR and CSR match cleanly without hydration warnings
  const stars = useMemo(() => {
    const items: {
      id: number;
      left: string;
      top: string;
      size: number;
      delay: number;
      duration: number;
      color: string;
    }[] = [];
    for (let i = 0; i < 72; i++) {
      const seed = (i * 9301 + 49297) % 233280;
      const r1 = seed / 233280;
      const seed2 = (seed * 9301 + 49297) % 233280;
      const r2 = seed2 / 233280;
      const seed3 = (seed2 * 9301 + 49297) % 233280;
      const r3 = seed3 / 233280;
      const palette = ["#FFF7ED", "#E8C995", "#C8B8E8", "#F6DCE5"];
      items.push({
        id: i,
        left: `${(r1 * 96 + 2).toFixed(2)}%`,
        top: `${(r2 * 92 + 3).toFixed(2)}%`,
        size: r3 > 0.8 ? 3.8 : r3 > 0.45 ? 2.5 : 1.6,
        delay: Number((r3 * 4).toFixed(2)),
        duration: Number((2.4 + r1 * 3.2).toFixed(2)),
        color: palette[i % palette.length],
      });
    }
    return items;
  }, []);

  const shootingStars = useMemo(
    () => [
      { top: "14%", left: "10%", delay: 1.2, duration: 5.5 },
      { top: "28%", left: "42%", delay: 4.1, duration: 6.2 },
      { top: "10%", left: "62%", delay: 7.4, duration: 5.8 },
    ],
    []
  );

  const risingFireflies = useMemo(
    () => [
      { left: "12%", delay: 0, size: 6, dur: 11 },
      { left: "24%", delay: 2.1, size: 4, dur: 9.5 },
      { left: "38%", delay: 4.2, size: 5, dur: 12 },
      { left: "56%", delay: 1.4, size: 6, dur: 10 },
      { left: "72%", delay: 3.3, size: 4, dur: 11.5 },
      { left: "86%", delay: 0.8, size: 5, dur: 10.5 },
    ],
    []
  );

  const floatingHearts = useMemo(
    () => [
      { left: "11%", top: "76%", delay: 0, size: 17, dur: 8.5 },
      { left: "22%", top: "64%", delay: 1.8, size: 13, dur: 10 },
      { left: "79%", top: "70%", delay: 0.9, size: 16, dur: 9 },
      { left: "89%", top: "48%", delay: 2.8, size: 12, dur: 8 },
      { left: "60%", top: "84%", delay: 1.4, size: 14, dur: 11 },
    ],
    []
  );

  const handleSkyClick = (e: React.MouseEvent<HTMLElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button")) return;
    setSkyTaps((n) => n + 1);
    spawnFromEvent(e, {
      count: 14,
      mode: skyTaps % 2 === 0 ? "celebration" : "hearts",
    });
  };

  const handleMoonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setMoonWink(true);
    spawnFromEvent(e, { count: 18, mode: "sparkles" });
    window.setTimeout(() => setMoonWink(false), 1800);
  };

  const handleStarPortraitClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setStarCompliment(true);
    spawnFromEvent(e, { count: 24, mode: "celebration" });
    window.setTimeout(() => setStarCompliment(false), 2400);
  };

  const handleEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    spawnFromEvent(e, { count: 24, mode: "celebration" });
    onEnter();
  };

  return (
    <section
      id="welcome"
      aria-label="Welcome"
      onClick={handleSkyClick}
      className="relative min-h-[100svh] w-full night-sky flex flex-col items-center justify-center overflow-hidden px-6 py-20 cursor-pointer select-none"
    >
      {/* Ambient nebula glows */}
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.12, 1], opacity: [0.65, 0.95, 0.65] }
        }
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -top-28 -left-24 h-80 w-80 sm:h-[480px] sm:w-[480px] rounded-full bg-lavender/18 blur-[110px]"
      />
      <motion.div
        aria-hidden="true"
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.15, 1], opacity: [0.6, 0.9, 0.6] }
        }
        transition={{
          duration: 11,
          delay: 1.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute top-1/4 -right-24 h-72 w-72 sm:h-[440px] sm:w-[440px] rounded-full bg-dusty-pink/18 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-80 w-80 sm:h-[420px] sm:w-[420px] rounded-full bg-burgundy/45 blur-[120px]"
      />

      {/* Orbiting stardust ring behind main title */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[340px] w-[340px] sm:h-[560px] sm:w-[560px] rounded-full border border-dashed border-gold/15"
        >
          <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 h-3 w-3 rounded-full bg-gold shadow-glow" />
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 h-2.5 w-2.5 rounded-full bg-dusty-pink shadow-glow-pink" />
          <span className="absolute top-1/2 -left-1 -translate-y-1/2 h-2 w-2 rounded-full bg-lavender" />
          <span className="absolute top-1/2 -right-1 -translate-y-1/2 h-2 w-2 rounded-full bg-cream" />
        </motion.div>
      )}

      {/* Twinkling starfield */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {stars.map((star) => (
          <motion.span
            key={star.id}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              backgroundColor: star.color,
              boxShadow: `0 0 ${star.size * 3.5}px ${star.color}`,
            }}
            className="absolute rounded-full"
            animate={
              prefersReducedMotion
                ? { opacity: 0.7 }
                : { opacity: [0.22, 1, 0.22], scale: [0.8, 1.3, 0.8] }
            }
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Shooting stars streaking across the sky */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {shootingStars.map((s, i) => (
            <motion.span
              key={i}
              style={{ top: s.top, left: s.left }}
              initial={{ opacity: 0, x: 0, y: 0, rotate: 24 }}
              animate={{
                opacity: [0, 1, 1, 0],
                x: [0, 180, 260],
                y: [0, 82, 118],
              }}
              transition={{
                duration: 1.35,
                delay: s.delay,
                repeat: Infinity,
                repeatDelay: s.duration,
                ease: "easeOut",
              }}
              className="absolute h-[2px] w-24 sm:w-32 rounded-full bg-gradient-to-r from-transparent via-cream to-gold shadow-[0_0_12px_rgba(232,201,149,0.9)]"
            />
          ))}
        </div>
      )}

      {/* Gently rising glowing fireflies */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {risingFireflies.map((f, i) => (
            <motion.span
              key={i}
              style={{
                left: f.left,
                bottom: "-12px",
                width: f.size,
                height: f.size,
              }}
              className="absolute rounded-full bg-gold/75 shadow-[0_0_14px_rgba(232,201,149,0.9)]"
              animate={{
                y: [0, -680],
                x: [0, i % 2 === 0 ? 28 : -28, 0],
                opacity: [0, 0.85, 0.55, 0],
              }}
              transition={{
                duration: f.dur,
                delay: f.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>
      )}

      {/* Interactive Glowing Crescent Moon */}
      <motion.button
        type="button"
        onClick={handleMoonClick}
        aria-label="Tap the moon for a sparkle burst"
        initial={{ opacity: 0, scale: 0.72, y: -16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        whileHover={{ scale: 1.1, rotate: -6 }}
        whileTap={{ scale: 0.92 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute top-9 right-5 sm:top-12 sm:right-14 md:right-20 z-20 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full"
      >
        <div className="relative h-20 w-20 sm:h-28 sm:w-28 animate-float-slow">
          <div className="absolute inset-0 rounded-full bg-gold/30 blur-2xl" />
          <svg
            viewBox="0 0 100 100"
            className="relative h-full w-full drop-shadow-[0_0_26px_rgba(232,201,149,0.6)]"
            fill="none"
          >
            <path
              d="M68 16C48 16 32 32 32 52C32 72 48 88 68 88C72.2 88 76.2 87.3 80 86C72.8 92.2 63.4 96 53 96C29.8 96 11 77.2 11 54C11 30.8 29.8 12 53 12C61.2 12 68.8 14.3 75.3 18.4C72.9 16.9 70.5 16 68 16Z"
              fill="url(#moonGrad)"
            />
            <defs>
              <linearGradient id="moonGrad" x1="15" y1="12" x2="78" y2="90">
                <stop offset="0%" stopColor="#FFF7ED" />
                <stop offset="55%" stopColor="#E8C995" />
                <stop offset="100%" stopColor="#DFA6B8" />
              </linearGradient>
            </defs>
          </svg>
          <AnimatePresence>
            {moonWink && (
              <motion.span
                initial={{ opacity: 0, y: 6, scale: 0.85 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4 }}
                className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-burgundy/90 border border-gold/40 px-2.5 py-0.5 font-hand text-sm text-gold shadow-lg"
              >
                happy new year! ✨
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </motion.button>

      {/* Playful Floating Timeline Chips (Desktop/Tablet) */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-0 z-10"
      >
        {CHAPTER_CHIPS.map((chip, idx) => (
          <motion.div
            key={chip.label}
            style={{
              top: chip.top,
              left: chip.left,
              right: chip.right,
              rotate: chip.tilt,
            }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={
              prefersReducedMotion
                ? { opacity: 0.85, scale: 1 }
                : {
                    opacity: [0.65, 0.95, 0.65],
                    scale: 1,
                    y: [0, idx % 2 === 0 ? -12 : 12, 0],
                  }
            }
            transition={{
              opacity: { duration: 4.5, repeat: Infinity, delay: idx * 0.7 },
              y: { duration: 6 + idx, repeat: Infinity, ease: "easeInOut" },
              scale: { duration: 0.8, delay: 0.9 + idx * 0.15 },
            }}
            className="absolute rounded-2xl border border-gold/25 bg-midnight-soft/65 px-3.5 py-2 backdrop-blur-md shadow-lg"
          >
            <div className="flex items-center gap-1.5">
              <Star className="h-3 w-3 text-gold" fill="currentColor" />
              <span className="text-xs font-semibold text-gold">
                {chip.label}
              </span>
            </div>
            <p className="font-hand text-base text-blush leading-none mt-0.5">
              {chip.note}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Subtle floating hearts */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {floatingHearts.map((h, i) => (
          <motion.span
            key={i}
            style={{ left: h.left, top: h.top }}
            className="absolute text-dusty-pink/40"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -32, 0],
                    opacity: [0.22, 0.65, 0.22],
                    rotate: [-8, 8, -8],
                    scale: [0.95, 1.15, 0.95],
                  }
            }
            transition={{
              duration: h.dur,
              delay: h.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Heart
              style={{ width: h.size, height: h.size }}
              fill="currentColor"
            />
          </motion.span>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Big Festive Happy New Year Banner */}
        <motion.div
          initial={{ opacity: 0, y: -12, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="mb-5 flex flex-col items-center gap-1.5"
        >
          <div className="inline-flex items-center gap-2.5 sm:gap-3.5">
            <Sparkles className="h-5 w-5 sm:h-7 sm:w-7 text-gold animate-pulse shrink-0" />
            <p className="font-display uppercase tracking-[0.18em] sm:tracking-[0.24em] text-2xl sm:text-4xl md:text-5xl font-semibold text-gold-shimmer drop-shadow-[0_4px_24px_rgba(232,201,149,0.4)]">
              Happy New Year {relationshipConfig.upcomingYear}
            </p>
            <Sparkles className="h-5 w-5 sm:h-7 sm:w-7 text-gold animate-pulse shrink-0" />
          </div>
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.28em] text-blush/80">
            A Little Universe Made Just For
          </span>
        </motion.div>

        {/* Lenita's Celestial Portrait — Elegant Orbital Locket */}
        <motion.div
          initial={{ opacity: 0, scale: 0.78, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mb-6 flex items-center justify-center"
        >
          <motion.button
            type="button"
            onClick={handleStarPortraitClick}
            aria-label="Lenita — the star of my universe"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="group relative flex h-56 w-56 sm:h-68 sm:w-68 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold cursor-pointer"
            style={{ width: "min(272px, 72vw)", height: "min(272px, 72vw)" }}
          >
            {/* Soft dreamy backlight aura */}
            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [1, 1.1, 1], opacity: [0.55, 0.85, 0.55] }
              }
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-dusty-pink/45 via-gold/35 to-lavender/45 blur-3xl"
            />

            {/* Tilted golden celestial orbital ring (like a delicate halo) */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 280 280"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              animate={
                prefersReducedMotion ? undefined : { rotate: [-14, -10, -14] }
              }
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            >
              <defs>
                <linearGradient id="orbitRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(200,184,232,0.15)" />
                  <stop offset="30%" stopColor="#E8C995" />
                  <stop offset="70%" stopColor="#F6DCE5" />
                  <stop offset="100%" stopColor="rgba(223,166,184,0.2)" />
                </linearGradient>
              </defs>
              {/* Outer subtle circular halo */}
              <circle
                cx="140"
                cy="140"
                r="116"
                fill="none"
                stroke="rgba(232,201,149,0.28)"
                strokeWidth="1"
              />
              {/* Tilted sweeping ellipse ring */}
              <ellipse
                cx="140"
                cy="140"
                rx="132"
                ry="46"
                fill="none"
                stroke="url(#orbitRingGrad)"
                strokeWidth="1.8"
                opacity="0.88"
              />
              {/* Sleek orbiting diamond pearl on the ring */}
              <circle cx="24" cy="149" r="3.5" fill="#FFF7ED" />
              <circle cx="256" cy="131" r="4.5" fill="#E8C995" />
            </motion.svg>

            {/* Portrait inside clean rose-gold double-ring locket */}
            <div className="relative h-44 w-44 sm:h-52 sm:w-52 rounded-full p-[3px] bg-gradient-to-tr from-dusty-pink via-gold to-lavender shadow-[0_14px_45px_-8px_rgba(0,0,0,0.65),0_0_36px_rgba(232,201,149,0.35)]">
              <div className="h-full w-full overflow-hidden rounded-full bg-midnight-soft ring-2 ring-midnight/70">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/lenita.jpg"
                  alt="Lenita — the star of my universe"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </div>

            {/* Curved 4-point diamond sparkles */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [0.85, 1.2, 0.85], opacity: [0.65, 1, 0.65] }
              }
              transition={{ duration: 2.6, repeat: Infinity }}
              className="pointer-events-none absolute top-4 right-5 h-7 w-7 text-gold drop-shadow-[0_0_10px_rgba(232,201,149,0.9)]"
              fill="currentColor"
            >
              <path d="M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z" />
            </motion.svg>

            <motion.svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [1, 0.75, 1], opacity: [0.9, 0.45, 0.9] }
              }
              transition={{ duration: 3.1, delay: 0.7, repeat: Infinity }}
              className="pointer-events-none absolute bottom-6 left-4 h-5 w-5 text-blush drop-shadow-[0_0_8px_rgba(246,220,229,0.9)]"
              fill="currentColor"
            >
              <path d="M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z" />
            </motion.svg>

            <motion.svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [0.7, 1.15, 0.7], opacity: [0.5, 0.95, 0.5] }
              }
              transition={{ duration: 2.9, delay: 1.2, repeat: Infinity }}
              className="pointer-events-none absolute top-14 left-2 h-3.5 w-3.5 text-lavender"
              fill="currentColor"
            >
              <path d="M12 0C12.8 7.5 16.5 11.2 24 12C16.5 12.8 12.8 16.5 12 24C11.2 16.5 7.5 12.8 0 12C7.5 11.2 11.2 7.5 12 0Z" />
            </motion.svg>
          </motion.button>

          {/* Playful pop-up when tapping her portrait */}
          <AnimatePresence>
            {starCompliment && (
              <motion.span
                initial={{ opacity: 0, y: 10, scale: 0.88 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-burgundy/95 border border-gold/55 px-4 py-1.5 font-hand text-xl text-gold shadow-xl z-20"
              >
                the literal star of my universe ✨
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Big Main Attraction: LENITA */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42 }}
          className="font-serif italic text-xl sm:text-2xl text-blush/90"
        >
          Hey, my favourite human...
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
          className="mt-1 font-display italic text-6xl sm:text-8xl md:text-[108px] font-semibold tracking-tight leading-[1.02] text-gold-shimmer drop-shadow-[0_10px_38px_rgba(232,201,149,0.35)]"
        >
          {relationshipConfig.partnerName}
          <span className="inline-block ml-2 text-3xl sm:text-5xl align-middle text-dusty-pink">
            ❤️
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 space-y-2 text-base sm:text-xl font-serif text-blush/92 leading-relaxed max-w-xl mx-auto"
        >
          <p>{relationshipConfig.hero.subtitleLine1}</p>
          <p className="text-lavender/95 italic">
            {relationshipConfig.hero.subtitleLine2}
          </p>
        </motion.div>

        {/* Handwritten annotation */}
        <motion.p
          initial={{ opacity: 0, rotate: -3, y: 10 }}
          animate={{ opacity: 1, rotate: -1.5, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-4 font-hand text-2xl sm:text-[28px] text-gold/95 tracking-wide"
        >
          “{relationshipConfig.hero.annotation}”
        </motion.p>

        {/* Enter CTA with lively glow pulse */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.85, delay: 1.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <motion.button
            type="button"
            onClick={handleEnter}
            whileHover={{ scale: 1.07, y: -2 }}
            whileTap={{ scale: 0.94 }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    boxShadow: [
                      "0 0 24px rgba(223,166,184,0.45), 0 0 50px rgba(232,201,149,0.2)",
                      "0 0 38px rgba(223,166,184,0.7), 0 0 75px rgba(232,201,149,0.4)",
                      "0 0 24px rgba(223,166,184,0.45), 0 0 50px rgba(232,201,149,0.2)",
                    ],
                  }
            }
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
            className="group relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-dusty-pink via-blush to-gold px-8 sm:px-9 py-4 text-sm sm:text-base font-semibold text-midnight cursor-pointer"
          >
            <span>{relationshipConfig.hero.buttonLabel}</span>
            <motion.span
              animate={
                prefersReducedMotion
                  ? undefined
                  : { scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }
              }
              transition={{ duration: 1.8, repeat: Infinity }}
              className="inline-flex"
            >
              <Heart className="h-4 w-4 text-burgundy" fill="currentColor" />
            </motion.span>
          </motion.button>

          {/* Rotating playful teaser text */}
          <div className="min-h-[32px] flex items-center justify-center px-2">
            <AnimatePresence mode="wait">
              <motion.span
                key={teaserIdx}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="font-medium text-sm sm:text-base tracking-wide text-gold/95"
              >
                {PLAYFUL_TEASERS[teaserIdx]}
              </motion.span>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Compact milestone strip on mobile */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.35 }}
          className="lg:hidden mt-7 flex flex-wrap items-center justify-center gap-2"
        >
          {CHAPTER_CHIPS.map((c) => (
            <span
              key={c.label}
              className="rounded-full border border-gold/25 bg-midnight-soft/60 px-3 py-1 text-[10px] font-medium tracking-wider text-gold/90"
            >
              {c.label} · {c.note}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Subtle scroll cue */}
      <motion.button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onEnter();
        }}
        aria-label="Scroll to Our Little Story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.4, duration: 0.8 },
          y: { delay: 1.4, duration: 2, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-gold/80 hover:text-gold transition-colors"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.button>
    </section>
  );
}
