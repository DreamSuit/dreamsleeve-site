"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Returns 0→1 for how far a tall container has scrolled past a sticky stage.
 * The container should be `position: relative` with a height > 100vh; its inner
 * stage is `position: sticky; top: 0`. Progress is driven by natural scroll —
 * no hijacking — so the user scrubs the animation with their thumb.
 */
export function useScrollProgress<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const span = el.offsetHeight - window.innerHeight;
      const prog = span > 0 ? Math.min(Math.max(-rect.top / span, 0), 1) : 0;
      setP((prev) => (Math.abs(prev - prog) > 0.002 ? prog : prev));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return { ref, p };
}

/** Map a sub-range [a,b] of overall progress to a local 0→1. */
export const seg = (p: number, a: number, b: number) =>
  Math.min(Math.max((p - a) / (b - a), 0), 1);

export const ease = (t: number) =>
  t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
