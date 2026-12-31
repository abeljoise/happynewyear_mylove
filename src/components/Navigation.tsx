"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { id: "welcome", label: "Home" },
  { id: "story", label: "Our Story" },
  { id: "jan-2-date", label: "Jan 2nd" },
  { id: "reasons", label: "12 Reasons" },
  { id: "nonsense", label: "Nonsense" },
  { id: "bucket-list", label: "2027 List" },
  { id: "letter", label: "Letter" },
];

export default function Navigation() {
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState("welcome");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 280);

      // Determine active section
      const offsets = NAV_ITEMS.map((item) => {
        const el = document.getElementById(item.id);
        if (!el) return { id: item.id, top: Infinity };
        return {
          id: item.id,
          top: Math.abs(el.getBoundingClientRect().top - 160),
        };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0]) setActive(offsets[0].id);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Desktop Floating Pill Navigation */}
      <AnimatePresence>
        {visible && (
          <motion.nav
            aria-label="Section navigation"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="hidden md:flex fixed top-4 left-1/2 -translate-x-1/2 z-[60] items-center gap-1 rounded-full border border-gold/25 bg-midnight-deep/80 px-2 py-1.5 backdrop-blur-md shadow-lg"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollTo(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
                    isActive
                      ? "bg-gold/20 text-gold"
                      : "text-cream/75 hover:text-cream hover:bg-cream/5"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Mobile Floating Menu Toggle */}
      <AnimatePresence>
        {visible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            className="md:hidden fixed top-4 right-4 z-[65]"
          >
            <button
              type="button"
              onClick={() => setMobileOpen((p) => !p)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/30 bg-midnight-deep/85 text-gold backdrop-blur-md shadow-lg"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            className="md:hidden fixed top-18 right-4 z-[64] mt-16 w-48 rounded-2xl border border-gold/30 bg-midnight-deep/95 p-2 backdrop-blur-lg shadow-2xl"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                  active === item.id
                    ? "bg-gold/20 text-gold"
                    : "text-cream/85 hover:bg-cream/10"
                }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back to top floating button */}
      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            onClick={() => scrollTo("welcome")}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="fixed bottom-5 right-5 z-[60] flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 bg-midnight-deep/85 text-gold backdrop-blur-md shadow-lg hover:bg-burgundy transition-colors"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
