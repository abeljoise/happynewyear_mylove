"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FastForward, Heart, RotateCcw, Sparkles } from "lucide-react";
import { letterConfig } from "@/config/letter";
import { useInteractionEffects } from "./InteractionEffects";

export default function FinalLetter() {
  const prefersReducedMotion = useReducedMotion();
  const { spawnFromEvent } = useInteractionEffects();
  const [opened, setOpened] = useState(false);
  const [typedLength, setTypedLength] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const intervalRef = useRef<number | null>(null);

  const fullText = letterConfig.body;

  const stopTyping = () => {
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const startTyping = () => {
    stopTyping();
    if (prefersReducedMotion) {
      setTypedLength(fullText.length);
      setIsDone(true);
      return;
    }
    setTypedLength(0);
    setIsDone(false);
    let idx = 0;
    intervalRef.current = window.setInterval(() => {
      idx += 2;
      if (idx >= fullText.length) {
        setTypedLength(fullText.length);
        setIsDone(true);
        stopTyping();
      } else {
        setTypedLength(idx);
      }
    }, 24);
  };

  useEffect(() => {
    return () => stopTyping();
  }, []);

  const handleOpen = (e: React.MouseEvent<HTMLButtonElement>) => {
    setOpened(true);
    spawnFromEvent(e, { count: 20, mode: "hearts" });
    window.setTimeout(() => {
      startTyping();
    }, 450);
  };

  const handleSkip = () => {
    stopTyping();
    setTypedLength(fullText.length);
    setIsDone(true);
  };

  return (
    <section
      id="letter"
      aria-labelledby="letter-heading"
      className="relative night-sky text-cream pt-20 pb-16 sm:pt-28 sm:pb-24 px-5 sm:px-8 overflow-hidden"
    >
      {/* Warm ambient glow behind letter */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 h-80 w-80 sm:h-[520px] sm:w-[520px] rounded-full bg-dusty-pink/15 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-2xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-midnight-soft/60 px-4 py-1.5 mb-5">
            <Heart className="h-3.5 w-3.5 text-dusty-pink" fill="currentColor" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-gold/90">
              The Final Love Letter
            </span>
          </div>

          <h2
            id="letter-heading"
            className="font-display italic text-3xl sm:text-5xl text-cream font-medium tracking-tight"
          >
            {letterConfig.heading}
          </h2>

          <p className="mt-4 font-serif text-lg sm:text-xl text-blush/85">
            {letterConfig.subtitle}
          </p>
        </motion.div>

        {/* Envelope -> Letter reveal */}
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="sealed-envelope"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -16 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center"
            >
              <motion.button
                type="button"
                onClick={handleOpen}
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Open final love letter envelope"
                className="group relative w-full max-w-md aspect-[16/10] rounded-2xl bg-gradient-to-br from-[#F9EAEF] via-[#FFF7ED] to-[#EFE2F5] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.6),0_0_45px_rgba(232,201,149,0.2)] border border-gold/60 overflow-hidden flex flex-col items-center justify-center"
              >
                {/* Decorative vintage envelope triangles */}
                <svg
                  viewBox="0 0 400 250"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0 0 L200 135 L400 0"
                    fill="rgba(223, 166, 184, 0.25)"
                    stroke="rgba(100, 43, 69, 0.2)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M0 250 L155 120 M400 250 L245 120"
                    stroke="rgba(100, 43, 69, 0.14)"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="10"
                    y="10"
                    width="380"
                    height="230"
                    rx="12"
                    fill="none"
                    stroke="rgba(232, 201, 149, 0.4)"
                    strokeDasharray="4 4"
                  />
                </svg>

                {/* Wax Seal */}
                <motion.div
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scale: [1, 1.06, 1] }
                  }
                  transition={{ duration: 2.6, repeat: Infinity }}
                  className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-[#8A3B5E] to-burgundy text-gold shadow-xl ring-4 ring-gold/45 group-hover:scale-110 transition-transform"
                >
                  <Heart className="h-8 w-8" fill="currentColor" />
                </motion.div>

                <p className="relative z-10 mt-5 font-hand text-3xl text-burgundy">
                  For Lenita ❤️
                </p>
                <p className="relative z-10 mt-1.5 text-sm sm:text-base font-semibold uppercase tracking-[0.16em] text-burgundy/85">
                  {letterConfig.envelopePrompt}
                </p>
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="open-letter"
              initial={{ opacity: 0, y: 36, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative rounded-2xl lined-paper text-midnight p-7 sm:p-11 shadow-[0_35px_85px_-20px_rgba(0,0,0,0.65),0_0_40px_rgba(232,201,149,0.2)] border border-gold/50"
            >
              {/* Washi tape accent */}
              <div
                aria-hidden="true"
                className="washi-tape absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-28 bg-gold/60 -rotate-1 rounded-[2px]"
              />

              {/* Controls bar */}
              <div className="flex items-center justify-between gap-2 pb-4 mb-5 border-b border-burgundy/15">
                <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-burgundy/65">
                  <Sparkles className="h-3.5 w-3.5 text-gold-deep" />
                  A letter from Abel
                </span>

                {!isDone ? (
                  <button
                    type="button"
                    onClick={handleSkip}
                    className="inline-flex items-center gap-1.5 rounded-full bg-blush/60 px-3 py-1 text-xs font-medium text-burgundy hover:bg-dusty-pink/50 transition-colors"
                  >
                    <FastForward className="h-3 w-3" />
                    {letterConfig.skipButtonLabel}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={startTyping}
                    className="inline-flex items-center gap-1.5 rounded-full bg-blush/60 px-3 py-1 text-xs font-medium text-burgundy hover:bg-dusty-pink/50 transition-colors"
                  >
                    <RotateCcw className="h-3 w-3" />
                    {letterConfig.replayTypingLabel}
                  </button>
                )}
              </div>

              {/* Letter body with typewriter effect */}
              <div className="min-h-[340px] sm:min-h-[380px] whitespace-pre-wrap font-hand text-[22px] sm:text-[26px] leading-[1.55] text-burgundy tracking-[0.01em]">
                {fullText.slice(0, typedLength)}
                {!isDone && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ duration: 0.7, repeat: Infinity }}
                    className="inline-block ml-0.5 h-6 w-[2px] bg-burgundy align-middle"
                  />
                )}
              </div>

              {isDone && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.35 }}
                  className="mt-8 pt-4 border-t border-dashed border-burgundy/20 text-center font-serif italic text-sm text-burgundy/70"
                >
                  {letterConfig.postscript}
                </motion.p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
