"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Mail, MailOpen } from "lucide-react";
import { surprisesConfig } from "@/config/surprises";
import { useInteractionEffects } from "./InteractionEffects";

export default function SecretEnvelope() {
  const { spawnFromEvent } = useInteractionEffects();
  const [open, setOpen] = useState(false);
  const env = surprisesConfig.secretEnvelope;

  const toggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    setOpen((prev) => !prev);
    if (!open) {
      spawnFromEvent(e, { count: 14, mode: "hearts" });
    }
  };

  return (
    <div className="paper-texture relative rounded-2xl border border-burgundy/15 p-6 sm:p-7 shadow-paper flex flex-col justify-between h-full">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-burgundy/65">
            Exhibit E
          </span>
          <span className="rounded-full bg-gold/35 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-burgundy">
            {env.sealCaption}
          </span>
        </div>

        <h3 className="font-display text-2xl sm:text-3xl text-burgundy font-medium">
          {env.label}
        </h3>
        <p className="mt-2 text-base sm:text-[17px] text-midnight/85">
          Emergency affection envelope. Break the wax seal whenever needed.
        </p>
      </div>

      <div className="mt-7 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.button
              key="closed"
              type="button"
              onClick={toggle}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -8 }}
              whileHover={{ y: -4, rotate: -1 }}
              whileTap={{ scale: 0.97 }}
              aria-label="Open secret envelope"
              className="group relative w-full max-w-[260px] h-36 rounded-lg bg-gradient-to-br from-[#F5E1E8] via-cream to-[#EDE1F3] border border-burgundy/20 shadow-md flex flex-col items-center justify-center overflow-hidden"
            >
              {/* Envelope flap lines */}
              <svg
                viewBox="0 0 260 144"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <path
                  d="M0 0 L130 78 L260 0"
                  fill="rgba(223, 166, 184, 0.28)"
                  stroke="rgba(100, 43, 69, 0.18)"
                  strokeWidth="1.5"
                />
                <path
                  d="M0 144 L105 70 M260 144 L155 70"
                  stroke="rgba(100, 43, 69, 0.12)"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Wax Seal */}
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-burgundy text-gold shadow-lg ring-2 ring-gold/50 transition-transform duration-300 group-hover:scale-110">
                <Heart className="h-5 w-5" fill="currentColor" />
              </div>

              <span className="relative z-10 mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy">
                <Mail className="h-4 w-4" />
                Tap to open
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="opened"
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full rounded-xl border border-burgundy/20 bg-cream p-5 text-left shadow-md"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="inline-flex items-center gap-1.5 font-hand text-2xl text-burgundy">
                  <MailOpen className="h-4 w-4" />
                  {env.noteHeading}
                </span>
              </div>
              <p className="font-serif text-sm sm:text-base leading-relaxed text-midnight/85">
                {env.noteBody}
              </p>
              <p className="mt-3 font-hand text-xl text-burgundy text-right">
                {env.noteSignOff}
              </p>
              <button
                type="button"
                onClick={toggle}
                className="mt-3 text-xs font-medium text-burgundy/65 hover:text-burgundy transition-colors"
              >
                ← {env.closeLabel}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
