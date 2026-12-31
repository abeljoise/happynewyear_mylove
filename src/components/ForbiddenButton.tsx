"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, ShieldAlert } from "lucide-react";
import { surprisesConfig } from "@/config/surprises";
import { useInteractionEffects } from "./InteractionEffects";

export default function ForbiddenButton() {
  const { spawnFromEvent } = useInteractionEffects();
  const [clicks, setClicks] = useState(0);
  const [shakeKey, setShakeKey] = useState(0);

  const messages = surprisesConfig.forbiddenButton.messages;
  const currentMessage =
    clicks > 0 ? messages[Math.min(clicks - 1, messages.length - 1)] : null;
  const reachedEnd = clicks >= messages.length;

  const handlePress = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reachedEnd) {
      spawnFromEvent(e, { count: 16, mode: "hearts" });
      return;
    }
    setClicks((c) => c + 1);
    setShakeKey((k) => k + 1);
    if (clicks + 1 >= messages.length) {
      spawnFromEvent(e, { count: 18, mode: "hearts" });
    } else {
      spawnFromEvent(e, { count: 6, mode: "sparkles" });
    }
  };

  return (
    <div className="paper-texture relative rounded-2xl border border-burgundy/15 p-6 sm:p-7 shadow-paper flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy/65">
            Exhibit D
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-burgundy text-gold px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider">
            <ShieldAlert className="h-3 w-3" />
            Danger
          </span>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl text-burgundy font-medium">
          {surprisesConfig.forbiddenButton.heading}
        </h3>
        <p className="mt-2 text-base sm:text-[17px] text-midnight/85">
          I really don&apos;t think you should click this. Seriously.
        </p>
      </div>

      <div className="mt-7 flex flex-col items-center gap-4">
        <motion.button
          key={shakeKey}
          type="button"
          onClick={handlePress}
          animate={
            shakeKey > 0 && !reachedEnd
              ? { x: [0, -8, 8, -5, 5, 0] }
              : { x: 0 }
          }
          transition={{ duration: 0.35 }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.93 }}
          className={`w-full rounded-2xl px-5 py-4 text-sm sm:text-base font-bold uppercase tracking-wider shadow-lg transition-colors border-b-4 ${
            reachedEnd
              ? "bg-dusty-pink text-burgundy border-burgundy/40"
              : "bg-gradient-to-b from-[#9B3B5E] to-burgundy text-cream border-[#3D1629] hover:from-[#AD446A]"
          }`}
        >
          {reachedEnd
            ? "One more kiss? 😘"
            : surprisesConfig.forbiddenButton.buttonLabel}
        </motion.button>

        <div className="min-h-[62px] flex flex-col items-center justify-center w-full text-center">
          <AnimatePresence mode="wait">
            {currentMessage ? (
              <motion.div
                key={clicks}
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <p className="font-hand text-2xl sm:text-[26px] text-burgundy leading-snug">
                  “{currentMessage}”
                </p>
                {reachedEnd && (
                  <button
                    type="button"
                    onClick={() => setClicks(0)}
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-burgundy/65 hover:text-burgundy transition-colors"
                  >
                    <RotateCcw className="h-3 w-3" />
                    {surprisesConfig.forbiddenButton.resetLabel}
                  </button>
                )}
              </motion.div>
            ) : (
              <p className="text-xs italic text-midnight/50">
                (I know you&apos;re going to press it anyway.)
              </p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
