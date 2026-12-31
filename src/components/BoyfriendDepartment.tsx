"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { surprisesConfig } from "@/config/surprises";
import GiftBox from "./GiftBox";
import LoveCalculator from "./LoveCalculator";
import GirlfriendCertificate from "./GirlfriendCertificate";
import ForbiddenButton from "./ForbiddenButton";
import SecretEnvelope from "./SecretEnvelope";

export default function BoyfriendDepartment() {
  return (
    <section
      id="nonsense"
      aria-labelledby="nonsense-heading"
      className="relative scrapbook-surface text-midnight py-20 sm:py-28 px-5 sm:px-8 overflow-hidden"
    >
      {/* Subtle floating annotation */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute top-12 right-12 font-hand text-xl text-burgundy/40 rotate-6"
      >
        official chaos division
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-burgundy/20 bg-cream/85 px-4 py-1.5 mb-5 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-burgundy" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-burgundy/80">
              The Boyfriend Nonsense Department
            </span>
          </div>

          <h2
            id="nonsense-heading"
            className="font-display italic text-3xl sm:text-5xl text-burgundy font-medium tracking-tight leading-tight"
          >
            {surprisesConfig.departmentHeading}
          </h2>

          <p className="mt-4 font-serif text-lg sm:text-xl text-midnight/80">
            {surprisesConfig.departmentSubtitle}
          </p>
        </motion.div>

        {/* 5 Interactive Exhibits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <GiftBox />
          <LoveCalculator />
          <GirlfriendCertificate />
          <ForbiddenButton />
          <SecretEnvelope />
        </div>
      </div>
    </section>
  );
}
