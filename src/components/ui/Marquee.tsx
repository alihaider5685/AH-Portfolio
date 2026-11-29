"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function Marquee({
  items,
  reverse = false,
  duration = 35,
}: {
  items: string[];
  reverse?: boolean;
  duration?: number;
}) {
  const reduce = useReducedMotion();
  // Do copies, taake -50% par loop bagair jhatke ke dobara shuru ho
  const row = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 12%, black 88%, transparent)",
      }}
    >
      <motion.div
        className="flex w-max"
        animate={
          reduce ? undefined : { x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }
        }
        transition={{ duration, repeat: Infinity, ease: "linear" }}
      >
        {row.map((item, i) => (
          <span
            key={i}
            className="mr-4 flex items-center gap-4 whitespace-nowrap rounded-full border border-border bg-white/3 px-6 py-3 font-display text-lg font-medium text-muted"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}