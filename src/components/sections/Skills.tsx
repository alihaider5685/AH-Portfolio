"use client";

import { motion } from "framer-motion";
import {
  MARQUEE_ROW_1,
  MARQUEE_ROW_2,
  SKILLS,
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

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill, i) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.title}
                data-cursor="EXPLORE"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.8,
                  delay: (i % 3) * 0.1,
                  ease: EASE,
                }}
              >
                <SpotlightCard className="p-7">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-background">
                      <Icon size={20} />
                    </div>
                    <span className="font-mono text-xs text-muted">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-semibold tracking-tight">
                    {skill.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {skill.text}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="mt-20 flex flex-col gap-4">
        <Marquee items={MARQUEE_ROW_1} duration={38} />
        <Marquee items={MARQUEE_ROW_2} duration={42} reverse />
      </div>
    </section>
  );
}