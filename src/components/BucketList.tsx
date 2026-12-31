"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Camera,
  Check,
  Compass,
  Film,
  Heart,
  Moon,
  Plane,
  Smile,
  Sparkles,
  Sunset,
  Utensils,
} from "lucide-react";
import { bucketListConfig, type BucketListItem } from "@/config/bucketList";
import { useInteractionEffects } from "./InteractionEffects";

const STORAGE_KEY = "lenita-universe-bucket-list-v1";

function renderItemIcon(icon: BucketListItem["icon"], checked: boolean) {
  const cls = `h-4 w-4 transition-colors ${
    checked ? "text-gold-deep" : "text-burgundy/75"
  }`;
  switch (icon) {
    case "heart":
      return <Heart className={cls} fill={checked ? "#DFA6B8" : "none"} />;
    case "sunset":
      return <Sunset className={cls} />;
    case "utensils":
      return <Utensils className={cls} />;
    case "camera":
      return <Camera className={cls} />;
    case "film":
      return <Film className={cls} />;
    case "compass":
      return <Compass className={cls} />;
    case "plane":
      return <Plane className={cls} />;
    case "moon":
      return <Moon className={cls} />;
    case "sparkles":
      return <Sparkles className={cls} />;
    case "smile":
      return <Smile className={cls} />;
  }
}

export default function BucketList() {
  const { spawnFromEvent, spawnBurst } = useInteractionEffects();
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const total = bucketListConfig.items.length;
  const completedCount = checkedIds.length;
  const allDone = completedCount === total;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCheckedIds(parsed);
        }
      }
    } catch {
      // Ignore storage errors cleanly
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    } catch {
      // Ignore storage errors cleanly
    }
  }, [checkedIds, hydrated]);

  const toggleItem = (id: string, e: React.MouseEvent<HTMLButtonElement>) => {
    const isAlreadyChecked = checkedIds.includes(id);
    const next = isAlreadyChecked
      ? checkedIds.filter((item) => item !== id)
      : [...checkedIds, id];
    setCheckedIds(next);

    if (!isAlreadyChecked) {
      spawnFromEvent(e, { count: 10, mode: "hearts" });
      if (next.length === total && typeof window !== "undefined") {
        window.setTimeout(() => {
          spawnBurst(window.innerWidth / 2, window.innerHeight / 2, {
            count: 24,
            mode: "celebration",
          });
        }, 200);
      }
    }
  };

  return (
    <section
      id="bucket-list"
      aria-labelledby="bucket-heading"
      className="relative bg-gradient-to-b from-[#F5E9DA] via-[#FAF0E6] to-[#21172C]/10 py-20 sm:py-28 px-5 sm:px-8 overflow-hidden"
    >
      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-burgundy/20 bg-cream px-4 py-1.5 mb-5 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-burgundy" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-burgundy/80">
              Our 2027 Bucket List
            </span>
          </div>

          <h2
            id="bucket-heading"
            className="font-display italic text-3xl sm:text-5xl text-burgundy font-medium tracking-tight"
          >
            {bucketListConfig.heading}
          </h2>

          <p className="mt-4 font-serif text-lg sm:text-xl text-midnight/80">
            {bucketListConfig.subtitle}
          </p>
        </motion.div>

        {/* Journal Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="relative rounded-2xl lined-paper border border-burgundy/15 p-6 sm:p-10 shadow-polaroid"
        >
          {/* Decorative masking tape at corners */}
          <div
            aria-hidden="true"
            className="washi-tape absolute -top-3 left-8 h-6 w-20 bg-dusty-pink/60 -rotate-3 rounded-[2px]"
          />
          <div
            aria-hidden="true"
            className="washi-tape absolute -top-3 right-8 h-6 w-20 bg-gold/55 rotate-3 rounded-[2px]"
          />

          {/* Progress bar row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-6 border-b border-burgundy/15">
            <p className="font-hand text-2xl text-burgundy">
              {bucketListConfig.annotation}
            </p>
            <div className="flex items-center gap-3">
              <div className="h-2 w-28 overflow-hidden rounded-full bg-burgundy/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-dusty-pink via-burgundy to-gold"
                  initial={{ width: 0 }}
                  animate={{ width: `${(completedCount / total) * 100}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>
              <span className="text-sm font-semibold text-burgundy tabular-nums">
                {completedCount}/{total}
              </span>
            </div>
          </div>

          {/* Checklist items */}
          <ul className="space-y-3">
            {bucketListConfig.items.map((item, idx) => {
              const isChecked = checkedIds.includes(item.id);
              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: idx * 0.04, duration: 0.4 }}
                >
                  <button
                    type="button"
                    onClick={(e) => toggleItem(item.id, e)}
                    aria-pressed={isChecked}
                    className={`group w-full flex items-center gap-3.5 rounded-xl px-4 py-3.5 text-left transition-all duration-300 border ${
                      isChecked
                        ? "bg-blush/40 border-dusty-pink/50"
                        : "bg-cream/65 border-transparent hover:bg-cream hover:border-burgundy/15"
                    }`}
                  >
                    {/* Animated Checkbox */}
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-all duration-300 ${
                        isChecked
                          ? "border-burgundy bg-burgundy text-gold scale-105"
                          : "border-burgundy/35 bg-cream group-hover:border-burgundy"
                      }`}
                    >
                      <AnimatePresence>
                        {isChecked && (
                          <motion.span
                            initial={{ scale: 0, rotate: -20 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 18,
                            }}
                          >
                            <Check className="h-3.5 w-3.5 stroke-[3]" />
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </span>

                    {/* Label + note */}
                    <div className="flex-1 min-w-0">
                      <p
                        className={`font-serif text-lg sm:text-[19px] leading-snug transition-all duration-300 ${
                          isChecked
                            ? "text-burgundy/65 line-through decoration-burgundy/40"
                            : "text-midnight"
                        }`}
                      >
                        {item.label}
                      </p>
                      <p className="font-hand text-base sm:text-lg text-burgundy/65 leading-tight">
                        {item.note}
                      </p>
                    </div>

                    {/* Icon */}
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cream border border-burgundy/10 shadow-sm">
                      {renderItemIcon(item.icon, isChecked)}
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </ul>

          {/* All done celebration note */}
          <AnimatePresence>
            {allDone && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                className="mt-7 rounded-xl bg-burgundy text-gold px-5 py-3.5 text-center shadow-md"
              >
                <p className="font-display italic text-lg">
                  {bucketListConfig.completedBadge}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
