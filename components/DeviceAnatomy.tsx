"use client";

import { useScrollProgress } from "./useScrollProgress";
import SleeveArm from "./SleeveArm";

const SPECS = [
  {
    k: "fabric",
    label: "Flexible electrode fabric",
    body: "A conformable TENS field that recruits large-diameter sensory fibers across the whole site.",
    color: "var(--current)",
  },
  {
    k: "piezo",
    label: "Piezo actuator array",
    body: "Low-latency actuators paint pressure, movement, and fine texture at a spatial resolution a motor can't reach.",
    color: "var(--texture)",
  },
  {
    k: "clock",
    label: "On-device shared clock",
    body: "A single controller fires both channels in lockstep, under a sub-5-millisecond sync budget.",
    color: "#ffffff",
  },
  {
    k: "ceiling",
    label: "Profile-matched current ceiling",
    body: "A pediatric and adult safety envelope, enforced in hardware, not a software setting.",
    color: "var(--current)",
  },
  {
    k: "estop",
    label: "Voice-triggered emergency stop",
    body: "A spoken command cuts both channels instantly. The language hospitals already speak.",
    color: "var(--pulse)",
  },
] as const;

export default function DeviceAnatomy() {
  const { ref, p } = useScrollProgress<HTMLDivElement>();
  const idx = Math.min(SPECS.length - 1, Math.floor(p * SPECS.length));
  const act = SPECS[idx].k;
  const on = (k: string) => (act === k ? 1 : 0.28);

  return (
    <section className="scrolly" ref={ref} style={{ height: "480vh" }} id="device">
      <div className="scrolly__sticky">
        <div className="wrap ms-device">
          {/* ---- 3D forearm + sleeve ---- */}
          <div className="ms-device__art">
            <svg viewBox="0 0 640 480" className="schematic device-arm" role="img"
              aria-label="DreamSleeve on a forearm">
              <SleeveArm uid="dev" fabric={on("fabric")} piezo={on("piezo")} clock={on("clock")} emit={on("fabric")} />

              {/* cross-section lens */}
              <line x1="332" y1="196" x2="470" y2="118" stroke="var(--line-strong)" strokeWidth="1" />
              <line x1="372" y1="200" x2="556" y2="150" stroke="var(--line-strong)" strokeWidth="1" />
              <circle cx="512" cy="108" r="74" fill="#070a16" stroke="var(--line-strong)" strokeWidth="1.4" />
              <clipPath id="lensc-dev"><circle cx="512" cy="108" r="72" /></clipPath>
              <g clipPath="url(#lensc-dev)">
                <rect x="438" y="40" width="148" height="22" fill="#11152e" opacity={on("clock")} />
                <rect x="438" y="62" width="148" height="20" fill="var(--current)" opacity={act === "fabric" ? 0.5 : 0.16} style={{ transition: "opacity .4s" }} />
                <rect x="438" y="82" width="148" height="16" fill="var(--texture)" opacity={act === "piezo" ? 0.5 : 0.16} style={{ transition: "opacity .4s" }} />
                <rect x="438" y="98" width="148" height="62" fill="url(#skin-dev)" />
                <path d="M438 112c16 6 26-6 42 0s26 6 42 0 26-6 32 0" stroke="#2c1d18" strokeWidth="1.2" fill="none" opacity="0.5" />
              </g>
              <text x="512" y="150" textAnchor="middle" className="sch-cap">SKIN · FABRIC · PIEZO</text>

              {/* current-ceiling gauge */}
              <g opacity={on("ceiling")} style={{ transition: "opacity .4s" }} transform="translate(40 402)">
                <rect x="0" y="0" width="156" height="56" rx="9" fill="#0a0d1c" stroke="var(--line-strong)" strokeWidth="1" />
                <text x="14" y="21" className="sch-cap">CEILING</text>
                <rect x="14" y="31" width="128" height="9" rx="4.5" fill="var(--line-strong)" />
                <rect x="14" y="31" width="88" height="9" rx="4.5" fill="var(--current)" />
                <line x1="108" y1="25" x2="108" y2="46" stroke="var(--pulse)" strokeWidth="2" />
                <text x="142" y="21" className="sch-cap" fill="var(--pulse)" textAnchor="end">CAP</text>
              </g>

              {/* voice e-stop */}
              <g opacity={on("estop")} style={{ transition: "opacity .4s" }} transform="translate(452 402)">
                <rect x="0" y="0" width="148" height="56" rx="9" fill="#0a0d1c" stroke="var(--line-strong)" strokeWidth="1" />
                <rect x="20" y="15" width="12" height="22" rx="6" fill="none" stroke="var(--pulse)" strokeWidth="1.6" />
                <path d="M16 29a10 10 0 0 0 20 0M26 39v6" stroke="var(--pulse)" strokeWidth="1.6" fill="none" strokeLinecap="round" />
                <text x="48" y="27" className="sch-cap">VOICE</text>
                <text x="48" y="41" className="sch-cap">E-STOP</text>
              </g>
            </svg>
          </div>

          {/* ---- spec list ---- */}
          <div className="ms-device__copy">
            <span className="marker marker--current">The device</span>
            <h2 className="h2">One sleeve. Two channels. A shared clock.</h2>
            <p className="body">
              DreamSleeve is a band of flexible electrode fabric and a
              low-latency piezo array, driven by an on-device controller that
              fires both channels inside a sub-5-millisecond budget.
            </p>
            <ol className="ms-specs">
              {SPECS.map((s, i) => (
                <li
                  key={s.k}
                  className={`ms-spec${i === idx ? " is-active" : ""}`}
                  style={{ ["--c" as string]: s.color }}
                >
                  <span className="ms-spec__i">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{s.label}</h3>
                    <p>{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
