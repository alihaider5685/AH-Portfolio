"use client";

import { motion } from "framer-motion";
import { ABOUT, APPROACH } from "@/data/about";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollWords from "@/components/ui/ScrollWords";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading label={ABOUT.label} title={ABOUT.title} />

        <ScrollWords
          text={ABOUT.story}
          className="mt-14 max-w-4xl font-display text-2xl font-medium leading-snug tracking-tight md:text-4xl md:leading-[1.25]"
        />

        <motion.ul
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-10 flex flex-wrap gap-3"
        >
          {ABOUT.facts.map((fact) => (
            <li
              key={fact}
              className="rounded-full border border-border bg-white/3 px-4 py-2 font-mono text-xs uppercase tracking-wider text-muted"
            >
              {fact}
            </li>
          ))}
        </motion.ul>

        <div className="mt-20 grid gap-5 md:grid-cols-3">
          {APPROACH.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
                whileHover={{ y: -6 }}
                className="group rounded-3xl border border-border bg-surface/60 p-7 backdrop-blur transition-colors duration-300 hover:border-accent/40"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-background">
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-xl font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}