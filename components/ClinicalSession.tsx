"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = [
  "Fitting & Calibration",
  "Antiseptic Prep & Shield Charge",
  "Shield Strike & Injection Window",
  "Victory Cascade",
];

/**
 * The clinical session timeline. On first scroll into view the four steps
 * stagger in and a current pulse travels the rail, charging each step's bar in
 * sequence — the session advancing under the cyan signal theme. Plays once.
 */
export default function ClinicalSession() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || active) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [active]);

  return (
    <div ref={ref} className={`session${active ? " is-active" : ""}`}>
      <div className="session__title">The clinical session</div>
      <ol className="steps">
        {STEPS.map((label, i) => (
          <li key={label} className="step" style={{ "--i": i } as React.CSSProperties}>
            <span className="step__n">{String(i + 1).padStart(2, "0")}</span>
            <span className="step__label">{label}</span>
            <span className="step__bar">
              <span className="step__fill" />
              <span className="step__pulse" />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
