"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  ChevronDown,
  Heart,
  MapPin,
  Sparkles,
  Star,
} from "lucide-react";
import type { MemoryMilestone } from "@/config/memories";
import { useInteractionEffects } from "./InteractionEffects";

interface MemoryCardProps {
  milestone: MemoryMilestone;
  index: number;
}

const TAPE_STYLES: Record<MemoryMilestone["tapeColor"], string> = {
  "dusty-pink": "bg-dusty-pink/60",
  gold: "bg-gold/55",
  lavender: "bg-lavender/55",
  cream: "bg-cream-warm/80",
};

const PLACEHOLDER_GRADIENTS: Record<
  MemoryMilestone["placeholderTheme"],
  string
> = {
  lavender: "from-lavender/45 via-blush/50 to-midnight/15",
  blush: "from-dusty-pink/55 via-blush/65 to-gold/30",
  gold: "from-gold/40 via-cream-warm to-dusty-pink/35",
  midnight: "from-midnight via-burgundy to-lavender/40",
  cream: "from-cream-warm via-blush/40 to-lavender/35",
};

export default function MemoryCard({ milestone, index }: MemoryCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const { spawnFromEvent } = useInteractionEffects();

  const showImage = Boolean(milestone.imageSrc) && !imageFailed;
  const isMidnightPlaceholder = milestone.placeholderTheme === "midnight";

  const toggleExpand = (e: React.MouseEvent<HTMLButtonElement>) => {
    setExpanded((prev) => !prev);
    if (!expanded) {
      spawnFromEvent(e, { count: 8, mode: "sparkles" });
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.75,
        delay: index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`relative ${
        milestone.featured ? "md:col-span-2 max-w-2xl mx-auto w-full" : "w-full"
      }`}
    >
      {/* Featured golden halo for December 8 */}
      {milestone.featured && (
        <div
          aria-hidden="true"
          className="absolute -inset-3 rounded-[28px] bg-gradient-to-br from-gold/30 via-dusty-pink/25 to-lavender/30 blur-xl opacity-80"
        />
      )}

      {/* Polaroid card */}
      <motion.div
        style={{ rotate: milestone.tiltDegrees }}
        whileHover={{ rotate: 0, y: -6, scale: 1.015 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className={`relative rounded-md bg-[#FFFBF5] p-3.5 pb-6 sm:p-5 sm:pb-7 transition-shadow duration-300 ${
          milestone.featured
            ? "shadow-polaroid-hover ring-2 ring-gold/60"
            : "shadow-polaroid ring-1 ring-burgundy/10"
        }`}
      >
        {/* Washi tape at top */}
        <div
          aria-hidden="true"
          className={`washi-tape absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-24 sm:w-28 rounded-[2px] -rotate-2 ${
            TAPE_STYLES[milestone.tapeColor]
          }`}
        />

        {/* Featured star badge */}
        {milestone.featured && (
          <div className="absolute -top-3 -right-2 sm:-right-4 z-10 inline-flex items-center gap-1 rounded-full bg-burgundy px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-gold shadow-md rotate-3">
            <Star className="h-3 w-3 text-gold" fill="currentColor" />
            <span>{milestone.badgeLabel ?? "Special Date"}</span>
          </div>
        )}

        <div
          className={`grid gap-5 ${
            milestone.featured ? "sm:grid-cols-[1.05fr_1fr] items-center" : ""
          }`}
        >
          {/* Polaroid photo / dreamy placeholder */}
          <div className="relative overflow-hidden rounded-[3px] border border-burgundy/10 bg-cream-warm aspect-[4/3]">
            {showImage ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={milestone.imageSrc}
                alt={milestone.imageAlt}
                loading="lazy"
                onError={() => setImageFailed(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div
                className={`relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br p-5 text-center ${
                  PLACEHOLDER_GRADIENTS[milestone.placeholderTheme]
                }`}
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 20% 25%, #fff 1.2px, transparent 1.2px), radial-gradient(circle at 78% 68%, #fff 1.5px, transparent 1.5px), radial-gradient(circle at 60% 22%, #642b45 1px, transparent 1px)",
                    backgroundSize: "100% 100%",
                  }}
                />
                <div className="relative flex flex-col items-center gap-2.5">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full shadow-sm ${
                      isMidnightPlaceholder
                        ? "bg-cream/15 text-gold ring-1 ring-gold/40"
                        : "bg-cream/75 text-burgundy"
                    }`}
                  >
                    {milestone.featured ? (
                      <Heart
                        className={`h-6 w-6 ${
                          isMidnightPlaceholder ? "text-dusty-pink" : "text-burgundy"
                        }`}
                        fill={isMidnightPlaceholder ? "#DFA6B8" : "#DFA6B8"}
                      />
                    ) : (
                      <Camera className="h-5 w-5 text-burgundy/80" />
                    )}
                  </div>
                  <p
                    className={`font-hand text-xl sm:text-2xl leading-tight ${
                      isMidnightPlaceholder ? "text-gold" : "text-burgundy"
                    }`}
                  >
                    {milestone.handwrittenCaption}
                  </p>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-widest ${
                      isMidnightPlaceholder
                        ? "bg-cream/15 text-blush/90"
                        : "bg-cream/65 text-burgundy/75"
                    }`}
                  >
                    <Sparkles className="h-2.5 w-2.5" />
                    {milestone.imageSrc
                      ? `Add ${milestone.imageSrc.replace("/images/", "")}`
                      : "Photo placeholder"}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Caption & Details */}
          <div className="flex flex-col text-left">
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span
                className={`font-hand text-xl sm:text-2xl leading-none ${
                  milestone.featured ? "text-burgundy" : "text-burgundy/85"
                }`}
              >
                {milestone.dateLabel}
              </span>
              <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-burgundy/55">
                {milestone.yearLabel}
              </span>
            </div>

            <h3
              className={`font-display text-midnight leading-snug ${
                milestone.featured
                  ? "text-2xl sm:text-3xl font-semibold"
                  : "text-xl sm:text-2xl font-medium"
              }`}
            >
              {milestone.title}
            </h3>

            <p className="mt-1 font-serif italic text-base text-burgundy/80">
              {milestone.subtitle}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-midnight/80">
              {milestone.shortNote}
            </p>

            {milestone.locationPlaceholder && (
              <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-burgundy/65">
                <MapPin className="h-3.5 w-3.5" />
                <span>{milestone.locationPlaceholder}</span>
              </div>
            )}

            {/* Expandable Memory Card toggle */}
            <button
              type="button"
              onClick={toggleExpand}
              aria-expanded={expanded}
              className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-burgundy/20 bg-blush/45 px-3.5 py-1.5 text-xs font-medium text-burgundy transition-colors hover:bg-dusty-pink/35"
            >
              <span>{expanded ? "Fold note" : "Open memory note"}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-300 ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 rounded-lg border border-dashed border-burgundy/25 bg-cream p-3.5 text-xs sm:text-sm leading-relaxed text-burgundy/85 font-serif italic">
                    {milestone.expandedNote}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
