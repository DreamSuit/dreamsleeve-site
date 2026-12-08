"use client";

import { seg, ease } from "./useScrollProgress";

const RECEPTORS = [
  { x: 118, y: 212, on: [0.28, 0.46], label: "Meissner" },
  { x: 250, y: 196, on: [0.32, 0.5], label: "Merkel" },
  { x: 360, y: 266, on: [0.5, 0.68], label: "Ruffini" },
  { x: 190, y: 322, on: [0.68, 0.88], label: "Pacinian" },
];

/**
 * Render-the-texture scene: the sleeve's inner piezo array presses a travelling
 * pattern into the skin layers, lighting mechanoreceptors by depth. Driven by
 * the scene's playback progress `p` (0→1).
 */
export default function IntroTexture({ p }: { p: number }) {
  const wave = ease(seg(p, 0.3, 0.85));

  return (
    <svg viewBox="0 0 528 400" className="schematic" role="img" aria-label="Piezo texture across skin layers">
      {/* sleeve inner surface */}
      <rect x="40" y="44" width="400" height="26" rx="8" fill="#0a0d1c" stroke="var(--texture)" strokeWidth="1.3" opacity="0.8" />
      <text x="48" y="36" className="sch-cap" fill="var(--texture)">SLEEVE · PIEZO ARRAY</text>

      {/* skin layers */}
      <rect x="40" y="150" width="400" height="34" fill="#15111a" opacity="0.9" />
      <rect x="40" y="184" width="400" height="176" fill="#120f1a" opacity="0.7" />
      <line x1="40" y1="150" x2="440" y2="150" stroke="var(--texture)" strokeWidth="1.3" opacity="0.7" />
      <line x1="40" y1="184" x2="440" y2="184" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="3 5" />
      <text x="444" y="170" className="sch-cap">EPIDERMIS</text>
      <text x="444" y="280" className="sch-cap">DERMIS</text>

      {/* piezo actuators pressing down in a travelling wave */}
      {Array.from({ length: 9 }).map((_, i) => {
        const press = ease(seg(p, i * 0.045, i * 0.045 + 0.4));
        const x = 64 + i * 44;
        return (
          <g key={i}>
            <line x1={x} y1="70" x2={x} y2={86} stroke="var(--texture)" strokeWidth="1.4" opacity="0.5" />
            <rect x={x - 4} y={86} width="8" height={18 + press * 42} rx="4" fill="var(--texture)" opacity={0.4 + press * 0.6} />
            <path d={`M${x - 30} 150Q${x} ${150 + press * 52} ${x + 30} 150`} stroke="var(--texture)" strokeWidth="1.3" fill="none" opacity={press * wave * 0.7} />
          </g>
        );
      })}

      {/* mechanoreceptors lighting by depth */}
      {RECEPTORS.map((r) => {
        const on = ease(seg(p, r.on[0], r.on[1]));
        return (
          <g key={r.label} opacity={0.3 + on * 0.7}>
            <circle cx={r.x} cy={r.y} r={8 + on * 3} fill="none" stroke="var(--texture)" strokeWidth="1.6"
              style={{ filter: on > 0.6 ? "drop-shadow(0 0 6px var(--texture))" : "none" }} />
            <circle cx={r.x} cy={r.y} r="2.4" fill="var(--texture)" opacity={on} />
            <text x={r.x + 15} y={r.y + 4} className="sch-cap">{r.label}</text>
          </g>
        );
      })}
    </svg>
  );
}
