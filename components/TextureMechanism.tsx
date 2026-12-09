"use client";

import { useScrollProgress, seg, ease } from "./useScrollProgress";

const RECEPTORS = [
  { x: 150, y: 182, on: [0.28, 0.46], label: "Meissner", sub: "flutter" },
  { x: 320, y: 168, on: [0.3, 0.48], label: "Merkel", sub: "fine texture" },
  { x: 470, y: 250, on: [0.5, 0.68], label: "Ruffini", sub: "stretch" },
  { x: 250, y: 312, on: [0.68, 0.88], label: "Pacinian", sub: "vibration" },
];

export default function TextureMechanism() {
  const { ref, p } = useScrollProgress<HTMLDivElement>();
  const wave = ease(seg(p, 0.3, 0.85));

  return (
    <section className="scrolly" ref={ref} style={{ height: "420vh" }}>
      <div className="scrolly__sticky">
        <div className="wrap ms-mech ms-mech--rev">
          <div className="ms-mech__art">
            <svg viewBox="0 0 684 400" className="schematic" role="img"
              aria-label="Piezo texture across skin layers">
              {/* skin layers */}
              <rect x="40" y="120" width="560" height="38" fill="#141019" opacity="0.9" />
              <rect x="40" y="158" width="560" height="190" fill="#120f1a" opacity="0.7" />
              <line x1="40" y1="120" x2="600" y2="120" stroke="var(--texture)" strokeWidth="1.4" opacity="0.7" />
              <line x1="40" y1="158" x2="600" y2="158" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="3 5" />
              <text x="604" y="142" className="sch-cap">EPIDERMIS</text>
              <text x="604" y="250" className="sch-cap">DERMIS</text>

              {/* piezo actuator array pressing down in a travelling wave */}
              {Array.from({ length: 9 }).map((_, i) => {
                const press = ease(seg(p, i * 0.045, i * 0.045 + 0.4));
                const x = 80 + i * 55;
                return (
                  <g key={i}>
                    <rect x={x - 16} y={60} width="32" height="18" rx="3"
                      fill="#0a0d1c" stroke="var(--texture)" strokeWidth="1.2" />
                    {/* tip pressing into skin */}
                    <rect x={x - 3} y={78} width="6" height={14 + press * 16} rx="3"
                      fill="var(--texture)" opacity={0.4 + press * 0.6} />
                    {/* displacement ripple into dermis */}
                    <path
                      d={`M${x - 34} 120Q${x} ${120 + press * 46} ${x + 34} 120`}
                      stroke="var(--texture)" strokeWidth="1.2" fill="none"
                      opacity={press * wave * 0.7} />
                    {/* pressure wave radiating from the contact point */}
                    <circle className="tex-ripple" cx={x} cy={120} r="8" fill="none"
                      stroke="var(--texture)" strokeWidth="1.1"
                      opacity={press * wave}
                      style={{ animationDelay: `${(i % 5) * 0.26}s` }} />
                  </g>
                );
              })}
              <text x="80" y="44" className="sch-cap" fill="var(--texture)">PIEZO ARRAY</text>

              {/* mechanoreceptors activating by depth */}
              {RECEPTORS.map((r) => {
                const on = ease(seg(p, r.on[0], r.on[1]));
                return (
                  <g key={r.label} opacity={0.3 + on * 0.7}>
                    {/* firing halo — expands outward as the receptor registers */}
                    <circle className="tex-recep" cx={r.x} cy={r.y} r="8" fill="none"
                      stroke="var(--texture)" strokeWidth="1.3" opacity={on * 0.9} />
                    <circle cx={r.x} cy={r.y} r={7 + on * 3}
                      fill="none" stroke="var(--texture)" strokeWidth="1.6"
                      style={{ filter: on > 0.6 ? "drop-shadow(0 0 6px var(--texture))" : "none" }} />
                    <circle cx={r.x} cy={r.y} r="2.2" fill="var(--texture)" opacity={on} />
                    <text x={r.x + 14} y={r.y - 4} className="sch-cap">{r.label}</text>
                    <text x={r.x + 14} y={r.y + 8} className="sch-cap sch-cap--dim">{r.sub}</text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="ms-mech__copy">
            <span className="marker marker--texture">Mechanism · mechanoreception</span>
            <h2 className="h2">Render the texture.</h2>
            <p className="body" style={{ marginTop: "1.25rem" }}>
              Layered piezo actuators paint pressure, movement, and fine texture
              onto the skin with spatial resolution a vibration motor can&rsquo;t
              reach. A felt surface, not a buzz.
            </p>
            <div className="ms-hud">
              <span className="ms-hud__dot" style={{ background: "var(--texture)" }} />
              Writing a spatial pattern across four receptor classes
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
