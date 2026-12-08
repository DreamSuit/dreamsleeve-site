import type { SVGProps } from "react";

/* Brand mark: two signals converging into one locked node. */
export function Glyph(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M1 15c3 0 3-9 6-9s3 6 5 6"
        stroke="var(--texture)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M1 9c3 0 3 9 6 9s3-6 5-6"
        stroke="var(--current)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M12 12c4 0 7 0 11 0"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.3" fill="#fff" />
    </svg>
  );
}

/* Pillar waves — each pillar's channel, drawn in its own colour. */
export function WaveGate(props: SVGProps<SVGSVGElement>) {
  // a square-ish gate pulse — "closing the gate"
  return (
    <svg viewBox="0 0 64 28" fill="none" {...props}>
      <path
        d="M1 14h10l0-10h12l0 20h12l0-10h16"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function WaveTexture(props: SVGProps<SVGSVGElement>) {
  // a dense textured ripple
  return (
    <svg viewBox="0 0 64 28" fill="none" {...props}>
      <path
        d="M1 14c3-9 5-9 8 0s5 9 8 0 5-9 8 0 5 9 8 0 5-9 8 0 5 9 8 0 5-9 7 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
export function WaveBind(props: SVGProps<SVGSVGElement>) {
  // two traces meeting a shared node
  return (
    <svg viewBox="0 0 64 28" fill="none" {...props}>
      <path d="M1 8c14 0 18 6 31 6" stroke="var(--current)" strokeWidth="2" strokeLinecap="round" />
      <path d="M1 20c14 0 18-6 31-6" stroke="var(--texture)" strokeWidth="2" strokeLinecap="round" />
      <path d="M32 14h31" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="32" cy="14" r="3" fill="currentColor" />
    </svg>
  );
}

/* Boss sigils */
export function SigilFlu(props: SVGProps<SVGSVGElement>) {
  // kaiju eye + spikes
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path
        d="M24 4l4 7 8-3-2 8 8 2-6 6 4 7-8-1-2 8-6-6-6 6-2-8-8 1 4-7-6-6 8-2-2-8 8 3z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="24" cy="24" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="24" cy="24" r="1.6" fill="currentColor" />
    </svg>
  );
}
export function SigilCorona(props: SVGProps<SVGSVGElement>) {
  // spike-crown invader
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <circle cx="24" cy="24" r="9" stroke="currentColor" strokeWidth="2" />
      {Array.from({ length: 8 }).map((_, k) => {
        const a = (k / 8) * Math.PI * 2;
        const x1 = 24 + Math.cos(a) * 11;
        const y1 = 24 + Math.sin(a) * 11;
        const x2 = 24 + Math.cos(a) * 19;
        const y2 = 24 + Math.sin(a) * 19;
        return (
          <g key={k}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx={x2} cy={y2} r="2" fill="currentColor" />
          </g>
        );
      })}
    </svg>
  );
}
export function SigilLibrary(props: SVGProps<SVGSVGElement>) {
  // stacked villain roster
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <rect x="8" y="10" width="32" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
      <rect x="8" y="20" width="32" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
      <rect x="8" y="30" width="32" height="8" rx="2" stroke="currentColor" strokeWidth="2" />
      <circle cx="14" cy="14" r="1.4" fill="currentColor" />
      <circle cx="14" cy="24" r="1.4" fill="currentColor" />
      <circle cx="14" cy="34" r="1.4" fill="currentColor" />
    </svg>
  );
}
