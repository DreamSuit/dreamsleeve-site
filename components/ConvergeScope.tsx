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
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const grain = (x: number, t: number, seed: number) =>
      0.09 * Math.sin(x * 0.55 + t * 9 + seed) +
      0.06 * Math.sin(x * 1.7 - t * 6 + seed * 2.3) +
      0.04 * Math.sin(x * 3.3 + t * 13 + seed * 0.7);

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
      glow: number,
      jitter: number,
      t: number,
      seed: number
    ) => {
      const mid = h / 2;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const n = jitter > 0 ? grain(x, t, seed) * jitter * amp : 0;
        const y = mid - wave(x, phase, freq, harmonic) * amp + n;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.shadowColor = color;
      ctx.shadowBlur = glow;
      ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    const drawGrid = () => {
      const cols = 12;
      const rows = 8;
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(70,224,210,0.05)";
      ctx.beginPath();
      for (let i = 1; i < cols; i++) {
        const x = (w / cols) * i;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let j = 1; j < rows; j++) {
        const y = (h / rows) * j;
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();
      ctx.strokeStyle = "rgba(233,236,255,0.11)";
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.moveTo(w / 2, 0);
      ctx.lineTo(w / 2, h);
      ctx.stroke();
    };

    let lockT = -1; // time (s) lock first completed, for the one-shot burst

    const draw = () => {
      const pr = Math.min(Math.max(progressRef.current, 0), 1);
      const p = ease(pr);
      const time = reduce ? 0 : (performance.now() - t0) / 1000;

      if (pr > 0.985) {
        if (lockT < 0) lockT = time;
      } else {
        lockT = -1; // scrubbing back out of lock re-arms the burst
      }

      ctx.clearRect(0, 0, w, h);
      drawGrid();

      const mid = h / 2;
      const baseAmp = h * 0.26;
      const curFreq = 3.1 - 1.1 * p;
      const curPhase = time * 1.6 - (1 - p) * 2.4;
      const texFreq = 1.1 + 0.9 * p;
      const texPhase = time * 1.6 + (1 - p) * 3.0;
      const indivAlpha = 0.85 - 0.3 * p;
      const jitter = 1 - p;

      // phase-gap shading between the disagreeing traces
      const gap = 1 - p;
      if (gap > 0.02) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const y = mid - wave(x, curPhase, curFreq, 0) * baseAmp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        for (let x = w; x >= 0; x -= 4) {
          const y = mid - wave(x, texPhase, texFreq, 1) * baseAmp * (0.9 + 0.1 * p);
          ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = "rgba(255,194,75,0.05)";
        ctx.globalAlpha = gap;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      trace(TEXTURE, texPhase, texFreq, 1, baseAmp * (0.9 + 0.1 * p), indivAlpha, 2.2, 8, jitter * 0.9, time, 1.3);
      trace(CURRENT, curPhase, curFreq, 0, baseAmp, indivAlpha, 2.2, 10, jitter, time, 4.1);

      if (p > 0.55) {
        const mp = ease((p - 0.55) / 0.45);
        const mergedAmp = baseAmp * (1.08 + 0.04 * Math.sin(time * 2));
        trace("#ffffff", curPhase, 2, 0.5, mergedAmp, mp, 2.6, 20, 0, time, 0);
      }

      // live sweep beam
      if (!reduce) {
        const sweepX = ((time * 0.42) % 1) * w;
        const grad = ctx.createLinearGradient(sweepX - 26, 0, sweepX, 0);
        grad.addColorStop(0, "rgba(70,224,210,0)");
        grad.addColorStop(1, "rgba(70,224,210,0.22)");
        ctx.fillStyle = grad;
        ctx.fillRect(sweepX - 26, 0, 26, h);
        ctx.strokeStyle = "rgba(180,255,247,0.5)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(sweepX, 0);
        ctx.lineTo(sweepX, h);
        ctx.stroke();
        const beamWave = p > 0.55
          ? wave(sweepX, curPhase, 2, 0.5) * baseAmp * 1.08
          : wave(sweepX, curPhase, curFreq, 0) * baseAmp;
        ctx.fillStyle = "#eafffb";
        ctx.shadowColor = "#ffffff";
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(sweepX, mid - beamWave, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // one-shot lock burst
      if (lockT >= 0 && !reduce) {
        const dt = (time - lockT) / 0.82;
        if (dt < 1) {
          const k = 1 - dt;
          const r = lerp(14, Math.max(w, h) * 0.55, ease(dt));
          ctx.strokeStyle = `rgba(234,255,251,${0.5 * k})`;
          ctx.lineWidth = 2 * k + 0.5;
          ctx.beginPath();
          ctx.arc(w / 2, mid, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = `rgba(234,255,251,${0.06 * k})`;
          ctx.fillRect(0, 0, w, h);
        }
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
