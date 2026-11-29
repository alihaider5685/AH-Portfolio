"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export default function ScrambleText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);
  const frame = useRef<number | null>(null);

  const stop = () => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
  };

  const scramble = () => {
    // Reduced motion wale users ke liye effect nahi chalega
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    stop();
    const duration = 450;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const revealed = Math.floor(progress * text.length);

      setDisplay(
        text
          .split("")
          .map((char, i) =>
            char === " " || i < revealed
              ? char
              : CHARS[Math.floor(Math.random() * CHARS.length)]
          )
          .join("")
      );

      if (progress < 1) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
        frame.current = null;
      }
    };

    frame.current = requestAnimationFrame(tick);
  };

  useEffect(() => stop, []);

  return (
    <span className={className} onMouseEnter={scramble}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}