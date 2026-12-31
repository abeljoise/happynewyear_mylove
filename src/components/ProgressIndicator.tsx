"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-dusty-pink via-gold to-lavender shadow-[0_0_12px_rgba(232,201,149,0.75)]"
    />
  );
}
