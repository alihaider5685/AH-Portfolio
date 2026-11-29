"use client";

import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function SectionHeading({
  label,
  title,
}: {
  label: string;
  title: string;
}) {
  return (
    <div className="max-w-3xl">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: EASE }}
        className="mb-5 flex items-center gap-3"
      >
        <span className="h-px w-10 bg-accent" />
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
          {label}
        </span>
      </motion.div>

      <h2 className="font-display text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.05] tracking-tight">
        {title.split(" ").map((word, i) => (
          <span
            key={i}
            className="-mb-[0.15em] mr-[0.25em] inline-block overflow-hidden pb-[0.15em] align-bottom"
          >
            <motion.span
              className="inline-block"
              initial={{ y: "115%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.06, ease: EASE }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h2>
    </div>
  );
}