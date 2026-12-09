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
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    // Deterministic high-frequency jitter — the "noise floor" of a live signal.
    // It shimmers over time but filters away as the channels lock, so an
    // unsynced signal looks electrically noisy and the locked one looks clean.
    const grain = (x: number, t: number, seed: number) =>
      0.09 * Math.sin(x * 0.55 + t * 9 + seed) +
      0.06 * Math.sin(x * 1.7 - t * 6 + seed * 2.3) +
      0.04 * Math.sin(x * 3.3 + t * 13 + seed * 0.7);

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

    // oscilloscope graticule — major divisions + a brighter centre cross with
    // minor ticks, the way a real scope screen reads.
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

      // brighter centre cross
      ctx.strokeStyle = "rgba(233,236,255,0.11)";
      ctx.beginPath();
      ctx.moveTo(0, h / 2);
      ctx.lineTo(w, h / 2);
      ctx.moveTo(w / 2, 0);
      ctx.lineTo(w / 2, h);
      ctx.stroke();

      // minor ticks along the two centre axes
      ctx.strokeStyle = "rgba(233,236,255,0.16)";
      ctx.beginPath();
      for (let i = 1; i < cols * 5; i++) {
        const x = (w / (cols * 5)) * i;
        ctx.moveTo(x, h / 2 - 3);
        ctx.lineTo(x, h / 2 + 3);
      }
      for (let j = 1; j < rows * 5; j++) {
        const y = (h / (rows * 5)) * j;
        ctx.moveTo(w / 2 - 3, y);
        ctx.lineTo(w / 2 + 3, y);
      }
      ctx.stroke();
    };

    let lockAt = -1; // elapsed ms at which lock first completed

    const draw = (elapsed: number) => {
      // convergence 0 -> 1 over 3s (instant when reduced motion)
      const raw = reduce ? 1 : Math.min(elapsed / 3000, 1);
      const p = easeInOut(raw);

      if (raw >= 1 && !reduce) {
        // settle: notify lock once
        if (lockAt < 0) lockAt = elapsed;
        setLocked((v) => v || true);
      } else if (reduce) {
        setLocked(true);
      }

      const t = reduce ? 0 : elapsed / 1000;

      ctx.clearRect(0, 0, w, h);
      drawGrid();

      const mid = h / 2;
      const baseAmp = h * 0.26;

      // current: starts fast, converges to freq 2
      const curFreq = 3.1 - 1.1 * p;
      const curPhase = t * 1.6 - (1 - p) * 2.4;

      // texture: starts slow + offset, converges to the SAME freq & phase
      const texFreq = 1.1 + 0.9 * p;
      const texPhase = t * 1.6 + (1 - p) * 3.0;

      // phase-gap shading — fill between the two traces while they disagree so
      // the lag is legible; it collapses to nothing as they lock.
      const gap = 1 - p;
      if (gap > 0.02) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 4) {
          const y = mid - wave(x, curPhase, curFreq, 0) * baseAmp;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        for (let x = w; x >= 0; x -= 4) {
          const y =
            mid - wave(x, texPhase, texFreq, 1) * baseAmp * (0.9 + 0.1 * p);
          ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = "rgba(255,194,75,0.05)";
        ctx.globalAlpha = gap;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      // as they lock, individual traces fade slightly, the merged trace rises,
      // and the electrical grain filters out.
      const indivAlpha = 0.85 - 0.3 * p;
      const jitter = 1 - p; // noisy when unsynced, clean when locked
      trace(TEXTURE, texPhase, texFreq, 1, baseAmp * (0.9 + 0.1 * p), indivAlpha, 2, 8, jitter * 0.9, t, 1.3);
      trace(CURRENT, curPhase, curFreq, 0, baseAmp, indivAlpha, 2, 10, jitter, t, 4.1);

      // merged signal — the embodied one — appears near lock
      if (p > 0.55) {
        const mp = easeInOut((p - 0.55) / 0.45);
        const mergedAmp = baseAmp * (1.08 + 0.04 * Math.sin(t * 2));
        trace("#ffffff", curPhase, 2, 0.5, mergedAmp, mp, 2.4, 18, 0, t, 0);
      }

      // live sweep beam — a scanning column with a bright leading dot that
      // flares where it crosses the merged trace, like a phosphor scope beam.
      if (!reduce) {
        const sweepX = ((t * 0.42) % 1) * w;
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
        const beamWave = p > 0.55 ? wave(sweepX, curPhase, 2, 0.5) * baseAmp * 1.08 : wave(sweepX, curPhase, curFreq, 0) * baseAmp;
        const by = mid - beamWave;
        ctx.fillStyle = "#eafffb";
        ctx.shadowColor = "#ffffff";
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(sweepX, by, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // lock burst — a one-shot radial flash + expanding ring the instant the
      // two channels snap into sync.
      if (lockAt >= 0 && !reduce) {
        const dt = (elapsed - lockAt) / 820;
        if (dt < 1) {
          const k = 1 - dt;
          const r = lerp(14, Math.max(w, h) * 0.55, easeInOut(dt));
          ctx.strokeStyle = `rgba(234,255,251,${0.5 * k})`;
          ctx.lineWidth = 2 * k + 0.5;
          ctx.beginPath();
          ctx.arc(w / 2, mid, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = `rgba(234,255,251,${0.06 * k})`;
          ctx.fillRect(0, 0, w, h);
        }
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
