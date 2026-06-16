// SherryLiquid.tsx
"use client";

import { motion, useReducedMotion } from "motion/react";

export function SherryLiquid() {
  const INNER_HIGHLIGHT = "inset 0 0 0.5em rgba(246, 215, 122, 0.2)";
  const OUTER_HIGHLIGHT = "0 0 2rem rgba(246, 215, 122, 0.35)";

  const INNER_GLOW_SM = "inset 0 0 0.75rem rgba(246, 215, 122, 0.15)";
  const INNER_GLOW_MD = "inset 0 0 1.5rem rgba(246, 215, 122, 0.12)";
  const INNER_GLOW_LG = "inset 0 0 3rem rgba(246, 215, 122, 0.8)";

  const OUTER_GLOW = "0 0 3.75rem rgba(246, 215, 122, 0.2)";

  const LIQUID_SHADOW = [
    INNER_HIGHLIGHT,
    OUTER_HIGHLIGHT,
    INNER_GLOW_SM,
    INNER_GLOW_MD,
    INNER_GLOW_LG,
    OUTER_GLOW,
  ].join(", ");

  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="absolute inset-0 top-[-38%] h-[150%] w-full">
      <motion.div
        className="absolute left-1/2 top-0 h-[190%] w-[210%] rounded-[90%] bg-black"
        style={{ boxShadow: LIQUID_SHADOW, transformOrigin: "50% 50%" }}
        initial={{ x: "-50%", y: "-75%", rotate: 0 }}
        animate={shouldReduceMotion ? undefined : { rotate: 360 }}
        transition={
          shouldReduceMotion
            ? undefined
            : {
                duration: 30,
                ease: "linear",
                repeat: Infinity,
              }
        }
      />
    </div>
  );
}
