"use client";

/**
 * Shared 3D-shaded forearm wearing the DreamSleeve cuff. Drawn in a local
 * coordinate space (~x 36–560, y 150–316) so a parent <svg> can place/scale it.
 * `uid` namespaces all gradient/clip ids so multiple instances can coexist.
 */
export default function SleeveArm({
  uid,
  fabric = 1,
  piezo = 1,
  clock = 1,
  emit = 1,
}: {
  uid: string;
  fabric?: number;
  piezo?: number;
  clock?: number;
  emit?: number;
}) {
  const s = (n: string) => `${n}-${uid}`;
  const u = (n: string) => `url(#${n}-${uid})`;

  return (
    <g>
      <defs>
        <linearGradient id={s("skin")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8bcab" />
          <stop offset="26%" stopColor="#b7917d" />
          <stop offset="55%" stopColor="#8a6557" />
          <stop offset="82%" stopColor="#52392f" />
          <stop offset="100%" stopColor="#2c1f1e" />
        </linearGradient>
        <linearGradient id={s("cuff")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2a3056" />
          <stop offset="45%" stopColor="#1b2143" />
          <stop offset="100%" stopColor="#0c1026" />
        </linearGradient>
        <linearGradient id={s("cuffSide")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity="0.55" />
          <stop offset="22%" stopColor="#000" stopOpacity="0" />
          <stop offset="80%" stopColor="#000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.5" />
        </linearGradient>
        <pattern id={s("emesh")} width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(32)">
          <path d="M0 0H13M0 0V13" stroke="var(--current)" strokeWidth="0.7" opacity="0.6" />
        </pattern>
        <radialGradient id={s("emit")} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--current)" stopOpacity={0.32 * emit} />
          <stop offset="100%" stopColor="var(--current)" stopOpacity="0" />
        </radialGradient>
        <filter id={s("soft")} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <clipPath id={s("cuffClip")}>
          <path d="M250 196C300 189 352 189 402 196C414 232 414 270 402 306C352 313 300 313 250 306C238 270 238 232 250 196Z" />
        </clipPath>
        <clipPath id={s("armClip")}>
          <path d="M80 186C240 178 404 194 522 208C552 212 560 230 560 251C560 272 552 290 522 294C404 308 240 324 80 316C48 312 36 274 36 251C36 228 48 190 80 186Z" />
        </clipPath>
      </defs>

      {/* contact shadow */}
      <ellipse cx="300" cy="372" rx="250" ry="34" fill="#000" opacity="0.4" filter={u("soft")} />

      {/* forearm body */}
      <path d="M80 186C240 178 404 194 522 208C552 212 560 230 560 251C560 272 552 290 522 294C404 308 240 324 80 316C48 312 36 274 36 251C36 228 48 190 80 186Z" fill={u("skin")} />
      <g clipPath={u("armClip")}>
        <ellipse cx="300" cy="212" rx="210" ry="20" fill="#ffffff" opacity="0.16" filter={u("soft")} />
        <ellipse cx="300" cy="306" rx="250" ry="26" fill="#1c1311" opacity="0.6" filter={u("soft")} />
        <path d="M110 236C260 229 410 243 505 250" stroke="#2c1d18" strokeWidth="2" opacity="0.25" fill="none" />
        <path d="M120 272C270 279 410 268 500 262" stroke="#2c1d18" strokeWidth="2" opacity="0.2" fill="none" />
        <path d="M80 186C240 178 404 194 522 208" stroke="var(--current)" strokeWidth="2.4" opacity="0.5" fill="none" filter={u("soft")} />
      </g>
      <path d="M524 214C540 226 540 276 524 288" stroke="#2c1d18" strokeWidth="1.5" opacity="0.4" fill="none" />

      {/* current emission + flowing fingers into the skin */}
      <ellipse cx="326" cy="300" rx="100" ry="30" fill={u("emit")} />
      <g opacity={emit}>
        {Array.from({ length: 6 }).map((_, i) => (
          <line key={i} className="flow" x1={272 + i * 18} y1="300" x2={272 + i * 18} y2="330"
            stroke="var(--current)" strokeWidth="2" />
        ))}
      </g>

      {/* cuff side-wrap shading */}
      <path d="M236 206C232 236 232 266 236 296C212 290 206 262 206 251C206 240 212 212 236 206Z" fill="#0a0d1c" opacity="0.8" />
      <path d="M416 206C420 236 420 266 416 296C440 290 446 262 446 251C446 240 440 212 416 206Z" fill="#0a0d1c" opacity="0.9" />

      {/* cuff front face */}
      <path d="M250 196C300 189 352 189 402 196C414 232 414 270 402 306C352 313 300 313 250 306C238 270 238 232 250 196Z" fill={u("cuff")} stroke="var(--line-strong)" strokeWidth="1.4" />
      <g clipPath={u("cuffClip")}>
        <rect x="236" y="186" width="180" height="130" fill={u("emesh")} opacity={fabric} style={{ transition: "opacity .4s" }} />
        <ellipse cx="312" cy="206" rx="70" ry="12" fill="#fff" opacity="0.08" />
        <rect x="236" y="186" width="180" height="130" fill={u("cuffSide")} />
      </g>

      {/* piezo row */}
      <g opacity={piezo} style={{ transition: "opacity .4s" }}>
        {Array.from({ length: 7 }).map((_, i) => (
          <rect key={i} x={266 + i * 18} y={296} width="11" height="7" rx="2" fill="var(--texture)"
            style={{ filter: piezo > 0.6 ? "drop-shadow(0 0 4px var(--texture))" : "none" }} />
        ))}
      </g>

      {/* controller + clock bump */}
      <g opacity={clock} style={{ transition: "opacity .4s" }}>
        <rect x="300" y="168" width="52" height="24" rx="5" fill="#161b38" stroke="#fff" strokeWidth="1" strokeOpacity="0.5" />
        <rect x="300" y="168" width="52" height="9" rx="5" fill="#fff" opacity="0.1" />
        <path d="M308 180h10l3-7 4 12 3-5h12" stroke="var(--current)" strokeWidth="1.5" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      </g>
    </g>
  );
}
