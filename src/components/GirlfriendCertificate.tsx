"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Award, Check, Heart, Sparkles } from "lucide-react";
import { surprisesConfig } from "@/config/surprises";
import { useInteractionEffects } from "./InteractionEffects";

export default function GirlfriendCertificate() {
  const prefersReducedMotion = useReducedMotion();
  const { spawnFromEvent } = useInteractionEffects();
  const cert = surprisesConfig.certificate;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
      className="relative md:col-span-2 rounded-3xl bg-[#FFFBF5] p-2.5 sm:p-4 shadow-polaroid-hover"
    >
      {/* Ornate double border frame */}
      <div className="relative rounded-2xl border-2 border-gold/80 p-5 sm:p-9 bg-gradient-to-br from-[#FFFBF5] via-[#FFF6EC] to-[#F9EAF0]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 rounded-xl border border-dashed border-burgundy/25"
        />

        {/* Exhibit label */}
        <div className="relative z-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-burgundy/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-burgundy">
            <Award className="h-3 w-3 text-burgundy" />
            Exhibit C · Official Document
          </span>

          <h3 className="mt-4 font-display text-xl sm:text-3xl font-semibold tracking-wide text-burgundy leading-snug max-w-xl mx-auto">
            {cert.title}
          </h3>
          <p className="mt-1.5 font-serif italic text-sm sm:text-base text-burgundy/75">
            {cert.subtitle}
          </p>

          {/* Recipient & Position */}
          <div className="mt-6 py-4 border-y border-burgundy/15 max-w-lg mx-auto">
            <p className="text-[11px] uppercase tracking-[0.22em] text-burgundy/60">
              {cert.recipientLabel}
            </p>
            <p className="mt-1 font-display italic text-4xl sm:text-5xl text-midnight font-semibold">
              {cert.recipient}
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-gold/25 border border-gold/50 px-3.5 py-1 text-xs font-medium text-burgundy">
              <Sparkles className="h-3 w-3 text-gold-deep" />
              {cert.positionLabel}: <strong>{cert.position}</strong>
            </p>
          </div>
        </div>

        {/* Two columns: Responsibilities & Benefits */}
        <div className="relative z-10 mt-7 grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
          <div className="rounded-xl bg-cream/80 border border-burgundy/10 p-4 sm:p-5">
            <h4 className="font-display text-lg text-burgundy font-medium mb-3">
              {cert.responsibilitiesTitle}
            </h4>
            <ul className="space-y-2 text-sm text-midnight/85">
              {cert.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="h-4 w-4 text-burgundy shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-blush/35 border border-dusty-pink/35 p-4 sm:p-5">
            <h4 className="font-display text-lg text-burgundy font-medium mb-3">
              {cert.benefitsTitle}
            </h4>
            <ul className="space-y-2 text-sm text-midnight/85">
              {cert.benefits.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Heart
                    className="h-3.5 w-3.5 text-burgundy shrink-0 mt-1"
                    fill="#DFA6B8"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contract duration & signature + animated decorative seal */}
        <div className="relative z-10 mt-8 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-2xl mx-auto pt-4 border-t border-burgundy/15">
          <div className="text-center sm:text-left max-w-xs">
            <p className="text-[10px] uppercase tracking-[0.2em] text-burgundy/60">
              {cert.durationLabel}
            </p>
            <p className="mt-0.5 text-xs sm:text-sm font-medium text-midnight/85">
              {cert.duration}
            </p>
          </div>

          {/* Clickable Animated Seal */}
          <motion.button
            type="button"
            onClick={(e) => spawnFromEvent(e, { count: 16, mode: "celebration" })}
            aria-label="Tap the official seal"
            animate={
              prefersReducedMotion ? undefined : { rotate: [0, 360] }
            }
            transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="relative flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-gold via-[#D9B16C] to-burgundy p-1.5 shadow-lg cursor-pointer"
          >
            <span className="flex h-full w-full flex-col items-center justify-center rounded-full border border-dashed border-cream/80 bg-burgundy/90 text-center px-1">
              <Heart className="h-4 w-4 text-gold mb-0.5" fill="currentColor" />
              <span className="text-[8px] font-bold uppercase tracking-[0.16em] text-cream leading-tight">
                {cert.sealText}
              </span>
            </span>
          </motion.button>

          <div className="text-center sm:text-right">
            <p className="font-hand text-3xl text-burgundy leading-none">
              {cert.signatureName}
            </p>
            <div className="mt-1 h-px w-28 bg-burgundy/35 mx-auto sm:ml-auto sm:mr-0" />
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-burgundy/65">
              {cert.signatureTitle}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
