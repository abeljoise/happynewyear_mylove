"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { memoriesConfig } from "@/config/memories";
import MemoryCard from "./MemoryCard";

export default function StoryTimeline() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="relative scrapbook-surface text-midnight py-20 sm:py-28 px-5 sm:px-8 overflow-hidden"
    >
      {/* Top dreamy edge transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-16 bg-gradient-to-b from-midnight/20 to-transparent"
      />

      {/* Decorative vintage corner doodles */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute top-14 left-10 font-hand text-2xl text-burgundy/35 -rotate-12 select-none"
      >
        chapter 01
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute top-20 right-12 font-hand text-xl text-burgundy/35 rotate-6 select-none"
      >
        plot twist era ✦
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-18"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-burgundy/20 bg-cream/80 px-4 py-1.5 mb-5 shadow-sm">
            <Heart className="h-3.5 w-3.5 text-burgundy" fill="#DFA6B8" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-burgundy/80">
              Our Little Story
            </span>
          </div>

          <h2
            id="story-heading"
            className="font-display italic text-3xl sm:text-5xl text-burgundy font-medium tracking-tight"
          >
            {memoriesConfig.heading}
          </h2>

          <p className="mt-4 font-serif text-lg sm:text-xl text-midnight/80 leading-relaxed">
            {memoriesConfig.subtitle}
          </p>

          <p className="mt-3 font-hand text-xl sm:text-2xl text-burgundy/70">
            — {memoriesConfig.annotation}
          </p>
        </motion.div>

        {/* Vertical dotted scrapbook thread behind timeline */}
        <div className="relative">
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l-2 border-dashed border-burgundy/20"
          />

          {/* Polaroid Scrapbook Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 items-start">
            {memoriesConfig.milestones.map((milestone, index) => (
              <MemoryCard
                key={milestone.id}
                milestone={milestone}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Bottom playful scrapbook note */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex justify-center"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-burgundy/15 bg-cream/85 px-5 py-2.5 shadow-paper">
            <Sparkles className="h-4 w-4 text-gold-deep" />
            <span className="font-hand text-xl text-burgundy">
              Next up: why I definitely want you in my 2027 →
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
