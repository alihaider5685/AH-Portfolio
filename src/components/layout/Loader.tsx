"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SITE } from "@/data/navigation";

const EASE = [0.76, 0, 0.24, 1] as const;
const KEY = "ah-intro-seen";

export default function Loader() {
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}

    if (reduce || seen) return;

    setVisible(true);
    document.documentElement.style.overflow = "hidden";

    const duration = 1600;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      setCount(Math.round(p * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          document.documentElement.style.overflow = "";
          try {
            sessionStorage.setItem(KEY, "1");
          } catch {}
        }, 250);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex items-center justify-center"
          exit={{ transition: { duration: 0.9 } }}
        >
          {/* Do curtain panels */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-background"
            exit={{ x: "-100%" }}
            transition={{ duration: 0.9, ease: EASE }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-background"
            exit={{ x: "100%" }}
            transition={{ duration: 0.9, ease: EASE }}
          />

          {/* Beech ka content */}
          <motion.div
            className="relative flex flex-col items-center gap-8"
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-24 w-24 items-center justify-center rounded-full bg-linear-to-br from-accent to-accent-2 font-display text-3xl font-bold text-background shadow-[0_0_80px_rgba(45,212,191,0.45)]"
            >
              {SITE.initials}
            </motion.div>

            <div className="flex flex-col items-center gap-3">
              <span className="font-mono text-xs tracking-[0.35em] text-muted">
                {String(count).padStart(3, "0")}
              </span>
              <div className="h-px w-40 overflow-hidden bg-white/10">
                <div
                  className="h-full origin-left bg-linear-to-r from-accent to-accent-2"
                  style={{ transform: `scaleX(${count / 100})` }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}