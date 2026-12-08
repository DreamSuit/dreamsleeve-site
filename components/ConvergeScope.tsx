"use client";

import { useEffect, useRef } from "react";

/**
 * Oscilloscope whose convergence is driven by an external progress ref
 * (0 = two separate signals, 1 = fully locked + merged). Used by the
 * walkthrough so the lock lands exactly on the voiceover beat.
 */
export default function ConvergeScope({
  progressRef,
}: {
  progressRef: React.MutableRefObject<number>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const CURRENT = "#46e0d2";
    const TEXTURE = "#ffc24b";

    let raf = 0;
    let w = 0;
    let h = 0;
    const t0 = performance.now();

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

    const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    const wave = (x: number, phase: number, freq: number, harmonic: number) => {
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

    const draw = () => {
      const p = ease(Math.min(Math.max(progressRef.current, 0), 1));
      const time = reduce ? 0 : (performance.now() - t0) / 1000;

      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(233,236,255,0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.stroke();

      const baseAmp = h * 0.26;
      const curFreq = 3.1 - 1.1 * p;
      const curPhase = time * 1.6 - (1 - p) * 2.4;
      const texFreq = 1.1 + 0.9 * p;
      const texPhase = time * 1.6 + (1 - p) * 3.0;
      const indivAlpha = 0.85 - 0.3 * p;

      trace(TEXTURE, texPhase, texFreq, 1, baseAmp * (0.9 + 0.1 * p), indivAlpha, 2.2, 8);
      trace(CURRENT, curPhase, curFreq, 0, baseAmp, indivAlpha, 2.2, 10);

      if (p > 0.55) {
        const mp = ease((p - 0.55) / 0.45);
        const mergedAmp = baseAmp * (1.08 + 0.04 * Math.sin(time * 2));
        trace("#ffffff", curPhase, 2, 0.5, mergedAmp, mp, 2.6, 20);
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [progressRef]);

  return <canvas ref={canvasRef} className="wt-scope__canvas" aria-hidden="true" />;
}
