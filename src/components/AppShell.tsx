"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

type AppShellProps = {
  children?: ReactNode;
};

const stars = [
  { id: 1, top: "8%", left: "12%", size: 3, delay: 0 },
  { id: 2, top: "14%", left: "78%", size: 2, delay: 0.4 },
  { id: 3, top: "26%", left: "20%", size: 2, delay: 0.8 },
  { id: 4, top: "32%", left: "88%", size: 3, delay: 1.2 },
  { id: 5, top: "48%", left: "9%", size: 2, delay: 0.2 },
  { id: 6, top: "58%", left: "74%", size: 2, delay: 1 },
  { id: 7, top: "72%", left: "18%", size: 3, delay: 0.6 },
  { id: 8, top: "84%", left: "63%", size: 2, delay: 1.4 },
  { id: 9, top: "18%", left: "46%", size: 2, delay: 0.9 },
  { id: 10, top: "68%", left: "91%", size: 3, delay: 0.3 },
  { id: 11, top: "38%", left: "56%", size: 2, delay: 1.6 },
  { id: 13, top: "10%", left: "35%", size: 2, delay: 0.5 },
  { id: 14, top: "44%", left: "32%", size: 3, delay: 1.1 },
  { id: 15, top: "78%", left: "82%", size: 2, delay: 0.2 },
  { id: 12, top: "88%", left: "34%", size: 2, delay: 0.7 },
];

export function AppShell({ children }: AppShellProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-linear-to-b from-sherry via-sherry-dark to-sherry-night">
      {/* Decorative stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {stars.map((star) => (
          <motion.span
            key={star.id}
            className="absolute rounded-full bg-stargold border-stargold/30"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
            }}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    opacity: [0.35, 1, 0.35],
                    scale: [1, 1.7, 1],
                  }
            }
            transition={{
              duration: 2.6,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      {children}
    </main>
  );
}
