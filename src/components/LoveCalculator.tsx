"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, Heart, RotateCcw } from "lucide-react";
import { surprisesConfig } from "@/config/surprises";
import { useInteractionEffects } from "./InteractionEffects";

export default function LoveCalculator() {
  const { spawnFromEvent } = useInteractionEffects();
  const [status, setStatus] = useState<"idle" | "running" | "error">("idle");
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const startTest = (e: React.MouseEvent<HTMLButtonElement>) => {
    clearTimer();
    setProgress(0);
    setStatus("running");
    spawnFromEvent(e, { count: 8, mode: "hearts" });

    let current = 0;
    timerRef.current = window.setInterval(() => {
      // Smoothly accelerate then slow down right before 99% for comedic effect
      const step = current < 65 ? 4 : current < 88 ? 2 : 1;
      current = Math.min(99, current + step);
      setProgress(current);

      if (current >= 99) {
        clearTimer();
        window.setTimeout(() => {
          setStatus("error");
        }, 420);
      }
    }, 55);
  };

  return (
    <div className="paper-texture relative rounded-2xl border border-burgundy/15 p-6 sm:p-7 shadow-paper flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy/65">
            Exhibit B
          </span>
          <span className="rounded-full bg-lavender/45 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-midnight">
            “Science”
          </span>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl text-burgundy font-medium leading-snug">
          {surprisesConfig.loveCalculator.heading}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-midnight/75 italic font-serif">
          {surprisesConfig.loveCalculator.footnote}
        </p>
      </div>

      {/* Meter */}
      <div className="mt-7 space-y-4">
        <div className="flex items-end justify-between">
          <span className="text-xs uppercase tracking-widest text-burgundy/70">
            Affection Level
          </span>
          <span className="font-display text-3xl font-semibold text-burgundy tabular-nums">
            {status === "error" ? "∞%" : `${progress}%`}
          </span>
        </div>

        <div className="relative h-4 w-full overflow-hidden rounded-full bg-burgundy/10 border border-burgundy/15">
          <motion.div
            className={`h-full rounded-full transition-colors duration-300 ${
              status === "error"
                ? "bg-gradient-to-r from-burgundy via-dusty-pink to-gold"
                : "bg-gradient-to-r from-dusty-pink via-burgundy to-dusty-pink"
            }`}
            animate={{ width: `${status === "error" ? 100 : progress}%` }}
            transition={{ duration: 0.15 }}
          />
        </div>

        <AnimatePresence mode="wait">
          {status === "error" ? (
            <motion.div
              key="error-box"
              initial={{ opacity: 0, scale: 0.94, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-xl border border-burgundy/30 bg-burgundy text-cream p-4 text-left shadow-md"
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="h-5 w-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-gold leading-snug">
                    {surprisesConfig.loveCalculator.errorTitle}
                  </p>
                  <p className="mt-1.5 text-xs text-blush/90 leading-relaxed">
                    {surprisesConfig.loveCalculator.errorSubtitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={startTest}
                className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium text-gold hover:text-cream transition-colors"
              >
                <RotateCcw className="h-3 w-3" />
                {surprisesConfig.loveCalculator.retestLabel}
              </button>
            </motion.div>
          ) : (
            <motion.button
              key="run-btn"
              type="button"
              onClick={startTest}
              disabled={status === "running"}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-5 py-2.5 text-sm font-medium text-cream shadow-sm hover:bg-[#7A3555] disabled:opacity-70 transition-all"
            >
              <Heart
                className={`h-4 w-4 text-dusty-pink ${
                  status === "running" ? "animate-ping" : ""
                }`}
                fill="currentColor"
              />
              <span>
                {status === "running"
                  ? "Measuring extreme affection..."
                  : surprisesConfig.loveCalculator.buttonLabel}
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
