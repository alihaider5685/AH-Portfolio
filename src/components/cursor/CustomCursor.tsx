"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Mode = "default" | "link" | "text";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");

  // Dot turant follow karta hai, ring spring ke saath peeche aati hai
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 220, damping: 24, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 220, damping: 24, mass: 0.5 });

  // Sirf mouse wale devices par, aur reduced motion na ho
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    const check = () => setEnabled(finePointer.matches && !reduce.matches);
    check();

    finePointer.addEventListener("change", check);
    reduce.addEventListener("change", check);
    return () => {
      finePointer.removeEventListener("change", check);
      reduce.removeEventListener("change", check);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };

    // Mouse kis cheez ke upar hai, ye mouseover se pata chalta hai
    const onOver = (e: MouseEvent) => {
      const el = e.target as Element | null;
      if (!el || !el.closest) return;

      if (el.closest("input, textarea, select")) {
        setVisible(false);
        return;
      }

      const custom = el.closest<HTMLElement>("[data-cursor]");
      if (custom) {
        setMode("link");
        setLabel(custom.dataset.cursor ?? "");
        return;
      }
      if (el.closest("a, button, [role='button'], summary")) {
        setMode("link");
        setLabel("CLICK");
        return;
      }
      if (el.closest("p, li, blockquote")) {
        setMode("text");
        setLabel("");
        return;
      }
      setMode("default");
      setLabel("");
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    root.addEventListener("mouseleave", onLeave);
    root.addEventListener("mouseenter", onEnter);

    return () => {
      root.classList.remove("has-custom-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      root.removeEventListener("mouseleave", onLeave);
      root.removeEventListener("mouseenter", onEnter);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ringScale =
    (mode === "link" ? 2.2 : mode === "text" ? 0.45 : 1) * (pressed ? 0.85 : 1);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.3s" }}
    >
      {/* Ring */}
      <motion.div
        className="absolute left-0 top-0 h-0 w-0"
        style={{ x: ringX, y: ringY }}
      >
        <motion.div
          animate={{
            scale: ringScale,
            backgroundColor:
              mode === "link" ? "rgba(45,212,191,0.12)" : "rgba(45,212,191,0)",
            borderColor:
              mode === "link"
                ? "rgba(45,212,191,0.9)"
                : "rgba(45,212,191,0.5)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border"
        />

        {/* Text label (scale nahi hota, is liye ring se alag hai) */}
        <motion.span
          animate={{ opacity: label ? 1 : 0, scale: label ? 1 : 0.8 }}
          transition={{ duration: 0.2 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-mono text-[10px] font-semibold tracking-[0.2em] text-accent"
        >
          {label}
        </motion.span>
      </motion.div>

      {/* Dot */}
      <motion.div
        className="absolute left-0 top-0 h-0 w-0"
        style={{ x, y }}
      >
        <motion.div
          animate={{ scale: mode === "link" ? 0 : pressed ? 0.7 : 1 }}
          transition={{ duration: 0.2 }}
          className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_3px_rgba(45,212,191,0.7)]"
        />
      </motion.div>
    </div>
  );
}