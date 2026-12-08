"use client";

import { useEffect, useRef, useState } from "react";
import { Glyph } from "./icons";

export default function Nav() {
  const barRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = doc.scrollHeight - doc.clientHeight;
        const pct = max > 0 ? (doc.scrollTop / max) * 100 : 0;
        if (barRef.current) barRef.current.style.width = `${pct}%`;
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${open ? " nav--open" : ""}`}>
      <div className="wrap nav__inner">
        <a className="nav__brand" href="#top" onClick={() => setOpen(false)}>
          <Glyph className="nav__glyph" />
          DreamSleeve
        </a>
        <nav className="nav__links" aria-label="Primary">
          <a href="#device" onClick={() => setOpen(false)}>
            Device
          </a>
          <a href="#science" onClick={() => setOpen(false)}>
            Science
          </a>
          <a href="#applications" onClick={() => setOpen(false)}>
            Applications
          </a>
          <a href="#market" onClick={() => setOpen(false)}>
            Market
          </a>
        </nav>
        <button
          type="button"
          className="btn btn--ghost nav__cta"
          onClick={() => {
            setOpen(false);
            window.dispatchEvent(new Event("ds-replay-intro"));
          }}
        >
          See how it works
        </button>
        <button
          className="nav__toggle"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <span className="nav__progress" ref={barRef} aria-hidden="true" />
      </div>
    </header>
  );
}
