"use client";

import { seg, ease, lerp } from "./useScrollProgress";

/**
 * Play-the-pathogen scene: the shield charges, a playhead sweeps a timing bar,
 * and the strike lands inside the injection window — dropping the boss's HP.
 * Driven by the scene's playback progress `p` (0→1).
 */
export default function IntroGame({ p }: { p: number }) {
  const charge = ease(seg(p, 0.1, 0.5));
  const playX = lerp(72, 448, Math.min(p, 0.9));
  const inWindow = playX >= 300 && playX <= 384;
  const strike = inWindow ? ease(seg(p, 0.6, 0.7)) : 0;
  const hp = 1 - ease(seg(p, 0.6, 0.9));
  const defeated = seg(p, 0.86, 1);
  const bossScale = 1 - defeated * 0.4;
  const bossC = 175;

  return (
    <svg viewBox="0 0 520 330" className="schematic" role="img" aria-label="Injection-window timing">
      {/* shield ring + charge arc */}
      <circle cx={bossC} cy="120" r="74" fill="none" stroke="var(--line-strong)" strokeWidth="1.4" opacity="0.5" />
      <circle cx={bossC} cy="120" r="74" fill="none" stroke="var(--current)" strokeWidth="2.4"
        pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - charge} transform={`rotate(-90 ${bossC} 120)`}
        style={{ filter: "drop-shadow(0 0 6px var(--current))" }} />
      <text x={bossC} y="26" textAnchor="middle" className="sch-cap" fill="var(--current)">
        {charge > 0.95 ? "SHIELD READY" : "SHIELD CHARGING"}
      </text>

      {/* pathogen boss */}
      <g transform={`translate(${bossC} 120) scale(${bossScale})`} opacity={1 - defeated * 0.6}>
        <circle cx="0" cy="0" r="24" fill="none" stroke="var(--pulse)" strokeWidth="2.4" />
        <circle cx="0" cy="0" r="3" fill="var(--pulse)" />
        {Array.from({ length: 10 }).map((_, k) => {
          const a = (k / 10) * Math.PI * 2;
          return (
            <g key={k}>
              <line x1={Math.cos(a) * 26} y1={Math.sin(a) * 26} x2={Math.cos(a) * 38} y2={Math.sin(a) * 38} stroke="var(--pulse)" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx={Math.cos(a) * 40} cy={Math.sin(a) * 40} r="2.4" fill="var(--pulse)" />
            </g>
          );
        })}
      </g>
      {strike > 0.3 && (
        <text x={bossC} y="126" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="26" fill="#fff" opacity={strike}>STRIKE</text>
      )}
      {defeated > 0.5 && (
        <text x={bossC} y="210" textAnchor="middle" className="sch-cap" fill="var(--current)">DEFEATED</text>
      )}

      {/* boss HP */}
      <text x="330" y="78" className="sch-cap" fill="var(--pulse)">BOSS HP</text>
      <rect x="330" y="86" width="150" height="9" rx="4.5" fill="var(--line-strong)" />
      <rect x="330" y="86" width={150 * hp} height="9" rx="4.5" fill="var(--pulse)" />

      {/* timing bar + injection window */}
      <text x="72" y="256" className="sch-cap">TIMING</text>
      <line x1="72" y1="282" x2="448" y2="282" stroke="var(--line-strong)" strokeWidth="2" />
      <rect x="300" y="272" width="84" height="20" rx="4" fill="color-mix(in srgb, var(--current) 16%, transparent)" stroke="var(--current)" strokeWidth="1" />
      <text x="342" y="312" textAnchor="middle" className="sch-cap" fill="var(--current)">INJECTION WINDOW</text>
      {/* playhead */}
      <g transform={`translate(${playX} 282)`}>
        <line x1="0" y1="-16" x2="0" y2="16" stroke={inWindow ? "#fff" : "var(--texture)"} strokeWidth="2.4"
          style={{ filter: inWindow ? "drop-shadow(0 0 6px #fff)" : "none" }} />
        <path d="M0 -16l-5 -8h10z" fill={inWindow ? "#fff" : "var(--texture)"} />
      </g>
    </svg>
  );
}
