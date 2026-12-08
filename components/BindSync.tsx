"use client";

import { useEffect, useRef } from "react";
import ConvergeScope from "./ConvergeScope";
import { useScrollProgress, seg } from "./useScrollProgress";

export default function BindSync() {
  const { ref, p } = useScrollProgress<HTMLDivElement>();
  const progressRef = useRef(0);
  // lock completes over the middle of the scroll span, holds locked after
  const locked = seg(p, 0.15, 0.6);
  progressRef.current = locked;

  useEffect(() => {
    progressRef.current = locked;
  }, [locked]);

  return (
    <section className="scrolly" ref={ref} style={{ height: "280vh" }}>
      <div className="scrolly__sticky">
        <div className="wrap ms-bind">
          <span className="marker marker--current">Mechanism · visuo-haptic synchrony</span>
          <h2 className="h2">Bind them in time.</h2>
          <p className="body" style={{ margin: "1.25rem auto 2.5rem" }}>
            A shared clock fires both channels in visuo-haptic synchrony. When
            sight, current, and texture agree within milliseconds, the brain
            commits to the illusion: embodiment.
          </p>

          <div className="ms-bind__scope">
            <ConvergeScope progressRef={progressRef} />
            <div className="ms-bind__hud">
              <span className="wt-key wt-key--current"><i /> current · TENS</span>
              <span className="wt-key wt-key--texture"><i /> texture · piezo</span>
              <span className="ms-bind__lock" style={{ opacity: locked > 0.9 ? 1 : 0.3 }}>
                Δt ≤ 4 ms · {locked > 0.9 ? "LOCKED" : "acquiring…"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
