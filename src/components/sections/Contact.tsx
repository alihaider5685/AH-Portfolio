"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CONTACT_LINKS, CONTACT_SECTION } from "@/data/contact";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function Contact() {
  const primary = CONTACT_LINKS.find((l) => l.href);

  return (
    <section id="contact" className="relative overflow-hidden py-28 md:py-40">
      {/* Peeche halka glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(45,212,191,0.14) 0%, transparent 65%)",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <SectionHeading
          label={CONTACT_SECTION.label}
          title={CONTACT_SECTION.title}
        />

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, ease: EASE }}
          className="mt-8 max-w-xl text-base leading-relaxed text-muted md:text-lg"
        >
          {CONTACT_SECTION.text}
        </motion.p>

        {/* Magnetic CTA: pehla available link use hota hai */}
        <div className="mt-12">
          {primary ? (
            <MagneticButton
              href={primary.href}
              className="group inline-flex items-center gap-3 rounded-full bg-linear-to-r from-accent to-accent-2 px-9 py-5 font-display text-lg font-semibold text-background"
            >
              Start a conversation
              <ArrowUpRight
                size={22}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </MagneticButton>
          ) : (
            <span className="inline-flex items-center gap-3 rounded-full border border-dashed border-border px-9 py-5 font-display text-lg text-muted">
              Contact details coming soon
            </span>
          )}
        </div>

        <div className="mt-20 border-b border-border">
          {CONTACT_LINKS.map((link, i) => {
            const Icon = link.icon;
            const available = Boolean(link.href);
            const external = link.href.startsWith("http");

            const inner = (
              <>
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left scale-x-0 bg-linear-to-r from-accent/15 via-accent/5 to-transparent transition-transform duration-700 ease-out group-hover:scale-x-100"
                />
                <span className="relative flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-background">
                    <Icon size={20} />
                  </span>
                  <span className="font-display text-xl font-semibold tracking-tight md:text-2xl">
                    {link.label}
                  </span>
                </span>
                <span className="relative flex items-center gap-4">
                  <span className="font-mono text-xs text-muted md:text-sm">
                    {available ? link.value : "Coming soon"}
                  </span>
                  {available && (
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-background">
                      <ArrowUpRight size={18} />
                    </span>
                  )}
                </span>
              </>
            );

            const base =
              "group relative flex items-center justify-between gap-4 overflow-hidden border-t border-border px-2 py-6 md:px-6";

            return (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}
              >
                {available ? (
                  <a
                    href={link.href}
                    data-cursor="OPEN"
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className={base}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={`${base} opacity-50`}>{inner}</div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}