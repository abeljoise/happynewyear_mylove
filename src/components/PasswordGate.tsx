"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Lock, Sparkles } from "lucide-react";
import { relationshipConfig } from "@/config/relationship";

interface PasswordGateProps {
  onUnlock: () => void;
}

export default function PasswordGate({ onUnlock }: PasswordGateProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const gate = relationshipConfig.passwordGate;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      input.trim().toLowerCase() === gate.password.trim().toLowerCase()
    ) {
      setError(null);
      onUnlock();
    } else {
      setError(gate.wrongMessage);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] night-sky flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        className="w-full max-w-sm rounded-3xl border border-gold/35 bg-midnight-soft/80 p-8 text-center shadow-2xl backdrop-blur-lg"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold/15 border border-gold/40">
          <Lock className="h-6 w-6 text-gold" />
        </div>

        <h1 className="font-display italic text-3xl text-cream">
          {gate.heading}
        </h1>
        <p className="mt-2 font-serif text-base text-blush/85">
          {gate.subtitle}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <input
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Secret password..."
            aria-label="Enter secret password"
            className="w-full rounded-full border border-gold/30 bg-midnight-deep/70 px-5 py-3 text-center text-sm text-cream placeholder:text-lavender/50 focus:border-gold focus:outline-none"
          />
          <p className="text-[11px] text-lavender/70 flex items-center justify-center gap-1">
            <Sparkles className="h-3 w-3 text-gold" />
            {gate.hint}
          </p>

          {error && (
            <p className="text-xs text-dusty-pink font-medium pt-1">{error}</p>
          )}

          <button
            type="submit"
            className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-dusty-pink via-blush to-gold px-6 py-3 text-sm font-medium text-midnight shadow-glow-pink hover:scale-[1.02] transition-transform"
          >
            <span>{gate.buttonLabel}</span>
            <Heart className="h-4 w-4 text-burgundy" fill="currentColor" />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
