"use client";

import { ArrowUp } from "lucide-react";
import { NAV_LINKS, SITE } from "@/data/navigation";
import Logo from "@/components/ui/Logo";
import CurrentYear from "@/components/ui/CurrentYear";

export default function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <a
          href="#home"
          aria-label={`${SITE.name} - back to top`}
          className="group flex items-center gap-3"
        >
          <Logo
            size={40}
            className="transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(45,212,191,0.6)]"
          />
          <div>
            <p className="font-display text-base font-semibold">{SITE.name}</p>
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
              {SITE.role}
            </p>
          </div>
        </a>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#home"
          className="group inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent"
        >
          Back to top
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent">
            <ArrowUp size={14} />
          </span>
        </a>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-6 py-5 font-mono text-[11px] tracking-wider text-muted">
          © <CurrentYear /> {SITE.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}