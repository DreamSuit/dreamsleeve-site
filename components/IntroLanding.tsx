"use client";

import { useEffect, useRef } from "react";

/**
 * Interactive landing "signal field." The dual-channel waveform (current = cyan,
 * texture = amber) is playable: the cursor acts like an electrode that lifts the
 * signal beneath it, clicks/taps fire expanding TENS pulses that ripple through
 * the waves, the two channels flash toward a locked white merge (audio-visual
 * sync), and particles ride the current toward the pointer. Honors reduced motion.
 */
export default function IntroLanding() {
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

    const mouse = { x: 0, y: 0, tx: 0, ty: 0, active: false };
    let ripples: { x: number; y: number; t: number }[] = [];
    let flash = 0; // merge/sync flash on click
    type P = { x: number; y: number; vx: number; vy: number; c: string; r: number };
    let particles: P[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!mouse.active) {
        mouse.x = mouse.tx = w / 2;
        mouse.y = mouse.ty = h / 2;
      }
      particles = Array.from({ length: reduce ? 0 : 20 }, () => ({
        x: Math.random() * w,
        y: h * 0.5 + (Math.random() - 0.5) * h * 0.3,
        vx: (0.3 + Math.random() * 0.5) * (Math.random() < 0.5 ? -1 : 1),
        vy: 0,
        c: Math.random() < 0.5 ? CURRENT : TEXTURE,
        r: 1.4 + Math.random() * 2,
      }));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const toLocal = (cx: number, cy: number) => {
      const r = canvas.getBoundingClientRect();
      return { x: cx - r.left, y: cy - r.top };
    };
    const onMove = (e: PointerEvent) => {
      const p = toLocal(e.clientX, e.clientY);
      mouse.tx = p.x;
      mouse.ty = p.y;
      mouse.active = true;
    };
    const onDown = (e: PointerEvent) => {
      const p = toLocal(e.clientX, e.clientY);
      ripples.push({ x: p.x, y: p.y, t: (performance.now() - t0) / 1000 });
      if (ripples.length > 7) ripples.shift();
      flash = 1;
      // kick nearby particles outward (a struck nerve)
      for (const pt of particles) {
        const dx = pt.x - p.x;
        const dy = pt.y - p.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < w * 0.25) {
          const f = (1 - d / (w * 0.25)) * 4;
          pt.vx += (dx / d) * f;
          pt.vy += (dy / d) * f;
        }
      }
    };
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
    }

    const waves = [
      { amp: 0.1, freq: 1.3, speed: 0.5, color: CURRENT, width: 1.6, alpha: 0.55, yoff: -0.05 },
      { amp: 0.14, freq: 0.9, speed: -0.4, color: TEXTURE, width: 1.6, alpha: 0.5, yoff: 0.05 },
      { amp: 0.07, freq: 2.2, speed: 0.75, color: CURRENT, width: 1.1, alpha: 0.32, yoff: 0.02 },
      { amp: 0.12, freq: 1.7, speed: -0.6, color: TEXTURE, width: 1.1, alpha: 0.3, yoff: -0.09 },
      { amp: 0.17, freq: 0.7, speed: 0.3, color: "#ffffff", width: 1.4, alpha: 0.22, yoff: 0 },
    ];

    const ampLift = (x: number, time: number) => {
      let m = 0;
      if (mouse.active) {
        const dx = (x - mouse.x) / (w * 0.14);
        m += 0.6 * Math.exp(-dx * dx);
      }
      for (const rp of ripples) {
        const age = Math.max(0, time - rp.t);
        const front = w * 0.42 * age;
        const d = Math.abs(x - rp.x);
        const sig = w * 0.05;
        m += 1.2 * Math.exp(-((d - front) ** 2) / (2 * sig * sig)) * Math.exp(-age * 1.3);
      }
      return m;
    };

    const trace = (wv: (typeof waves)[number], time: number, extra = 0) => {
      const cy = h * 0.5;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 3) {
        const env = Math.sin((x / w) * Math.PI);
        const k = (x / w) * Math.PI * 2 * wv.freq + time * wv.speed * Math.PI * 2;
        const y = cy + wv.yoff * h + Math.sin(k) * wv.amp * h * env * (1 + ampLift(x, time) + extra);
        x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.strokeStyle = wv.color;
      ctx.globalAlpha = wv.alpha * (1 + flash * 0.4);
      ctx.lineWidth = wv.width;
      ctx.lineJoin = "round";
      ctx.shadowColor = wv.color;
      ctx.shadowBlur = 14 + flash * 22;
      ctx.stroke();
    };

    const draw = (now: number) => {
      const time = reduce ? 0 : (now - t0) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.12;
      mouse.y += (mouse.ty - mouse.y) * 0.12;
      flash *= 0.94;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const wv of waves) trace(wv, time);

      // click sync: a bright merged trace surfaces
      if (flash > 0.03) {
        trace({ amp: 0.16, freq: 2, speed: 0.3, color: "#ffffff", width: 2.4, alpha: flash * 0.7, yoff: 0 }, time);
      }

      // expanding pulse rings from clicks
      for (const rp of ripples) {
        const age = Math.max(0, time - rp.t);
        const a = 0.4 * Math.exp(-age * 1.4);
        if (a > 0.015) {
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, Math.max(0, w * 0.42 * age), 0, Math.PI * 2);
          ctx.strokeStyle = "#dff7f3";
          ctx.globalAlpha = a;
          ctx.lineWidth = 1.5;
          ctx.shadowColor = CURRENT;
          ctx.shadowBlur = 12;
          ctx.stroke();
        }
      }

      // cursor aura — the electrode
      if (mouse.active && !reduce) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 120);
        g.addColorStop(0, "rgba(70,224,210,0.18)");
        g.addColorStop(1, "rgba(70,224,210,0)");
        ctx.globalAlpha = 1;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 120, 0, Math.PI * 2);
        ctx.fill();
      }

      // particles riding the current toward the pointer
      const cy = h * 0.5;
      for (const pt of particles) {
        if (mouse.active) {
          const dx = mouse.x - pt.x;
          pt.vx += Math.sign(dx) * Math.min(Math.abs(dx) * 0.0004, 0.06);
        }
        pt.vx *= 0.97;
        pt.vy *= 0.9;
        pt.x += pt.vx;
        pt.y += pt.vy;
        if (pt.x < -10) pt.x = w + 10;
        if (pt.x > w + 10) pt.x = -10;
        // settle vertically toward the signal band
        const target = cy + Math.sin((pt.x / w) * Math.PI * 2 * 1.3 + time) * 0.08 * h * Math.sin((pt.x / w) * Math.PI);
        pt.y += (target - pt.y) * 0.04;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = pt.c;
        ctx.globalAlpha = 0.85;
        ctx.shadowColor = pt.c;
        ctx.shadowBlur = 14;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      ctx.globalCompositeOperation = "source-over";

      ripples = ripples.filter((rp) => time - rp.t < 2.6);
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
    };
  }, []);

  return <canvas ref={canvasRef} className="landing__canvas" aria-hidden="true" />;
}
