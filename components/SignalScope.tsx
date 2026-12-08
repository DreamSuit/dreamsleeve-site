"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The hero's single orchestrated moment.
 *
 * Two signals — current (TENS, cyan) and texture (piezo, amber) — begin out of
 * phase and at different frequencies. Over ~3s they converge under a shared
 * clock until they lock; a bright combined trace resolves on top. After lock,
 * the clock keeps running in gentle synchrony. Reduced motion renders the
 * locked state immediately with no animation.
 */
export default function SignalScope() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [locked, setLocked] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const CURRENT = "#46e0d2";
    const TEXTURE = "#ffc24b";

    let raf = 0;
    let start = 0;
    let w = 0;
    let h = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const easeInOut = (t: number) =>
      t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    // texture channel carries a second harmonic so it reads as "texture", not
    // a clean tone — the piezo surface vs. the smooth current.
    const wave = (
      x: number,
      phase: number,
      freq: number,
      harmonic: number
    ) => {
      const k = (x / w) * Math.PI * 2 * freq + phase;
      return Math.sin(k) + harmonic * 0.32 * Math.sin(k * 3 + phase * 1.7);
    };

    const trace = (
      color: string,
      phase: number,
      freq: number,
      harmonic: number,
      amp: number,
      alpha: number,
      lineWidth: number,
      glow: number
    ) => {
      const mid = h / 2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const y = mid - wave(x, phase, freq, harmonic) * amp;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = "round";
      ctx.shadowColor = color;
      ctx.shadowBlur = glow;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    const draw = (elapsed: number) => {
      // convergence 0 -> 1 over 3s (instant when reduced motion)
      const raw = reduce ? 1 : Math.min(elapsed / 3000, 1);
      const p = easeInOut(raw);

      if (raw >= 1 && !reduce) {
        // settle: notify lock once
        setLocked((v) => v || true);
      } else if (reduce) {
        setLocked(true);
      }

      const t = reduce ? 0 : elapsed / 1000;

      ctx.clearRect(0, 0, w, h);

      // faint centre line
      ctx.strokeStyle = "rgba(233,236,255,0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      const baseAmp = h * 0.26;

      // current: starts fast, converges to freq 2
      const curFreq = 3.1 - 1.1 * p;
      const curPhase = t * 1.6 - (1 - p) * 2.4;

      // texture: starts slow + offset, converges to the SAME freq & phase
      const texFreq = 1.1 + 0.9 * p;
      const texPhase = t * 1.6 + (1 - p) * 3.0;

      // as they lock, individual traces fade slightly and the merged trace rises
      const indivAlpha = 0.85 - 0.3 * p;
      trace(TEXTURE, texPhase, texFreq, 1, baseAmp * (0.9 + 0.1 * p), indivAlpha, 2, 8);
      trace(CURRENT, curPhase, curFreq, 0, baseAmp, indivAlpha, 2, 10);

      // merged signal — the embodied one — appears near lock
      if (p > 0.55) {
        const mp = easeInOut((p - 0.55) / 0.45);
        const mergedAmp = baseAmp * (1.08 + 0.04 * Math.sin(t * 2));
        trace("#ffffff", curPhase, 2, 0.5, mergedAmp, mp, 2.4, 18);
      }

      if (!reduce) raf = requestAnimationFrame((now) => draw(now - start));
    };

    if (reduce) {
      draw(3000);
    } else {
      raf = requestAnimationFrame((now) => {
        start = now;
        draw(0);
      });
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="scope">
      <div className="scope__screen">
        <canvas ref={canvasRef} className="scope__canvas" aria-hidden="true" />
        <div className="scope__hud">
          <div className="scope__hud-row">
            <div className="scope__legend">
              <span className="scope__key scope__key--current">
                <i /> current · tens
              </span>
              <span className="scope__key scope__key--texture">
                <i /> texture · piezo
              </span>
            </div>
            <span
              className="scope__lock"
              style={{ opacity: locked ? 1 : 0.25 }}
            >
              <span className="scope__lock-dot" />
              {locked ? "sync · locked" : "acquiring…"}
            </span>
          </div>
          <div className="scope__hud-row">
            <span>ch.a / ch.b</span>
            <span>Δt ≤ 4 ms</span>
          </div>
        </div>
      </div>
      <div className="scope__caption">
        <span>dual-haptic oscilloscope</span>
        <span>visuo-haptic synchrony → embodiment</span>
      </div>
    </div>
  );
}
