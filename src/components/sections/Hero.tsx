"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO } from "@/data/hero";
import WordReveal from "@/components/ui/WordReveal";
import HeroBackground from "@/components/sections/HeroBackground";
import HeroPhoto from "@/components/sections/HeroPhoto";

const EASE = [0.22, 1, 0.36, 1] as const;

// Loader ke saath: curtain khulne ke baad. Bagair loader: foran.
const DELAY_AFTER_LOADER = 2.2;
const DELAY_NO_LOADER = 0.3;
const LOADER_KEY = "ah-intro-seen";

export default function Hero() {
  const reduce = useReducedMotion();
  // null = abhi decide nahi hua, content render nahi hoga
  const [introDelay, setIntroDelay] = useState<number | null>(null);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(LOADER_KEY) === "1";
    } catch {}
    const noLoader =
      seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIntroDelay(noLoader ? DELAY_NO_LOADER : DELAY_AFTER_LOADER);
  }, []);

  const fadeUp = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.9,
      delay: (introDelay ?? 0) + delay,
      ease: EASE,
    },
  });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <HeroBackground />

      {introDelay !== null && (
        <>
          <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-24 pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">
            {/* Text */}
            <div className="order-2 lg:order-1">
              <motion.div
                {...fadeUp(0)}
                className="mb-6 flex items-center gap-3"
              >
                <span className="h-px w-10 bg-accent" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
                  {HERO.eyebrow}
                </span>
              </motion.div>

              <WordReveal
                delay={introDelay + 0.15}
                className="font-display text-[clamp(2.75rem,7vw,5.5rem)] font-bold leading-[1.02] tracking-tight"
                words={HERO.headline.map((w) => ({
                  text: w.text,
                  className: w.gradient
                    ? "bg-linear-to-r from-accent to-accent-2 bg-clip-text text-transparent"
                    : "",
                }))}
              />

              <motion.p
                {...fadeUp(0.9)}
                className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg"
              >
                {HERO.intro}
              </motion.p>

              <motion.div
                {...fadeUp(1.1)}
                className="mt-9 flex flex-wrap gap-4"
              >
                <a
                  href={HERO.primaryCta.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-accent to-accent-2 px-7 py-3.5 font-semibold text-background transition-transform duration-300 hover:scale-[1.04]"
                >
                  {HERO.primaryCta.label}
                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
                <a
                  href={HERO.secondaryCta.href}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white/3 px-7 py-3.5 font-semibold backdrop-blur transition-colors duration-300 hover:border-accent/50 hover:bg-white/6"
                >
                  {HERO.secondaryCta.label}
                </a>
              </motion.div>
            </div>

            {/* Photo */}
            <div className="order-1 lg:order-2">
              <HeroPhoto delay={introDelay + 0.2} />
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            {...fadeUp(1.8)}
            className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted md:flex"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
              Scroll
            </span>
            <motion.span
              animate={reduce ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown size={16} />
            </motion.span>
          </motion.div>
        </>
      )}
    </section>
  );
}