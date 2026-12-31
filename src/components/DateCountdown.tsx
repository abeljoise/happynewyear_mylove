"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarHeart, Heart, Sparkles } from "lucide-react";
import { useInteractionEffects } from "./InteractionEffects";

const TARGET_DATE_ISO = "2027-01-02T11:00:00";

interface TimeLeft {
  totalMs: number;
  hours: string;
  minutes: string;
  seconds: string;
}

function getTimeLeft(): TimeLeft {
  const target = new Date(TARGET_DATE_ISO).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const totalHours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    totalMs: diff,
    hours: String(totalHours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

const FLOATING_KISSES = [
  { emoji: "😘", left: "6%", top: "16%", delay: 0 },
  { emoji: "💋", right: "7%", top: "18%", delay: 0.9 },
  { emoji: "❤️", left: "10%", bottom: "16%", delay: 1.5 },
  { emoji: "😘", right: "9%", bottom: "14%", delay: 0.4 },
  { emoji: "💋", left: "48%", top: "8%", delay: 1.8 },
];

export default function DateCountdown() {
  const prefersReducedMotion = useReducedMotion();
  const { spawnFromEvent } = useInteractionEffects();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const [kissCount, setKissCount] = useState(0);

  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const id = window.setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const isDateTime = timeLeft !== null && timeLeft.totalMs === 0;

  const handleKissButton = (e: React.MouseEvent<HTMLButtonElement>) => {
    setKissCount((c) => c + 1);
    spawnFromEvent(e, { count: 20, mode: "hearts" });
  };

  return (
    <section
      id="jan-2-date"
      aria-labelledby="jan-2-heading"
      className="relative night-sky text-cream py-20 sm:py-24 px-5 sm:px-8 overflow-hidden"
    >
      {/* Ambient rose-gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 sm:h-[520px] sm:w-[520px] rounded-full bg-dusty-pink/20 blur-[120px]"
      />

      {/* Floating kissing emojis */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {FLOATING_KISSES.map((k, idx) => (
          <motion.span
            key={idx}
            style={{
              left: k.left,
              right: k.right,
              top: k.top,
              bottom: k.bottom,
            }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -18, 0],
                    rotate: [-8, 8, -8],
                    opacity: [0.45, 0.9, 0.45],
                  }
            }
            transition={{
              duration: 4.6 + idx * 0.4,
              delay: k.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute text-2xl sm:text-3xl select-none"
          >
            {k.emoji}
          </motion.span>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto max-w-3xl rounded-3xl border border-gold/45 bg-gradient-to-br from-[#2B1835]/90 via-midnight/90 to-[#3D1D36]/90 p-7 sm:p-11 text-center shadow-[0_30px_80px_-20px_rgba(0,0,0,0.65),0_0_45px_rgba(223,166,184,0.22)] backdrop-blur-md"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-burgundy/60 px-4 py-1.5 mb-5">
          <CalendarHeart className="h-4 w-4 text-gold" />
          <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            Next Date · Jan 2nd · 11:00 AM
          </span>
        </div>

        <h2
          id="jan-2-heading"
          className="font-display italic text-3xl sm:text-5xl font-semibold text-gold-shimmer leading-tight"
        >
          Countdown to Jan 2nd 😘💋
        </h2>

        <p className="mt-4 font-serif text-lg sm:text-2xl text-blush/95 leading-relaxed max-w-xl mx-auto">
          It&apos;s going to be thrilling — get ready for{" "}
          <span className="text-gold italic">loads of kisses</span>,{" "}
          <span className="text-dusty-pink italic">warm cuddles</span>, and all
          my attention at{" "}
          <span className="font-semibold text-cream">11:00 AM sharp</span>.
          😘💋❤️😘
        </p>

        {/* Live Countdown Boxes: HRS / MINS / SECS */}
        {isDateTime ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mt-8 rounded-2xl border border-gold/55 bg-burgundy/80 px-6 py-6 shadow-glow"
          >
            <p className="font-display italic text-3xl sm:text-4xl text-gold">
              IT&apos;S JAN 2ND — DATE TIME! 😘💋❤️
            </p>
            <p className="mt-2 font-hand text-2xl text-blush">
              Come claim all your kisses &amp; cuddles right now!
            </p>
          </motion.div>
        ) : (
          <div
            aria-live="polite"
            className="mt-8 grid grid-cols-3 gap-3 sm:gap-5 max-w-lg mx-auto"
          >
            {[
              { value: timeLeft?.hours ?? "--", label: "Hours" },
              { value: timeLeft?.minutes ?? "--", label: "Mins" },
              { value: timeLeft?.seconds ?? "--", label: "Secs" },
            ].map((unit) => (
              <div
                key={unit.label}
                className="relative overflow-hidden rounded-2xl border border-gold/40 bg-midnight-deep/80 px-3 py-5 sm:px-5 sm:py-6 shadow-lg"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent"
                />
                <span className="block font-display text-4xl sm:text-6xl font-semibold text-gold tabular-nums leading-none drop-shadow-[0_0_16px_rgba(232,201,149,0.35)]">
                  {unit.value}
                </span>
                <span className="mt-2 block text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-blush/85">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Kiss Emoji Strip */}
        <p
          aria-hidden="true"
          className="mt-6 text-2xl sm:text-3xl tracking-widest select-none"
        >
          😘 💋 😘 💋 ❤️ 😘 💋
        </p>

        {/* Interactive kiss button */}
        <div className="mt-6 flex flex-col items-center gap-2.5">
          <motion.button
            type="button"
            onClick={handleKissButton}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-dusty-pink via-blush to-gold px-7 py-3.5 text-sm sm:text-base font-semibold text-midnight shadow-glow-pink cursor-pointer"
          >
            <Heart className="h-4 w-4 text-burgundy" fill="currentColor" />
            <span>
              Collect a preview kiss 😘
              {kissCount > 0 ? ` (${kissCount})` : ""}
            </span>
          </motion.button>
          <span className="inline-flex items-center gap-1 font-hand text-xl sm:text-2xl text-gold/90">
            <Sparkles className="h-4 w-4" />
            {kissCount > 0
              ? `${kissCount} kiss${kissCount === 1 ? "" : "es"} queued for Jan 2nd at 11 AM 💋`
              : "every tap adds another kiss for Jan 2nd 💋"}
          </span>
        </div>
      </motion.div>
    </section>
  );
}
