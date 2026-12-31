"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Heart, RefreshCw, Sparkles } from "lucide-react";
import { surprisesConfig } from "@/config/surprises";
import { useInteractionEffects } from "./InteractionEffects";

export default function GiftBox() {
  const { spawnFromEvent } = useInteractionEffects();
  const [opened, setOpened] = useState(false);
  const [messageIndex, setMessageIndex] = useState<number | null>(null);

  const openBox = (e: React.MouseEvent<HTMLButtonElement>) => {
    const messages = surprisesConfig.giftBox.messages;
    let next = Math.floor(Math.random() * messages.length);
    if (messages.length > 1 && next === messageIndex) {
      next = (next + 1) % messages.length;
    }
    setMessageIndex(next);
    setOpened(true);
    spawnFromEvent(e, { count: 20, mode: "celebration" });
  };

  return (
    <div className="paper-texture relative rounded-2xl border border-burgundy/15 p-6 sm:p-7 shadow-paper flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy/65">
            Exhibit A
          </span>
          <span className="rounded-full bg-blush px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-burgundy">
            Suspicious
          </span>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl text-burgundy font-medium">
          {surprisesConfig.giftBox.label}
        </h3>
        <p className="mt-2 text-base sm:text-[17px] text-midnight/85 leading-snug">
          {opened
            ? surprisesConfig.giftBox.openedPrompt
            : surprisesConfig.giftBox.prompt}
        </p>
      </div>

      {/* Animated Gift Box */}
      <div className="mt-7 flex flex-col items-center">
        <button
          type="button"
          onClick={openBox}
          aria-label="Open the suspicious gift box"
          className="group relative flex flex-col items-center justify-end h-36 w-36 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy rounded-2xl"
        >
          {/* Floating hearts above open box */}
          <AnimatePresence>
            {opened && (
              <motion.div
                key={`hearts-${messageIndex}`}
                initial={{ opacity: 0, y: 18, scale: 0.6 }}
                animate={{ opacity: [0, 1, 0], y: -36, scale: 1.15 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
                className="pointer-events-none absolute top-0 flex items-center gap-2 text-burgundy"
              >
                <Heart className="h-4 w-4 text-dusty-pink" fill="currentColor" />
                <Sparkles className="h-5 w-5 text-gold-deep" />
                <Heart className="h-4 w-4 text-burgundy" fill="currentColor" />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Box Lid */}
          <motion.div
            animate={
              opened
                ? { y: -26, rotate: -14, x: -10 }
                : { y: 0, rotate: 0, x: 0 }
            }
            whileHover={!opened ? { y: -5, rotate: 2 } : undefined}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
            className="relative z-20 flex items-center justify-center h-9 w-28 rounded-md bg-gradient-to-r from-burgundy via-[#7A3555] to-burgundy shadow-md border border-gold/40"
          >
            {/* Gold Ribbon Bow */}
            <div className="absolute -top-4 flex items-center justify-center">
              <span className="h-5 w-6 rounded-full border-2 border-gold bg-gold/25 -rotate-20 translate-x-1" />
              <span className="h-5 w-6 rounded-full border-2 border-gold bg-gold/25 rotate-20 -translate-x-1" />
              <span className="absolute h-3 w-3 rounded-full bg-gold shadow-sm" />
            </div>
            <div className="h-full w-4 bg-gold/90" />
          </motion.div>

          {/* Box Base */}
          <motion.div
            whileTap={{ scale: 0.94 }}
            className="relative z-10 flex items-center justify-center h-20 w-24 -mt-1 rounded-b-lg bg-gradient-to-b from-dusty-pink to-burgundy/85 shadow-lg border-x border-b border-burgundy/25 overflow-hidden"
          >
            <div className="h-full w-4 bg-gold/90" />
            <Gift className="absolute h-6 w-6 text-cream/25" />
          </motion.div>
        </button>

        {/* Revealed message */}
        <AnimatePresence mode="wait">
          {opened && messageIndex !== null ? (
            <motion.div
              key={messageIndex}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mt-5 w-full rounded-xl border border-gold/50 bg-cream p-4 text-center shadow-sm"
            >
              <p className="font-serif italic text-base sm:text-lg text-burgundy leading-snug">
                “{surprisesConfig.giftBox.messages[messageIndex]}”
              </p>
              <button
                type="button"
                onClick={openBox}
                className="mt-3.5 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-[#7A3555] transition-colors"
              >
                <RefreshCw className="h-4 w-4" />
                Open another
              </button>
            </motion.div>
          ) : (
            <motion.button
              type="button"
              onClick={openBox}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-burgundy px-6 py-3 text-sm sm:text-base font-semibold text-cream shadow-md hover:bg-[#7A3555] transition-colors"
            >
              <Gift className="h-4 w-4 text-gold" />
              Tap to open the box
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
