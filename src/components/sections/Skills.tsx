"use client";

import { motion } from "framer-motion";
import {
  MARQUEE_ROW_1,
  MARQUEE_ROW_2,
  SKILL_GROUPS,
  SKILLS_SECTION,
} from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import SpotlightCard from "@/components/ui/SpotlightCard";
import Marquee from "@/components/ui/Marquee";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label={SKILLS_SECTION.label}
          title={SKILLS_SECTION.title}
        />

        <div className="mt-16 grid gap-5 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: i * 0.12, ease: EASE }}
            >
              <SpotlightCard className="p-7">
                <span className="font-mono text-xs tracking-[0.25em] text-accent">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight">
                  {group.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {group.text}
                </p>

                <ul className="mt-6 flex flex-col gap-2.5">
                  {group.tools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <li
                        key={tool.name}
                        className="flex items-center gap-3 rounded-2xl border border-border bg-white/3 px-4 py-3 transition-colors duration-300 hover:border-accent/40 hover:bg-white/6"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                          <Icon size={18} />
                        </span>
                        <span className="font-display text-base font-medium">
                          {tool.name}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-20 flex flex-col gap-4">
        <Marquee items={MARQUEE_ROW_1} duration={38} />
        <Marquee items={MARQUEE_ROW_2} duration={42} reverse />
      </div>
    </section>
  );
}