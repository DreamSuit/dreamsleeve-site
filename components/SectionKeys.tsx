"use client";

import { useEffect } from "react";

/**
 * Arrow-key section navigation. Down / Right (and PageDown) step to the next
 * stop; Up / Left (and PageUp) to the previous. Stops are the same blocks the
 * CSS snaps to — each top-level section framed just under the nav — plus one
 * stop per viewport inside the tall scroll-scrubbed sections, so the keyboard
 * walks through their animation instead of leaping over it.
 */
export default function SectionKeys() {
  useEffect(() => {
    const NEXT = new Set(["ArrowDown", "ArrowRight", "PageDown"]);
    const PREV = new Set(["ArrowUp", "ArrowLeft", "PageUp"]);

    // Match the nav offset the snap uses (scroll-padding-top, ~5rem).
    const navOffset = () => {
      const v = parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop,
      );
      return Number.isFinite(v) ? v : 80;
    };

    // Every scroll stop in document order, deduped and sorted ascending.
    const stops = () => {
      const offset = navOffset();
      const vh = window.innerHeight;
      const out: number[] = [];
      document
        .querySelectorAll<HTMLElement>(".hero, .section, .scrolly, .footer")
        .forEach((el) => {
          const top = el.getBoundingClientRect().top + window.scrollY;
          out.push(Math.max(0, Math.round(top - offset)));
          // Tall scrubbed sections: add a stop per screen so a keypress
          // advances the pinned animation rather than skipping it.
          if (el.classList.contains("scrolly")) {
            const end = top + el.offsetHeight - vh * 0.9;
            for (let y = top + vh; y < end; y += vh) out.push(Math.round(y));
          }
        });
      return [...new Set(out)].sort((a, b) => a - b);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const dir = NEXT.has(e.key) ? 1 : PREV.has(e.key) ? -1 : 0;
      if (!dir) return;

      // Don't steal keys from form fields or while the intro overlay is up.
      const t = e.target as HTMLElement | null;
      if (
        t &&
        (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))
      )
        return;
      if (document.documentElement.classList.contains("intro-pending")) return;

      const list = stops();
      if (list.length < 2) return;

      const y = window.scrollY;
      const tol = 4;
      const target =
        dir > 0
          ? list.find((p) => p > y + tol)
          : [...list].reverse().find((p) => p < y - tol);
      if (target == null) return;

      e.preventDefault();
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return null;
}
