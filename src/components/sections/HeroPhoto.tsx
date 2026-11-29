"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { HERO_CHIPS, PHOTO } from "@/data/hero";

const EASE = [0.22, 1, 0.36, 1] as const;

export default function HeroPhoto({ delay = 0 }: { delay?: number }) {
  const reduce = useReducedMotion();

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), {
    stiffness: 120,
    damping: 18,
  });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), {
    stiffness: 120,
    damping: 18,
  });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  const fade = {
    maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
    WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative mx-auto w-full max-w-[420px] lg:max-w-[460px]"
    >
      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        className="relative"
      >
        <div className="relative aspect-[4/5] w-full">
          {/* Glow orb photo ke peeche */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, delay, ease: EASE }}
            className="absolute inset-[6%] rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(45,212,191,0.45) 0%, rgba(34,211,238,0.12) 50%, transparent 72%)",
            }}
          />

          {/* Ghoomta dashed ring */}
          <motion.div
            aria-hidden="true"
            animate={reduce ? undefined : { rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -inset-[2%] rounded-full border border-dashed border-accent/25"
          />

          {/* Photo: neeche se upar clip-path reveal */}
          <motion.div
            initial={
              reduce
                ? false
                : { clipPath: "inset(100% 0% 0% 0%)", scale: 1.08 }
            }
            animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
            transition={{ duration: 1.4, delay: delay + 0.2, ease: EASE }}
            className={`absolute inset-0 ${
              PHOTO.cutout
                ? ""
                : "overflow-hidden rounded-[2rem] border border-border"
            }`}
            style={PHOTO.cutout ? fade : undefined}
          >
            <Image
              src={PHOTO.src}
              alt={PHOTO.alt}
              fill
              priority
              sizes="(max-width: 1024px) 80vw, 460px"
              className="object-cover object-top"
            />
          </motion.div>

          {/* Floating chips */}
          {HERO_CHIPS.map((chip, i) => {
            const Icon = chip.icon;
            return (
              <motion.div
                key={chip.label}
                initial={reduce ? false : { opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.8,
                  delay: delay + 1 + i * 0.15,
                  ease: EASE,
                }}
                className={`absolute ${chip.position}`}
              >
                <motion.div
                  animate={reduce ? undefined : { y: [0, -10, 0] }}
                  transition={{
                    duration: chip.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="flex items-center gap-2 rounded-full border border-border bg-surface/70 px-3.5 py-2 backdrop-blur-md"
                >
                  <Icon size={14} className="text-accent" />
                  <span className="font-mono text-[11px] uppercase tracking-wider">
                    {chip.label}
                  </span>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}