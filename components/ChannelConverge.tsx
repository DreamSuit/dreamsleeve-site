/**
 * Science-intro graphic: two physiologic channels (current + texture) flow into
 * a shared clock and leave as one merged signal to the nervous system — "two
 * signals, one nervous system, no gap." Pure SVG + CSS animation (the `.flow`
 * marching dashes and the clock pulse both respect prefers-reduced-motion).
 */
export default function ChannelConverge() {
  return (
    <div className="cc">
      <svg viewBox="0 0 540 440" className="cc__svg" role="img"
        aria-label="Two channels converging through a shared clock into the nervous system">
        {/* channel A — current */}
        <text x="46" y="128" className="sch-cap" fill="var(--current)">Channel A · current</text>
        <circle cx="52" cy="150" r="6" fill="var(--current)" />
        <path d="M58 150C150 150 182 208 272 214" stroke="var(--line-strong)" strokeWidth="2" fill="none" />
        <path className="flow" d="M58 150C150 150 182 208 272 214" stroke="var(--current)" strokeWidth="2.4" fill="none" />

        {/* channel B — texture */}
        <text x="46" y="312" className="sch-cap" fill="var(--texture)">Channel B · texture</text>
        <circle cx="52" cy="290" r="6" fill="var(--texture)" />
        <path d="M58 290C150 290 182 232 272 226" stroke="var(--line-strong)" strokeWidth="2" fill="none" />
        <path className="flow" d="M58 290C150 290 182 232 272 226" stroke="var(--texture)" strokeWidth="2.4" fill="none" />

        {/* merged output — one signal */}
        <path d="M300 220H452" stroke="var(--line-strong)" strokeWidth="2" fill="none" />
        <path className="flow" d="M300 220H452" stroke="#fff" strokeWidth="2.6" fill="none"
          style={{ filter: "drop-shadow(0 0 5px #fff)" }} />

        {/* Δt readout */}
        <text x="282" y="150" textAnchor="middle" className="sch-cap" fill="var(--current)">Δt ≤ 4 ms · locked</text>

        {/* shared clock hub */}
        <circle className="cc__pulse" cx="282" cy="220" r="16" fill="none" stroke="var(--current)" strokeWidth="1.5" />
        <circle className="cc__pulse cc__pulse--2" cx="282" cy="220" r="16" fill="none" stroke="var(--current)" strokeWidth="1.5" />
        <circle cx="282" cy="220" r="15" fill="#070a16" stroke="var(--current)" strokeWidth="1.8"
          style={{ filter: "drop-shadow(0 0 8px rgba(70,224,210,.5))" }} />
        <line x1="282" y1="220" x2="282" y2="211" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="282" y1="220" x2="289" y2="223" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="282" cy="220" r="1.8" fill="#fff" />
        <text x="282" y="262" textAnchor="middle" className="sch-cap">Shared clock</text>

        {/* nervous-system endpoint */}
        <circle cx="474" cy="220" r="24" fill="#0a0d1c" stroke="var(--line-strong)" strokeWidth="1.4" />
        <path d="M462 220c0-8 24-8 24 0M466 213c5 6 13 6 16 0M466 227c5-6 13-6 16 0"
          stroke="var(--current)" strokeWidth="1.5" fill="none" opacity="0.9" />
        <text x="474" y="268" textAnchor="middle" className="sch-cap">Nervous system</text>
      </svg>
    </div>
  );
}
