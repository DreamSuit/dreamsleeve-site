"use client";

import { seg, ease, lerp } from "./useScrollProgress";
import SleeveArm from "./SleeveArm";

/**
 * Gate-the-pain scene: the detailed DreamSleeve forearm delivers a TENS current;
 * a needle enters at the cuff while a magnified dorsal-horn inset shows the gate
 * closing on the nociceptor. Driven by the scene's playback progress `p` (0→1).
 */
export default function IntroGate({ p }: { p: number }) {
  const needleIn = ease(seg(p, 0, 0.26));
  const tensOn = seg(p, 0.24, 0.5);
  const gateClose = ease(seg(p, 0.5, 0.78));
  const blocked = seg(p, 0.78, 1);
  const shut = 22 * gateClose;
  const calm = Math.max(gateClose, blocked);
  const brain = `color-mix(in srgb, var(--current) ${Math.round(calm * 100)}%, var(--pulse))`;

  const nx = lerp(402, 360, needleIn);
  const ny = lerp(150, 196, needleIn);

  return (
    <svg viewBox="0 0 640 480" className="schematic" role="img" aria-label="TENS gate control on the sleeve">
      {/* detailed forearm + sleeve */}
      <SleeveArm uid="gate" fabric={lerp(0.4, 1, tensOn)} piezo={0.45} clock={0.55} emit={tensOn} />

      {/* needle entering at the cuff */}
      <g transform={`translate(${nx} ${ny}) rotate(36)`} opacity={lerp(0.5, 1, needleIn)}>
        <line x1="0" y1="-52" x2="0" y2="0" stroke="var(--mute)" strokeWidth="2.6" />
        <path d="M0 0l-4 -9h8z" fill="var(--pulse)" />
      </g>

      {/* leader lines to the magnified gate inset */}
      <line x1="300" y1="196" x2="236" y2="150" stroke="var(--line-strong)" strokeWidth="1" />
      <line x1="338" y1="200" x2="248" y2="188" stroke="var(--line-strong)" strokeWidth="1" />

      {/* ---- magnified dorsal-horn gate ---- */}
      <circle cx="160" cy="130" r="92" fill="#070a16" stroke="var(--line-strong)" strokeWidth="1.4" />
      <clipPath id="glens-gate"><circle cx="160" cy="130" r="90" /></clipPath>
      <g clipPath="url(#glens-gate)">
        {/* CNS node */}
        <circle cx="96" cy="130" r="20" fill="#0a0d1c" stroke="var(--line-strong)" strokeWidth="1.2" />
        <path d="M86 130c0-7 20-7 20 0M90 123c4 5 10 5 14 0M90 137c4-5 10-5 14 0" stroke={brain} strokeWidth="1.3" fill="none" opacity="0.85" />
        {/* Aβ fibre (cyan) */}
        <path d="M250 106H132" stroke="var(--line-strong)" strokeWidth="2" />
        <path className="flow" d="M250 106H132" stroke="var(--current)" strokeWidth="2.2" opacity={lerp(0.15, 1, tensOn)} />
        <circle cx="138" cy="120" r="5" fill="none" stroke="var(--current)" strokeWidth="1.5" opacity={lerp(0.2, 1, tensOn)}
          style={{ filter: tensOn > 0.6 ? "drop-shadow(0 0 5px var(--current))" : "none" }} />
        {/* nociceptor (red) */}
        <path d="M250 158H132" stroke="var(--line-strong)" strokeWidth="2" />
        <path className="flow" d="M250 158H132" stroke="var(--pulse)" strokeWidth="2.2" opacity={blocked > 0.5 ? 0.12 : lerp(0.3, 1, needleIn)} />
        {blocked > 0.4 && (
          <g transform="translate(150 158)" opacity={blocked}>
            <line x1="-6" y1="-6" x2="6" y2="6" stroke="var(--pulse)" strokeWidth="2.2" />
            <line x1="-6" y1="6" x2="6" y2="-6" stroke="var(--pulse)" strokeWidth="2.2" />
          </g>
        )}
        {/* ascending tract */}
        <path d="M116 130H132" stroke="var(--line-strong)" strokeWidth="2" />
        {/* gate shutter over the nociceptor */}
        <rect x="126" y={158 - shut} width="18" height={shut} fill="var(--current)" opacity="0.9" />
        <rect x="126" y="158" width="18" height={shut} fill="var(--current)" opacity="0.9" />
      </g>
      <text x="160" y="200" textAnchor="middle" className="sch-cap">DORSAL HORN</text>

      {/* status */}
      <text x="44" y="34" className="sch-cap" fill={gateClose > 0.6 ? "var(--current)" : "var(--mute)"}>
        {blocked > 0.5 ? "SHARP-PAIN SIGNAL · BLOCKED" : gateClose > 0.3 ? "GATE CLOSED" : tensOn > 0.2 ? "TENS FIELD ENGAGED" : "NOCICEPTOR FIRING"}
      </text>
    </svg>
  );
}
