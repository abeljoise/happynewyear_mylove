"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface BurstParticle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  rotate: number;
  scale: number;
  kind: "heart" | "sparkle" | "confetti";
  color: string;
}

interface InteractionContextValue {
  spawnBurst: (
    x: number,
    y: number,
    options?: {
      count?: number;
      mode?: "hearts" | "sparkles" | "celebration";
    }
  ) => void;
  spawnFromEvent: (
    event: React.MouseEvent | React.TouchEvent | { currentTarget?: EventTarget | null },
    options?: {
      count?: number;
      mode?: "hearts" | "sparkles" | "celebration";
    }
  ) => void;
}

const InteractionContext = createContext<InteractionContextValue>({
  spawnBurst: () => {},
  spawnFromEvent: () => {},
});

const PALETTE = ["#DFA6B8", "#F6DCE5", "#E8C995", "#C8B8E8", "#FFF7ED"];

export function InteractionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [particles, setParticles] = useState<BurstParticle[]>([]);
  const nextId = useRef(1);

  const spawnBurst = useCallback(
    (
      x: number,
      y: number,
      options?: {
        count?: number;
        mode?: "hearts" | "sparkles" | "celebration";
      }
    ) => {
      if (prefersReducedMotion) return;

      const count = options?.count ?? 12;
      const mode = options?.mode ?? "hearts";
      const created: BurstParticle[] = [];

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 55 + Math.random() * 115;
        const id = nextId.current++;
        const kind: BurstParticle["kind"] =
          mode === "hearts"
            ? i % 3 === 0
              ? "sparkle"
              : "heart"
            : mode === "sparkles"
            ? "sparkle"
            : i % 3 === 0
            ? "heart"
            : i % 3 === 1
            ? "sparkle"
            : "confetti";

        created.push({
          id,
          x,
          y,
          dx: Math.cos(angle) * speed,
          dy: Math.sin(angle) * speed - 45 - Math.random() * 45,
          rotate: (Math.random() - 0.5) * 260,
          scale: 0.75 + Math.random() * 0.75,
          kind,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        });
      }

      setParticles((prev) => [...prev.slice(-48), ...created]);

      window.setTimeout(() => {
        const ids = new Set(created.map((p) => p.id));
        setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
      }, 1200);
    },
    [prefersReducedMotion]
  );

  const spawnFromEvent = useCallback(
    (
      event:
        | React.MouseEvent
        | React.TouchEvent
        | { currentTarget?: EventTarget | null },
      options?: {
        count?: number;
        mode?: "hearts" | "sparkles" | "celebration";
      }
    ) => {
      let x = typeof window !== "undefined" ? window.innerWidth / 2 : 0;
      let y = typeof window !== "undefined" ? window.innerHeight / 2 : 0;

      if ("clientX" in event && (event.clientX !== 0 || event.clientY !== 0)) {
        x = event.clientX;
        y = event.clientY;
      } else if (
        "touches" in event &&
        event.touches &&
        event.touches.length > 0
      ) {
        x = event.touches[0].clientX;
        y = event.touches[0].clientY;
      } else if (event.currentTarget instanceof HTMLElement) {
        const rect = event.currentTarget.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }

      spawnBurst(x, y, options);
    },
    [spawnBurst]
  );

  return (
    <InteractionContext.Provider value={{ spawnBurst, spawnFromEvent }}>
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
      >
        <AnimatePresence>
          {particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{
                opacity: 1,
                x: p.x,
                y: p.y,
                scale: 0.3,
                rotate: 0,
              }}
              animate={{
                opacity: [1, 1, 0],
                x: p.x + p.dx,
                y: p.y + p.dy,
                scale: p.scale,
                rotate: p.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: "fixed",
                left: 0,
                top: 0,
                color: p.color,
                willChange: "transform, opacity",
              }}
              className="select-none"
            >
              {p.kind === "heart" ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              ) : p.kind === "sparkle" ? (
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2l2.1 6.4L20.5 11l-6.4 2.1L12 19.5l-2.1-6.4L3.5 11l6.4-2.6L12 2z" />
                </svg>
              ) : (
                <span
                  className="block h-2.5 w-1.5 rounded-[2px]"
                  style={{ backgroundColor: p.color }}
                />
              )}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </InteractionContext.Provider>
  );
}

export function useInteractionEffects() {
  return useContext(InteractionContext);
}
