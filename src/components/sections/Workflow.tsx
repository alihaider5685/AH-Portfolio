"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { WORKFLOW, WORKFLOW_SECTION } from "@/data/workflow";
import SectionHeading from "@/components/ui/SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Workflow() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const total = WORKFLOW.length;

  // Line tab draw hoti hai jab container screen ke ~60% point se guzarta hai
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.6", "end 0.6"],
  });
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 28,
    restDelta: 0.001,
  });

  // Jis step tak line pohanchi, wahan tak sab active
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    let idx = -1;
    for (let i = 0; i < total; i++) {
      if (v >= (i + 0.5) / total - 0.03) idx = i;
    }
    setActive(idx);
  });

  return (
    <section id="process" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label={WORKFLOW_SECTION.label}
          title={WORKFLOW_SECTION.title}
        />

        <div ref={ref} className="relative mt-20">
          {/* Peeche ki dim line */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-px -translate-x-1/2 bg-white/10 md:left-1/2"
          />
          {/* Scroll ke saath bharti glowing line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScale }}
            className="absolute bottom-0 left-5 top-0 w-px origin-top -translate-x-1/2 bg-linear-to-b from-accent to-accent-2 shadow-[0_0_14px_2px_rgba(45,212,191,0.6)] md:left-1/2"
          />

          <ol className="relative flex flex-col gap-14 md:gap-24">
            {WORKFLOW.map((step, i) => {
              const Icon = step.icon;
              const isActive = i <= active;
              const right = i % 2 === 1;

              return (
                <li
                  key={step.title}
                  className="relative pl-16 md:grid md:grid-cols-2 md:gap-x-24 md:pl-0"
                >
                  {/* Node */}
                  <motion.span
                    aria-hidden="true"
                    animate={{
                      scale: isActive ? 1 : 0.85,
                      backgroundColor: isActive ? "#2dd4bf" : "#0b1020",
                      borderColor: isActive
                        ? "rgba(45,212,191,1)"
                        : "rgba(255,255,255,0.15)",
                      boxShadow: isActive
                        ? "0 0 28px 4px rgba(45,212,191,0.5)"
                        : "0 0 0px 0px rgba(45,212,191,0)",
                    }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="absolute left-5 top-6 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border md:left-1/2"
                  >
                    <Icon
                      size={18}
                      className={isActive ? "text-background" : "text-muted"}
                    />
                  </motion.span>

                  {/* Card */}
                  <motion.div
                    animate={{
                      opacity: isActive ? 1 : 0.35,
                      y: isActive ? 0 : 14,
                    }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className={`rounded-3xl border bg-surface/60 p-7 backdrop-blur transition-colors duration-500 ${
                      isActive ? "border-accent/40" : "border-border"
                    } ${right ? "md:col-start-2" : "md:col-start-1 md:text-right"}`}
                  >
                    <span className="font-mono text-xs tracking-[0.25em] text-accent">
                      STEP {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight md:text-3xl">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                      {step.text}
                    </p>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}