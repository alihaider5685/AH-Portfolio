"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type Word = { text: string; className?: string };

export default function WordReveal({
  words,
  delay = 0,
  className,
}: {
  words: Word[];
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <h1 className={className} aria-label={words.map((w) => w.text).join(" ")}>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="-mb-[0.15em] mr-[0.25em] inline-block overflow-hidden pb-[0.15em] align-bottom"
        >
          <motion.span
            className={`inline-block ${word.className ?? ""}`}
            initial={reduce ? false : { y: "115%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: delay + i * 0.12, ease: EASE }}
          >
            {word.text}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}
