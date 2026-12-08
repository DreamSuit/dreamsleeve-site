"use client";

import { useEffect, useRef, useState } from "react";
import ConvergeScope from "./ConvergeScope";
import IntroLanding from "./IntroLanding";
import IntroGate from "./IntroGate";
import IntroTexture from "./IntroTexture";
import IntroBind from "./IntroBind";
import IntroGame from "./IntroGame";
import { Glyph } from "./icons";

/* Timeline aligned to the voiceover (ElevenLabs — Lauren). */
type Scene = { id: string; start: number };
const SCENES: Scene[] = [
  { id: "intro", start: 0 },
  { id: "problem", start: 7.8 },
  { id: "converge", start: 17.2 },
  { id: "gate", start: 30.7 },
  { id: "texture", start: 40.4 },
  { id: "bind", start: 52.1 },
  { id: "game", start: 63.3 },
  { id: "flywheel", start: 74.9 },
  { id: "market", start: 86.6 },
  { id: "close", start: 96.6 },
];
const AUDIO_END = 96.6; // narration ends here; close plays as a short outro
const TOTAL = 101.1;
const AUDIO_SRC = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/walkthrough-vo.mp3`;
const CONV_IN = 17.2;
const CONV_OUT = 30.1;
const SEEN_KEY = "ds-intro-seen";

type Cap = { t: number; text: string };
const CAPTIONS: Cap[] = [
  { t: 0.0, text: "Meet DreamSleeve." },
  { t: 1.7, text: "A wearable that changes what a needle feels like — before it ever touches the skin." },
  { t: 7.8, text: "Every other comfort tool leans on a single trick. A buzz. A cartoon. A little current." },
  { t: 14.3, text: "The nervous system sees right through it." },
  { t: 17.2, text: "DreamSleeve runs two signals at once — a gentle electrical current, and fine piezo texture." },
  { t: 24.1, text: "Watch them lock together under a single clock… until the brain can't tell the blend from reality." },
  { t: 30.7, text: "First, it gates the pain." },
  { t: 32.8, text: "The current wakes your large sensory nerves and quietly closes the gate on sharp pain — before the signal can even arrive." },
  { t: 40.4, text: "Then it renders texture." },
  { t: 42.6, text: "Layered piezo actuators paint pressure and movement onto the skin —" },
  { t: 47.0, text: "a real, felt surface, at a resolution a buzzer could never reach." },
  { t: 52.1, text: "And it binds them in time." },
  { t: 54.5, text: "Sight, current, and texture agree within four milliseconds — and the body commits to the illusion." },
  { t: 61.3, text: "That's embodiment." },
  { t: 63.3, text: "For kids, every session becomes a game." },
  { t: 66.1, text: "The vaccine's own pathogen shows up as the boss — Flu-Zilla, Corona Crusher — and the shot becomes the winning strike, landed right across the injection window." },
  { t: 74.9, text: "They practice the game free at home." },
  { t: 77.0, text: "Then they log into the same account at the clinic for the real boss fight." },
  { t: 81.2, text: "A steady hold scores… and climbs the leaderboard, locally and worldwide." },
  { t: 86.6, text: "Sixteen billion injections a year." },
  { t: 89.3, text: "One in four young adults have a fear of needles." },
  { t: 92.2, text: "DreamSleeve turns every one of them into a session worth coming back for." },
  { t: 96.6, text: "" },
];

const clamp01 = (n: number) => Math.min(Math.max(n, 0), 1);
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const sceneEnd = (i: number) => (i + 1 < SCENES.length ? SCENES[i + 1].start : TOTAL);
const fmt = (s: number) => `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, "0")}`;

export default function Intro() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [closing, setClosing] = useState(false);
  const [t, setT] = useState(0);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(false);
  const [captions, setCaptions] = useState(true);

  const audioRef = useRef<HTMLAudioElement>(null);
  const rafRef = useRef(0);
  const tRef = useRef(0);
  const baseTRef = useRef(0);
  const baseNowRef = useRef(0);
  const audioPlayingRef = useRef(false); // audio actually playing → it is the clock
  const lastSetRef = useRef(-1);
  const progressRef = useRef(0);

  // decide whether to show (first visit this session)
  useEffect(() => {
    setMounted(true);
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    if (!seen) {
      setVisible(true);
      window.scrollTo(0, 0);
      document.body.style.overflow = "hidden";
    } else {
      // Pre-paint cover was never added when seen, but clear it defensively.
      document.documentElement.classList.remove("intro-pending");
    }
    const onReplay = () => {
      // Dispatched synchronously from a click (the "See how it works" CTA),
      // so we can start playback straight away — no second "Begin" gesture.
      audioPlayingRef.current = false;
      setClosing(false);
      setStarted(true);
      setMuted(false);
      setT(0);
      tRef.current = 0;
      baseTRef.current = 0;
      baseNowRef.current = performance.now();
      lastSetRef.current = -1;
      progressRef.current = 0;
      setVisible(true);
      window.scrollTo(0, 0);
      document.body.style.overflow = "hidden";
      const a = audioRef.current;
      if (a) {
        a.muted = false;
        a.currentTime = 0;
        a.play().then(
          () => { audioPlayingRef.current = true; },
          () => { audioPlayingRef.current = false; }, // fall back to internal clock
        );
      }
      stopLoop();
      rafRef.current = requestAnimationFrame(loop);
    };
    window.addEventListener("ds-replay-intro", onReplay);
    return () => window.removeEventListener("ds-replay-intro", onReplay);
  }, []);

  // when the narration ends, hand the clock to the internal timer so the
  // silent close/outro can still run out to TOTAL
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    const onEnded = () => {
      audioPlayingRef.current = false;
      baseTRef.current = Math.max(tRef.current, AUDIO_END);
      baseNowRef.current = performance.now();
    };
    a.addEventListener("ended", onEnded);
    return () => a.removeEventListener("ended", onEnded);
  }, [visible]);

  const stopLoop = () => cancelAnimationFrame(rafRef.current);

  const loop = () => {
    let now: number;
    if (audioPlayingRef.current && audioRef.current) now = audioRef.current.currentTime;
    else now = baseTRef.current + (performance.now() - baseNowRef.current) / 1000;
    if (now >= TOTAL) {
      tRef.current = TOTAL;
      progressRef.current = 1;
      setT(TOTAL);
      if (audioRef.current) audioRef.current.pause();
      dismiss();
      return;
    }
    tRef.current = now;
    progressRef.current = clamp01((now - CONV_IN) / (CONV_OUT - CONV_IN));
    if (Math.abs(now - lastSetRef.current) > 0.05) {
      lastSetRef.current = now;
      setT(now);
    }
    rafRef.current = requestAnimationFrame(loop);
  };

  // Begin — a real user gesture, so video + audio both start with sound
  const begin = async () => {
    setStarted(true);
    tRef.current = 0;
    baseTRef.current = 0;
    baseNowRef.current = performance.now();
    const a = audioRef.current;
    if (a) {
      a.muted = false;
      a.currentTime = 0;
      try {
        await a.play();
        audioPlayingRef.current = true;
      } catch {
        audioPlayingRef.current = false; // fall back to internal clock
      }
    }
    stopLoop();
    rafRef.current = requestAnimationFrame(loop);
  };

  const dismiss = () => {
    stopLoop();
    if (audioRef.current) audioRef.current.pause();
    setClosing(true);
    document.body.style.overflow = "";
    document.documentElement.classList.remove("intro-pending");
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    window.setTimeout(() => setVisible(false), 700);
  };

  const toggleMute = () => {
    setMuted((m) => {
      if (audioRef.current) audioRef.current.muted = !m;
      return !m;
    });
  };

  useEffect(() => () => {
    stopLoop();
    document.body.style.overflow = "";
  }, []);

  if (!mounted) return null;

  const activeIndex = (() => {
    let idx = 0;
    for (let i = 0; i < SCENES.length; i++) if (t >= SCENES[i].start) idx = i;
    return idx;
  })();
  const active = SCENES[activeIndex];
  const localP = clamp01((t - active.start) / (sceneEnd(activeIndex) - active.start));
  const ep = ease(localP);
  const gateP = active.id === "gate" ? localP : 0;
  const textureP = active.id === "texture" ? localP : 0;
  const bindP = active.id === "bind" ? localP : 0;
  const gameP = active.id === "game" ? localP : 0;
  const on = (id: string) => (active.id === id ? "true" : "false");
  let activeCaption = "";
  for (const c of CAPTIONS) if (t >= c.t) activeCaption = c.text;

  return (
    <>
      {/* Stays mounted across visible/hidden so a replay click can call
          play() within its own user gesture (no second "Begin" needed). */}
      <audio ref={audioRef} src={AUDIO_SRC} preload="auto" playsInline />

      {visible && (
      <div className={`wt intro${closing ? " is-closing" : ""}`} role="dialog" aria-label="Intro">
      <div className="wt__stage">
        {/* 1 · INTRO */}
        <section className="vscene vscene--center" data-active={on("intro")}>
          <div className="wt-intro rise">
            <Glyph className="wt-intro__glyph" />
            <h1 className="wt-intro__word">DreamSleeve</h1>
            <p className="wt-intro__sub rise rise--d1">Two signals, one nervous system.</p>
          </div>
        </section>

        {/* 2 · PROBLEM */}
        <section className="vscene vscene--center" data-active={on("problem")}>
          <div className="wt-problem">
            <h2 className="wt-h rise">Every rival soothes with one trick.</h2>
            <div className="wt-tricks">
              {["A buzz", "A cartoon", "A trickle of current"].map((x, i) => (
                <div key={x} className={`wt-trick rise rise--d${i + 1}`}>
                  <span className="wt-trick__x" />
                  {x}
                </div>
              ))}
            </div>
            <p className="wt-sub rise rise--d3">The nervous system sees through all of them.</p>
          </div>
        </section>

        {/* 3 · CONVERGE */}
        <section className="vscene vscene--center" data-active={on("converge")}>
          <div className="wt-converge">
            <div className="wt-scope">
              <ConvergeScope progressRef={progressRef} />
              <div className="wt-scope__hud">
                <span className="wt-key wt-key--current"><i /> current · TENS</span>
                <span className="wt-key wt-key--texture"><i /> texture · piezo</span>
                <span className="wt-key wt-key--lock" style={{ opacity: localP > 0.92 ? 1 : 0.3 }}>
                  <i /> {localP > 0.92 ? "SYNC · LOCKED" : "acquiring…"}
                </span>
              </div>
            </div>
            <h2 className="wt-h wt-h--under">
              Two signals, fused into one the body can&rsquo;t tell from reality.
            </h2>
          </div>
        </section>

        {/* 4 · GATE */}
        <section className="vscene vscene--center" data-active={on("gate")}>
          <div className="wt-feature">
            <div className="wt-scene-art"><IntroGate p={gateP} /></div>
            <div className="wt-feature__copy">
              <span className="wt-eyebrow wt-eyebrow--current">Channel A · current</span>
              <h2 className="wt-h">Gate the pain.</h2>
              <p className="wt-sub">
                A tuned TENS field recruits large sensory fibers and closes the
                dorsal-horn gate — the body&rsquo;s own volume knob on sharp
                pain — before the signal can arrive.
              </p>
            </div>
          </div>
        </section>

        {/* 5 · TEXTURE */}
        <section className="vscene vscene--center" data-active={on("texture")}>
          <div className="wt-feature wt-feature--rev">
            <div className="wt-scene-art"><IntroTexture p={textureP} /></div>
            <div className="wt-feature__copy">
              <span className="wt-eyebrow wt-eyebrow--texture">Channel B · texture</span>
              <h2 className="wt-h">Render the texture.</h2>
              <p className="wt-sub">
                Layered piezo actuators paint pressure, movement, and fine
                texture onto the skin — a felt surface, not a buzz.
              </p>
            </div>
          </div>
        </section>

        {/* 6 · BIND */}
        <section className="vscene vscene--center" data-active={on("bind")}>
          <div className="wt-bind">
            <div className="wt-scene-art wt-scene-art--wide"><IntroBind p={bindP} /></div>
            <h2 className="wt-h">Bind them in time.</h2>
            <p className="wt-sub">
              When sight, current, and texture agree within milliseconds, the
              brain commits to the illusion. That&rsquo;s embodiment.
            </p>
          </div>
        </section>

        {/* 7 · GAME */}
        <section className="vscene vscene--center" data-active={on("game")}>
          <div className="wt-game">
            <div className="wt-scene-art"><IntroGame p={gameP} /></div>
            <div className="wt-feature__copy">
              <span className="wt-eyebrow wt-eyebrow--pulse">Player one</span>
              <h2 className="wt-h">Play the pathogen.</h2>
              <p className="wt-sub">
                For children, the vaccine&rsquo;s own pathogen becomes the boss —
                and the shot lands as the winning strike, across the injection
                window.
              </p>
            </div>
          </div>
        </section>

        {/* 8 · FLYWHEEL */}
        <section className="vscene vscene--center" data-active={on("flywheel")}>
          <div className="wt-flow-wrap">
            <h2 className="wt-h rise">A free app at home becomes the clinic&rsquo;s session.</h2>
            <div className="wt-flow">
              {[
                ["Practice at home", "Free app, same username, age-scaled theme."],
                ["Compete at the clinic", "Log in, unlock the device-linked session."],
                ["Earn the ranking", "A steady hold scores and climbs the board."],
              ].map(([h, p], i) => (
                <div key={h} className={`wt-flow__item rise rise--d${i + 1}`}>
                  <span className="wt-flow__n">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
            <div className="wt-board rise rise--d3">
              <div className="wt-board__row"><span>01</span><span>bravekai_09</span><span>48,920</span></div>
              <div className="wt-board__row wt-board__row--you"><span>03</span><span>you</span><span>45,880</span></div>
            </div>
          </div>
        </section>

        {/* 9 · MARKET */}
        <section className="vscene vscene--center" data-active={on("market")}>
          <div className="wt-market">
            <h2 className="wt-h rise">Why this wins, and why now.</h2>
            <div className="wt-stats">
              <div className="wt-stat">
                <span className="wt-stat__n">{Math.round(16 * ep)}B</span>
                <span className="wt-stat__l">injections / yr worldwide</span>
              </div>
              <div className="wt-stat">
                <span className="wt-stat__n">1 in 4</span>
                <span className="wt-stat__l">young adults fear needles</span>
              </div>
              <div className="wt-stat">
                <span className="wt-stat__n" style={{ color: "var(--current)" }}>{Math.round(4 * ep)} ms</span>
                <span className="wt-stat__l">visuo-haptic sync budget</span>
              </div>
            </div>
            <p className="wt-sub">
              A toddler&rsquo;s vaccines, a weekly GLP-1 pen, daily insulin, blood
              draws — every recurring needle is an addressable session.
            </p>
          </div>
        </section>

        {/* 10 · CLOSE */}
        <section className="vscene vscene--center" data-active={on("close")}>
          <div className="wt-close rise">
            <Glyph className="wt-intro__glyph" />
            <h1 className="wt-close__word">DreamSleeve</h1>
            <p className="wt-close__line">Two signals. One nervous system. No gap.</p>
            <button className="btn btn--primary wt-close__cta" onClick={dismiss}>
              Enter the site
            </button>
          </div>
        </section>

        <div className={`wt__tint wt__tint--${active.id}`} aria-hidden="true" />

        {captions && started && activeCaption && (
          <div className="wt__caption" aria-live="polite">{activeCaption}</div>
        )}

        {/* LANDING — looping animation + Begin (starts video + audio together) */}
        {!started && (
          <div className="landing">
            <IntroLanding />
            <div className="landing__inner">
              <span className="landing__brand"><Glyph /> DreamSleeve</span>
              <h1 className="landing__title">
                Two signals.<br />One nervous system.
              </h1>
              <button className="landing__begin" onClick={begin}>
                <span className="landing__begin-ring">
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                    <path d="M8 5v14l11-7z" fill="currentColor" />
                  </svg>
                </span>
                Begin
              </button>
            </div>
          </div>
        )}

        {/* chrome while the walkthrough plays */}
        {started && (
          <>
            <div className="intro-top">
              <span className="intro-brand"><Glyph /> DreamSleeve</span>
              <div className="intro-controls">
                <button className="wt__btn" onClick={toggleMute} aria-label={muted ? "Unmute" : "Mute"}>
                  {muted ? (
                    <svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 9v6h4l5 5V4L8 9H4zm15 3 3-3-1.5-1.5L17 10l-2.5-2.5L13 9l2.5 2.5L13 14l1.5 1.5L17 13l2.5 2.5L21 14z" fill="currentColor" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 9v6h4l5 5V4L8 9H4zm12 3a4 4 0 0 0-2.5-3.7v7.4A4 4 0 0 0 16 12z" fill="currentColor" /></svg>
                  )}
                </button>
                <button
                  className={`wt__btn wt__btn--text${captions ? " is-on" : ""}`}
                  onClick={() => setCaptions((c) => !c)}
                  aria-pressed={captions}
                  aria-label="Toggle captions"
                >CC</button>
                <button className="intro-skip" onClick={dismiss}>Skip intro →</button>
              </div>
            </div>
            <div className="intro-progress" aria-hidden="true">
              <span style={{ width: `${(t / TOTAL) * 100}%` }} />
            </div>
          </>
        )}
      </div>
    </div>
      )}
    </>
  );
}
