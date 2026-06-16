"use client";

import { motion, useReducedMotion } from "motion/react";
import { useMemo } from "react";
import { generateStars } from "@/lib/generateStars";

export function StarField() {
  const stars = useMemo(() => generateStars(65), []);
  const shouldReduceMotion = useReducedMotion();

  const animation = shouldReduceMotion
    ? undefined
    : {
        opacity: [0.35, 1, 0.35],
        scale: [1, 1.7, 1],
      };

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {stars.map((star) => {
        const sharedProps = {
          animate: animation,
          transition: {
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: "easeInOut" as const,
          },
          style: {
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
          },
        };

        return star.type === "sparkle" ? (
          <motion.span
            key={star.id}
            {...sharedProps}
            className="absolute inline-block text-stargold"
            style={{
              ...sharedProps.style,
              fontSize: "8px",
              opacity: 0.5,
              lineHeight: 1,
            }}
          >
            ✦
          </motion.span>
        ) : (
          <motion.span
            key={star.id}
            {...sharedProps}
            className="absolute rounded-full bg-stargold"
          />
        );
      })}
    </div>
  );
}
