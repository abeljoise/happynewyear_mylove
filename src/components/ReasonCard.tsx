"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles, Star, X } from "lucide-react";
import type { ConstellationReason } from "@/config/reasons";

interface ReasonCardProps {
  reason: ConstellationReason | null;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function ReasonCard({
  reason,
  total,
  onClose,
  onPrev,
  onNext,
}: ReasonCardProps) {
  return (
    <AnimatePresence>
      {reason && (
        <motion.div
          key="reason-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-deep/65 backdrop-blur-sm px-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reason-card-title"
        >
          <motion.div
            key={reason.id}
            initial={{ opacity: 0, y: 24, scale: 0.92, rotate: -1 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl border border-gold/40 bg-gradient-to-br from-[#2B1D3B] via-midnight to-[#1C1226] p-7 sm:p-8 text-center shadow-[0_25px_70px_-15px_rgba(0,0,0,0.7),0_0_40px_rgba(232,201,149,0.2)]"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close reason card"
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-cream/15 bg-cream/5 text-cream/75 hover:bg-cream/15 hover:text-cream transition-colors"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Star emblem */}
            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 ring-1 ring-gold/40 shadow-glow">
              <Star className="h-7 w-7 text-gold" fill="currentColor" />
            </div>

            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.24em] text-gold/90 mb-3">
              Star {reason.id} of {total}
            </p>

            <h3
              id="reason-card-title"
              className="font-display italic text-3xl sm:text-[34px] text-cream leading-snug"
            >
              {reason.message}
            </h3>

            <p className="mt-4 inline-flex items-center gap-1.5 font-hand text-2xl sm:text-3xl text-dusty-pink">
              <Sparkles className="h-5 w-5 text-gold" />
              <span>{reason.annotation}</span>
            </p>

            {/* Prev / Next Navigation */}
            <div className="mt-8 flex items-center justify-between gap-3 border-t border-cream/15 pt-5">
              <button
                type="button"
                onClick={onPrev}
                className="inline-flex items-center gap-1 rounded-full border border-cream/20 bg-cream/10 px-5 py-2.5 text-sm font-medium text-cream hover:bg-cream/20 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>

              <button
                type="button"
                onClick={onClose}
                className="text-sm font-medium text-lavender/85 hover:text-cream transition-colors"
              >
                Back to sky
              </button>

              <button
                type="button"
                onClick={onNext}
                className="inline-flex items-center gap-1 rounded-full border border-gold/45 bg-gold/20 px-5 py-2.5 text-sm font-semibold text-gold hover:bg-gold/30 transition-colors"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
