"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, RotateCcw, Sparkles } from "lucide-react";
import { letterConfig } from "@/config/letter";
import { useInteractionEffects } from "./InteractionEffects";

interface FireworksSceneProps {
  onReplay: () => void;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  color: string;
  size: number;
}

const COLORS = ["#E8C995", "#DFA6B8", "#F6DCE5", "#C8B8E8", "#FFF7ED"];

export default function FireworksScene({ onReplay }: FireworksSceneProps) {
  const prefersReducedMotion = useReducedMotion();
  const { spawnFromEvent } = useInteractionEffects();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const bgStars = useMemo(() => {
    const items: { id: number; left: string; top: string; size: number }[] = [];
    for (let i = 0; i < 40; i++) {
      items.push({
        id: i,
        left: `${(((i * 5381) % 97) + 1.5).toFixed(2)}%`,
        top: `${(((i * 3571) % 92) + 3).toFixed(2)}%`,
        size: i % 4 === 0 ? 3 : 1.7,
      });
    }
    return items;
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let sparks: Spark[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const launchBurst = (cx?: number, cy?: number) => {
      const w = canvas.parentElement?.clientWidth ?? 800;
      const h = canvas.parentElement?.clientHeight ?? 500;
      const x = cx ?? w * (0.18 + Math.random() * 0.64);
      const y = cy ?? h * (0.16 + Math.random() * 0.42);
      const baseColor = COLORS[Math.floor(Math.random() * COLORS.length)];
      const count = 34 + Math.floor(Math.random() * 16);

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
        const speed = 1.1 + Math.random() * 2.8;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.011 + Math.random() * 0.011,
          color: i % 3 === 0 ? "#FFF7ED" : baseColor,
          size: 1.5 + Math.random() * 1.8,
        });
      }
    };

    // Launch an initial pair right away
    launchBurst();
    const interval = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        launchBurst();
      }
    }, 1750);

    const render = () => {
      const w = canvas.parentElement?.clientWidth ?? 800;
      const h = canvas.parentElement?.clientHeight ?? 500;
      ctx.clearRect(0, 0, w, h);

      sparks = sparks.filter((s) => s.alpha > 0.02);
      for (const s of sparks) {
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.032; // soft gravity
        s.vx *= 0.985;
        s.alpha -= s.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      window.clearInterval(interval);
      window.cancelAnimationFrame(animationId);
    };
  }, [prefersReducedMotion]);

  const handleReplay = (e: React.MouseEvent<HTMLButtonElement>) => {
    spawnFromEvent(e, { count: 22, mode: "celebration" });
    onReplay();
  };

  return (
    <section
      id="finale"
      aria-label="New Year Celebration Finale"
      className="relative min-h-[82svh] w-full bg-gradient-to-b from-[#21172C] via-[#1B1126] to-[#120A1B] flex flex-col items-center justify-center overflow-hidden px-6 py-24 text-center"
    >
      {/* Fireworks canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Ambient twinkling stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {bgStars.map((s) => (
          <motion.span
            key={s.id}
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
            }}
            className="absolute rounded-full bg-cream/60"
            animate={
              prefersReducedMotion ? undefined : { opacity: [0.25, 0.9, 0.25] }
            }
            transition={{
              duration: 3.2,
              delay: (s.id % 6) * 0.4,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Floating glowing hearts */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {[
          { left: "14%", top: "24%", delay: 0 },
          { left: "82%", top: "28%", delay: 1.4 },
          { left: "22%", top: "74%", delay: 2.1 },
          { left: "78%", top: "72%", delay: 0.7 },
        ].map((h, i) => (
          <motion.span
            key={i}
            style={{ left: h.left, top: h.top }}
            className="absolute text-dusty-pink/40"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -22, 0], opacity: [0.25, 0.65, 0.25] }
            }
            transition={{ duration: 6.5, delay: h.delay, repeat: Infinity }}
          >
            <Heart className="h-5 w-5" fill="currentColor" />
          </motion.span>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 border border-gold/40 shadow-glow"
        >
          <Sparkles className="h-7 w-7 text-gold" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9 }}
          className="font-display text-4xl sm:text-6xl font-semibold tracking-tight text-gold-shimmer leading-tight"
        >
          {letterConfig.finale.heading}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="mt-5 font-serif italic text-xl sm:text-2xl text-blush/90 leading-relaxed"
        >
          {letterConfig.finale.subtitle}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-8 font-hand text-3xl sm:text-4xl text-gold"
        >
          {letterConfig.finale.signOff}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-12"
        >
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold/45 bg-gold/15 px-7 py-3.5 text-sm font-medium text-cream backdrop-blur-md hover:bg-gold/25 hover:scale-[1.03] active:scale-[0.98] transition-all shadow-glow"
          >
            <RotateCcw className="h-4 w-4 text-gold" />
            <span>{letterConfig.finale.replayButtonLabel}</span>
          </button>
        </motion.div>

        <p className="mt-14 text-[11px] uppercase tracking-[0.24em] text-lavender/45">
          Dec 5 · Dec 8 · Dec 29 · Dec 30 · 2027 &amp; Beyond
        </p>
      </div>
    </section>
  );
}
