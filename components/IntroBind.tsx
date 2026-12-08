"use client";

import { seg, ease, lerp } from "./useScrollProgress";

/**
 * Bind-them-in-time scene: three channels — sight, current, texture — arrive
 * at a shared clock and lock within a 4 ms window, then fuse into one tract the
 * brain commits to. Driven by the scene's playback progress `p` (0→1).
 */
export default function IntroBind({ p }: { p: number }) {
  const CH = [
    { y: 74, color: "#ffffff", label: "SIGHT" },
    { y: 160, color: "var(--current)", label: "CURRENT" },
    { y: 246, color: "var(--texture)", label: "TEXTURE" },
  ];
  const hubX = 300;
  const hubY = 160;
  const align = ease(seg(p, 0.3, 0.62));
  const hubOn = seg(p, 0.5, 0.64);
  const merged = ease(seg(p, 0.58, 0.82));
  const commit = seg(p, 0.8, 1);
  const brain = `color-mix(in srgb, var(--current) ${Math.round(commit * 100)}%, var(--texture))`;
  const spread = [196, 272, 352];

  return (
    <svg viewBox="0 0 520 330" className="schematic" role="img" aria-label="Visuo-haptic synchrony">
      {/* channels converging to the shared clock */}
      {CH.map((c, i) => {
        const draw = ease(seg(p, i * 0.06, 0.46));
        return (
          <g key={c.label}>
            <circle cx="70" cy={c.y} r="5" fill={c.color} />
            <text x="58" y={c.y + 4} textAnchor="end" className="sch-cap">{c.label}</text>
            <path d={`M75 ${c.y}C170 ${c.y} 210 ${hubY} ${hubX - 6} ${hubY}`} stroke="var(--line-strong)" strokeWidth="1.5" fill="none" />
            <path d={`M75 ${c.y}C170 ${c.y} 210 ${hubY} ${hubX - 6} ${hubY}`} stroke={c.color} strokeWidth="2.4" fill="none"
              pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} style={{ filter: `drop-shadow(0 0 4px ${c.color})` }} />
          </g>
        );
      })}

      {/* shared clock hub */}
      <circle cx={hubX} cy={hubY} r={9 + hubOn * 3} fill="#070a16" stroke="var(--current)" strokeWidth="2"
        style={{ filter: hubOn > 0.5 ? "drop-shadow(0 0 10px var(--current))" : "none" }} />
      <text x={hubX} y={hubY - 20} textAnchor="middle" className="sch-cap" fill="var(--current)" opacity={hubOn}>SHARED CLOCK</text>

      {/* merged tract to the brain */}
      <path d={`M${hubX + 6} ${hubY}H452`} stroke="var(--line-strong)" strokeWidth="1.5" />
      <path d={`M${hubX + 6} ${hubY}H452`} stroke="#fff" strokeWidth="2.6" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - merged}
        style={{ filter: "drop-shadow(0 0 6px #fff)" }} />

      {/* brain / embodiment */}
      <circle cx="470" cy={hubY} r="30" fill="#0a0d1c" stroke="var(--line-strong)" strokeWidth="1.4"
        style={{ filter: commit > 0.4 ? "drop-shadow(0 0 12px var(--current))" : "none" }} />
      <path d="M454 160c0-10 32-10 32 0M458 150c6 7 20 7 24 0M458 170c6-7 20-7 24 0" stroke={brain} strokeWidth="1.5" fill="none" opacity="0.9" />
      <text x="470" y="212" textAnchor="middle" className="sch-cap" fill={commit > 0.5 ? "var(--current)" : "var(--mute)"}>
        {commit > 0.5 ? "EMBODIMENT" : "CNS"}
      </text>

      {/* timing window — three arrivals converging inside Δt ≤ 4 ms */}
      <line x1="150" y1="300" x2="400" y2="300" stroke="var(--line-strong)" strokeWidth="1.5" />
      <rect x="296" y="290" width="48" height="20" rx="4" fill="none" stroke="var(--current)" strokeWidth="1" opacity="0.7" />
      <text x="320" y="326" textAnchor="middle" className="sch-cap" fill={align > 0.9 ? "var(--current)" : "var(--mute)"}>
        {align > 0.9 ? "LOCKED · Δt ≤ 4 ms" : "Δt ≤ 4 ms"}
      </text>
      {CH.map((c, i) => {
        const x = lerp(spread[i], 320, align);
        return <circle key={c.label} cx={x} cy="300" r="4" fill={c.color} style={{ filter: `drop-shadow(0 0 4px ${c.color})` }} />;
      })}
    </svg>
  );
}
