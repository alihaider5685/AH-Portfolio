"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES, SERVICES_SECTION } from "@/data/services";
import SectionHeading from "@/components/ui/SectionHeading";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Services() {
  return (
    <section id="services" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label={SERVICES_SECTION.label}
          title={SERVICES_SECTION.title}
        />

        <div className="mt-16 border-b border-border">
          {SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.a
                key={service.title}
                href="#contact"
                data-cursor="CONTACT"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.8, delay: i * 0.06, ease: EASE }}
                className="group relative flex flex-col gap-4 overflow-hidden border-t border-border px-2 py-8 md:grid md:grid-cols-[72px_1.1fr_1.4fr_auto] md:items-center md:gap-8 md:px-6 md:py-10"
              >
                {/* Hover par left se phailta glow */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-linear-to-r from-accent/15 via-accent/5 to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
                />

                <span className="relative font-mono text-xs text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative flex items-center gap-4 transition-transform duration-500 group-hover:translate-x-2">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-background">
                    <Icon size={20} />
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">
                    {service.title}
                  </h3>
                </div>

                <p className="relative max-w-md text-sm leading-relaxed text-muted md:text-base">
                  {service.text}
                </p>

                <span className="relative hidden h-12 w-12 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-background md:flex">
                  <ArrowUpRight size={20} />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}