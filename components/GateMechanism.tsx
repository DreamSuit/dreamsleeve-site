"use client";

import { useScrollProgress, seg, ease, lerp } from "./useScrollProgress";

export default function GateMechanism() {
  const { ref, p } = useScrollProgress<HTMLDivElement>();

  const needleIn = ease(seg(p, 0, 0.22));
  const tensOn = seg(p, 0.24, 0.46);
  const gateClose = ease(seg(p, 0.46, 0.72));
  const blocked = seg(p, 0.72, 1);

  const needleX = lerp(612, 575, needleIn);
  // gate shutter height (closes from both sides)
  const shutter = 26 * gateClose;
  // brain calm: colour blends red → cyan as the gate blocks pain
  const calm = Math.max(gateClose, blocked);
  const brain = `color-mix(in srgb, var(--current) ${Math.round(calm * 100)}%, var(--pulse))`;

  const phase =
    blocked > 0.5
      ? "Sharp-pain signal: blocked at the gate"
      : gateClose > 0.15
      ? "Dorsal-horn gate: closing"
      : tensOn > 0.15
      ? "TENS field: engaged on large Aβ fibers"
      : "Nociceptor: firing toward the dorsal horn";

  return (
    <section className="scrolly" ref={ref} style={{ height: "420vh" }}>
      <div className="scrolly__sticky">
        <div className="wrap ms-mech">
          <div className="ms-mech__copy">
            <span className="marker marker--current">Mechanism · gate control</span>
            <h2 className="h2">Gate the pain.</h2>
            <p className="body" style={{ marginTop: "1.25rem" }}>
              A tuned TENS field recruits large-diameter sensory fibers to close
              the dorsal-horn gate (the body&rsquo;s own volume knob on sharp
              pain) before the nociceptive signal arrives.
            </p>
            <div className="ms-hud">
              <span className="ms-hud__dot" style={{ background: brain }} />
              {phase}
            </div>
          </div>

          <div className="ms-mech__art">
            <svg viewBox="0 0 640 400" className="schematic" role="img"
              aria-label="Gate control theory of pain">
              {/* brain / CNS */}
              <circle cx="96" cy="92" r="40" fill="#0a0d1c" stroke="var(--line-strong)" strokeWidth="1.4" />
              <path d="M78 92c0-12 36-12 36 0M86 78c6 8 18 8 24 0M86 106c6-8 18-8 24 0"
                stroke={brain} strokeWidth="1.6" fill="none" opacity="0.8" />
              <text x="96" y="150" textAnchor="middle" className="sch-cap">CNS</text>

              {/* skin surface + needle (right) */}
              <line x1="600" y1="40" x2="600" y2="360" stroke="var(--line-strong)" strokeWidth="1.4" />
              <text x="612" y="210" className="sch-cap" transform="rotate(90 612 210)">SKIN</text>
              {/* TENS electrode pad */}
              <rect x="582" y="120" width="30" height="46" rx="4"
                fill="none" stroke="var(--current)" strokeWidth="1.6"
                opacity={lerp(0.3, 1, tensOn)} />
              <text x="560" y="112" className="sch-cap" fill="var(--current)" textAnchor="end">TENS</text>
              {/* needle */}
              <g transform={`translate(${needleX} 300)`}>
                <line x1="0" y1="0" x2="40" y2="0" stroke="var(--mute)" strokeWidth="2" />
                <path d="M0 0l8 -4v8z" fill="var(--pulse)" />
              </g>

              {/* dorsal horn station */}
              <rect x="232" y="150" width="96" height="150" rx="14"
                fill="#0a0d1c" stroke="var(--line-strong)" strokeWidth="1.4" />
              <text x="280" y="322" textAnchor="middle" className="sch-cap">DORSAL HORN</text>

              {/* Aβ fiber (touch / TENS) — cyan, enters high */}
              <path id="ab" d="M598 143H328" stroke="var(--line-strong)" strokeWidth="2" fill="none" />
              <path d="M598 143H328" className="flow" stroke="var(--current)" strokeWidth="2.4"
                fill="none" opacity={lerp(0.15, 1, tensOn)} />
              {/* discrete action potentials racing the Aβ fiber to the gate */}
              <g opacity={tensOn}>
                {[0, 0.5, 1].map((d) => (
                  <circle key={d} className="gate-spike gate-spike--ab" cx="598" cy="143" r="3.2"
                    fill="var(--current)" style={{ animationDelay: `${d}s` }} />
                ))}
              </g>
              {/* branch to inhibitory interneuron */}
              <path d="M360 143c-20 0-30 30-40 48" stroke="var(--current)" strokeWidth="1.4"
                fill="none" opacity={lerp(0.1, 0.9, tensOn)} />
              <circle cx="318" cy="196" r="7" fill="none" stroke="var(--current)" strokeWidth="1.6"
                opacity={lerp(0.2, 1, tensOn)}
                style={{ filter: tensOn > 0.6 ? "drop-shadow(0 0 6px var(--current))" : "none" }} />
              <text x="300" y="186" textAnchor="end" className="sch-cap" fill="var(--current)"
                opacity={tensOn}>−</text>

              {/* nociceptor fiber (pain) — red, enters low */}
              <path d="M598 258H328" stroke="var(--line-strong)" strokeWidth="2" fill="none" />
              <path d="M598 258H328" className="flow" stroke="var(--pulse)" strokeWidth="2.4"
                fill="none" opacity={blocked > 0.5 ? 0.12 : lerp(0.3, 1, needleIn)} />
              {/* sharp-pain spikes travelling toward the gate — snuffed once the
                  gate closes (they pile up and stop at the shutter) */}
              <g opacity={blocked > 0.5 ? 0.15 : needleIn}>
                {[0, 0.45, 0.9].map((d) => (
                  <circle key={d} className="gate-spike gate-spike--noc" cx="598" cy="258" r="3.4"
                    fill="var(--pulse)" style={{ animationDelay: `${d}s` }} />
                ))}
              </g>
              {blocked > 0.4 && (
                <g transform="translate(340 258)" opacity={blocked}>
                  <line x1="-7" y1="-7" x2="7" y2="7" stroke="var(--pulse)" strokeWidth="2.2" />
                  <line x1="-7" y1="7" x2="7" y2="-7" stroke="var(--pulse)" strokeWidth="2.2" />
                </g>
              )}

              {/* the gate shutter inside the dorsal horn, over the nociceptor line */}
              <g>
                <rect x="268" y={258 - shutter} width="24" height={shutter} fill="var(--current)" opacity="0.85" />
                <rect x="268" y={258} width="24" height={shutter} fill="var(--current)" opacity="0.85" />
                <line x1="268" y1="258" x2="292" y2="258" stroke="var(--line)" strokeWidth="1" />
              </g>

              {/* ascending tract to brain — carries pain only while gate open */}
              <path d="M250 180C180 150 150 120 120 112" stroke="var(--line-strong)" strokeWidth="2" fill="none" />
              <path d="M250 180C180 150 150 120 120 112" className="flow" strokeWidth="2.4" fill="none"
                stroke={blocked > 0.5 ? "var(--current)" : "var(--pulse)"}
                opacity={blocked > 0.5 ? 0.3 : lerp(0.2, 0.9, needleIn)} />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
