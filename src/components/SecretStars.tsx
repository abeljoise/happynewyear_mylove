"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, Star, X } from "lucide-react";
import { surprisesConfig } from "@/config/surprises";
import { useInteractionEffects } from "./InteractionEffects";

export default function SecretStars() {
  const prefersReducedMotion = useReducedMotion();
  const { spawnFromEvent } = useInteractionEffects();
  const [activeMessage, setActiveMessage] = useState<string | null>(null);
  const [foundIds, setFoundIds] = useState<string[]>([]);

  const handleClick = (
    id: string,
    message: string,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    setActiveMessage(message);
    spawnFromEvent(e, { count: 12, mode: "sparkles" });
    setFoundIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <>
      {/* Subtle hidden stars floating along the edges of the viewport */}
      <div className="pointer-events-none fixed inset-0 z-[35] overflow-hidden">
        {surprisesConfig.secretStars.map((star, idx) => {
          const isFound = foundIds.includes(star.id);
          return (
            <motion.button
              key={star.id}
              type="button"
              onClick={(e) => handleClick(star.id, star.message, e)}
              aria-label="Secret clickable star"
              style={{ left: star.x, top: star.y }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      opacity: isFound ? 0.9 : [0.22, 0.65, 0.22],
                      scale: isFound ? 1.15 : [0.9, 1.1, 0.9],
                    }
              }
              transition={{
                duration: 4.5,
                delay: idx * 0.9,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.5, opacity: 1 }}
              className="pointer-events-auto absolute flex h-7 w-7 items-center justify-center rounded-full text-gold/80 hover:text-gold focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <Star
                className="h-3.5 w-3.5 drop-shadow-[0_0_8px_rgba(232,201,149,0.75)]"
                fill="currentColor"
              />
            </motion.button>
          );
        })}
      </div>

      {/* Toast popup when a secret star is found */}
      <AnimatePresence>
        {activeMessage && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[80] w-[90%] max-w-sm rounded-2xl border border-gold/45 bg-midnight-deep/95 px-5 py-4 text-center shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_24px_rgba(232,201,149,0.2)] backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setActiveMessage(null)}
              aria-label="Close secret star message"
              className="absolute top-2.5 right-2.5 text-cream/60 hover:text-cream"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-gold mb-1.5">
              <Sparkles className="h-3 w-3" />
              <span>Hidden Star Found ({foundIds.length}/{surprisesConfig.secretStars.length})</span>
            </div>
            <p className="font-serif italic text-base text-blush leading-snug">
              {activeMessage}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
