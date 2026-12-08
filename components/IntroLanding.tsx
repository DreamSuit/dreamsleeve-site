"use client";

import { useEffect, useRef } from "react";

/**
 * Looping "signal field" for the landing screen: layered cyan/amber waveforms
 * drifting and interfering, with travelling pulses — the nervous system, alive.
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

    const waves = [
      { amp: 0.1, freq: 1.3, speed: 0.5, color: CURRENT, width: 1.6, alpha: 0.55, yoff: -0.05 },
      { amp: 0.14, freq: 0.9, speed: -0.4, color: TEXTURE, width: 1.6, alpha: 0.5, yoff: 0.05 },
      { amp: 0.07, freq: 2.2, speed: 0.75, color: CURRENT, width: 1.1, alpha: 0.32, yoff: 0.02 },
      { amp: 0.12, freq: 1.7, speed: -0.6, color: TEXTURE, width: 1.1, alpha: 0.3, yoff: -0.09 },
      { amp: 0.17, freq: 0.7, speed: 0.3, color: "#ffffff", width: 1.4, alpha: 0.22, yoff: 0 },
    ];

    const draw = (now: number) => {
      const time = (now - t0) / 1000;
      ctx.clearRect(0, 0, w, h);
      const cy = h * 0.5;

      ctx.globalCompositeOperation = "lighter";
      for (const wv of waves) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 3) {
          const k = (x / w) * Math.PI * 2 * wv.freq + time * wv.speed * Math.PI * 2;
          // envelope so waves taper toward the vertical edges
          const env = Math.sin((x / w) * Math.PI);
          const y = cy + wv.yoff * h + Math.sin(k) * wv.amp * h * env;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = wv.color;
        ctx.globalAlpha = wv.alpha;
        ctx.lineWidth = wv.width;
        ctx.lineJoin = "round";
        ctx.shadowColor = wv.color;
        ctx.shadowBlur = 16;
        ctx.stroke();
      }

      // travelling pulses along the centre
      const pulses = 5;
      for (let i = 0; i < pulses; i++) {
        const prog = ((time * 0.12 + i / pulses) % 1);
        const x = prog * w;
        const env = Math.sin(prog * Math.PI);
        const y = cy + Math.sin(prog * Math.PI * 2 * 1.3 + time) * 0.1 * h * env;
        const r = 2.5 + env * 2.5;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = i % 2 ? TEXTURE : CURRENT;
        ctx.globalAlpha = env * 0.8;
        ctx.shadowColor = i % 2 ? TEXTURE : CURRENT;
        ctx.shadowBlur = 18;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
      ctx.globalCompositeOperation = "source-over";

      if (!reduce) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="landing__canvas" aria-hidden="true" />;
}
