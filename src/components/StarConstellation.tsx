"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, Star } from "lucide-react";
import { reasonsConfig } from "@/config/reasons";
import ReasonCard from "./ReasonCard";
import { useInteractionEffects } from "./InteractionEffects";

export default function StarConstellation() {
  const prefersReducedMotion = useReducedMotion();
  const { spawnBurst, spawnFromEvent } = useInteractionEffects();
  const [discovered, setDiscovered] = useState<number[]>([]);
  const [activeId, setActiveId] = useState<number | null>(null);
  const [celebrated, setCelebrated] = useState(false);

  const total = reasonsConfig.reasons.length;
  const allFound = discovered.length === total;

  const activeReason = useMemo(
    () => reasonsConfig.reasons.find((r) => r.id === activeId) ?? null,
    [activeId]
  );

  // Subtle background dust stars (deterministic)
  const bgStars = useMemo(() => {
    const arr: {
      id: number;
      left: string;
      top: string;
      size: number;
      delay: number;
    }[] = [];
    for (let i = 0; i < 42; i++) {
      const s1 = ((i * 7919 + 104729) % 10000) / 100;
      const s2 = ((i * 6271 + 49157) % 10000) / 100;
      arr.push({
        id: i,
        left: `${s1.toFixed(2)}%`,
        top: `${s2.toFixed(2)}%`,
        size: i % 5 === 0 ? 2.6 : 1.5,
        delay: (i % 7) * 0.45,
      });
    }
    return arr;
  }, []);

  const openStar = (
    id: number,
    event?: React.MouseEvent<HTMLButtonElement>
  ) => {
    setActiveId(id);
    if (event) {
      spawnFromEvent(event, { count: 10, mode: "sparkles" });
    }
    setDiscovered((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      if (next.length === total && !celebrated) {
        setCelebrated(true);
        if (typeof window !== "undefined") {
          window.setTimeout(() => {
            spawnBurst(window.innerWidth / 2, window.innerHeight / 2, {
              count: 26,
              mode: "celebration",
            });
          }, 250);
        }
      }
      return next;
    });
  };

  const handleNavigate = (direction: -1 | 1) => {
    if (activeId === null) return;
    const idx = reasonsConfig.reasons.findIndex((r) => r.id === activeId);
    const nextIdx = (idx + direction + total) % total;
    openStar(reasonsConfig.reasons[nextIdx].id);
  };

  const revealNextUndiscovered = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = reasonsConfig.reasons.find((r) => !discovered.includes(r.id));
    if (next) {
      openStar(next.id, e);
    } else {
      openStar(reasonsConfig.reasons[0].id, e);
    }
  };

  return (
    <section
      id="reasons"
      aria-labelledby="reasons-heading"
      className="relative night-sky text-cream py-20 sm:py-28 px-5 sm:px-8 overflow-hidden"
    >
      {/* Moonlight aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 h-80 w-80 sm:h-[520px] sm:w-[520px] rounded-full bg-lavender/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-10 h-72 w-72 rounded-full bg-dusty-pink/12 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-midnight-soft/60 px-4 py-1.5 mb-5">
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-gold/90">
              Interactive Constellation
            </span>
          </div>

          <h2
            id="reasons-heading"
            className="font-display italic text-3xl sm:text-5xl font-medium tracking-tight text-cream"
          >
            {reasonsConfig.heading}
          </h2>

          <p className="mt-4 font-serif text-xl sm:text-2xl text-blush/95 leading-snug">
            {reasonsConfig.subtitle}
          </p>

          {/* Bold, impossible-to-miss instruction badge */}
          <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold/20 border border-gold/55 px-5 py-2 text-sm sm:text-base font-semibold text-gold shadow-glow">
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>Tap every glowing star (1–12) to read your reasons!</span>
          </div>

          {/* Discovery Counter */}
          <div className="mt-6 flex flex-col items-center gap-3">
            <div className="inline-flex items-center gap-3 rounded-full border border-gold/40 bg-midnight-deep/75 px-6 py-2.5 backdrop-blur-md">
              <Star
                className={`h-5 w-5 ${
                  allFound ? "text-gold animate-pulse" : "text-lavender"
                }`}
                fill="currentColor"
              />
              <span className="text-base sm:text-lg font-semibold tracking-wide text-cream">
                Discovered:{" "}
                <span className="text-gold">
                  {discovered.length}/{total}
                </span>
              </span>
            </div>

            <div className="h-2.5 w-60 overflow-hidden rounded-full bg-cream/15">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-lavender via-dusty-pink to-gold"
                initial={{ width: 0 }}
                animate={{ width: `${(discovered.length / total) * 100}%` }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>

        {/* Constellation Sky Canvas */}
        <div className="relative mt-12 mx-auto max-w-4xl aspect-[4/3] sm:aspect-[16/10] rounded-3xl border border-lavender/20 bg-gradient-to-b from-[#170F24]/90 via-[#21172C]/85 to-[#2D1A35]/90 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.65)] overflow-hidden">
          {/* Background ambient dust */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {bgStars.map((s) => (
              <motion.span
                key={s.id}
                style={{
                  left: s.left,
                  top: s.top,
                  width: s.size,
                  height: s.size,
                }}
                className="absolute rounded-full bg-cream/45"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: [0.2, 0.75, 0.2] }
                }
                transition={{
                  duration: 3.5,
                  delay: s.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>

          {/* Faint moonlight halo in top-right */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 -right-10 h-44 w-44 rounded-full bg-gold/15 blur-3xl"
          />

          {/* SVG Connecting Lines */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {reasonsConfig.connections.map(([fromId, toId], idx) => {
              const from = reasonsConfig.reasons.find((r) => r.id === fromId);
              const to = reasonsConfig.reasons.find((r) => r.id === toId);
              if (!from || !to) return null;
              const bothLit =
                discovered.includes(fromId) && discovered.includes(toId);
              const oneLit =
                discovered.includes(fromId) || discovered.includes(toId);

              return (
                <motion.line
                  key={`${fromId}-${toId}-${idx}`}
                  x1={from.x}
                  y1={from.y}
                  x2={to.x}
                  y2={to.y}
                  stroke={allFound ? "#E8C995" : bothLit ? "#DFA6B8" : "#C8B8E8"}
                  strokeWidth={allFound ? 0.55 : bothLit ? 0.42 : 0.22}
                  strokeOpacity={allFound ? 0.92 : bothLit ? 0.65 : oneLit ? 0.3 : 0.16}
                  initial={false}
                  animate={{
                    strokeOpacity: allFound
                      ? [0.65, 1, 0.65]
                      : bothLit
                      ? 0.72
                      : oneLit
                      ? 0.32
                      : 0.16,
                  }}
                  transition={
                    allFound
                      ? { duration: 2.6, repeat: Infinity, delay: idx * 0.08 }
                      : { duration: 0.4 }
                  }
                />
              );
            })}
          </svg>

          {/* 12 Clickable Stars */}
          {reasonsConfig.reasons.map((star, idx) => {
            const isFound = discovered.includes(star.id);
            const sizeClasses =
              star.size === "lg"
                ? "h-10 w-10 sm:h-12 sm:w-12"
                : "h-9 w-9 sm:h-11 sm:w-11";

            return (
              <motion.button
                key={star.id}
                type="button"
                onClick={(e) => openStar(star.id, e)}
                aria-label={`Reveal reason ${star.id}${
                  isFound ? " (discovered)" : ""
                }`}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05, duration: 0.45 }}
                whileHover={{ scale: 1.25 }}
                whileTap={{ scale: 0.92 }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-gold ${sizeClasses}`}
              >
                {/* Glow ring */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-0 rounded-full transition-all duration-500 ${
                    isFound
                      ? "bg-gold/30 blur-md scale-125"
                      : "bg-lavender/15 blur-sm group-hover:bg-dusty-pink/30"
                  }`}
                />
                {/* Star icon */}
                <motion.span
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : allFound
                      ? { scale: [1, 1.22, 1], rotate: [0, 12, 0] }
                      : isFound
                      ? { scale: [1, 1.1, 1] }
                      : { opacity: [0.7, 1, 0.7] }
                  }
                  transition={{
                    duration: allFound ? 2.2 : 3.2,
                    delay: idx * 0.12,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="relative flex items-center justify-center"
                >
                  <Star
                    className={`transition-colors duration-300 ${
                      star.size === "lg"
                        ? "h-6 w-6 sm:h-7 sm:w-7"
                        : "h-5 w-5 sm:h-6 sm:w-6"
                    } ${
                      isFound
                        ? "text-gold drop-shadow-[0_0_12px_rgba(232,201,149,0.95)]"
                        : "text-cream/85 group-hover:text-blush"
                    }`}
                    fill={isFound ? "currentColor" : "rgba(255,247,237,0.35)"}
                  />
                  <span
                    className={`absolute text-[9px] font-bold leading-none ${
                      isFound ? "text-midnight" : "text-midnight/90"
                    }`}
                  >
                    {star.id}
                  </span>
                </motion.span>
              </motion.button>
            );
          })}

          {/* Completion celebratory shimmer banner */}
          <AnimatePresence>
            {allFound && (
              <motion.div
                initial={{ opacity: 0, y: 18, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] sm:w-auto max-w-md rounded-2xl border border-gold/50 bg-midnight-deep/85 px-5 py-3 text-center backdrop-blur-md shadow-glow"
              >
                <p className="font-display italic text-lg text-gold">
                  {reasonsConfig.completedHeading}
                </p>
                <p className="text-xs sm:text-sm text-blush/90 mt-0.5">
                  {reasonsConfig.completedMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Helpful mobile/quick-reveal button */}
        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={revealNextUndiscovered}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold/55 bg-gold/20 px-7 py-3.5 text-base font-semibold text-gold shadow-glow hover:bg-gold/30 hover:scale-[1.03] transition-all"
          >
            <Sparkles className="h-5 w-5" />
            <span>
              {allFound ? "Re-read a star" : "Reveal next star"}
            </span>
          </button>
          <span className="font-hand text-2xl sm:text-3xl text-blush">
            or tap any star right in the sky ✨
          </span>
        </div>
      </div>

      {/* Floating Reason Card Modal */}
      <ReasonCard
        reason={activeReason}
        total={total}
        onClose={() => setActiveId(null)}
        onPrev={() => handleNavigate(-1)}
        onNext={() => handleNavigate(1)}
      />
    </section>
  );
}
