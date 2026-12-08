import Link from "next/link";
import Nav from "@/components/Nav";
import Intro from "@/components/Intro";
import ReplayIntro from "@/components/ReplayIntro";
import DeckRequest from "@/components/DeckRequest";
import ChannelConverge from "@/components/ChannelConverge";
import SignalScope from "@/components/SignalScope";
import DeviceAnatomy from "@/components/DeviceAnatomy";
import GateMechanism from "@/components/GateMechanism";
import TextureMechanism from "@/components/TextureMechanism";
import BindSync from "@/components/BindSync";
import { Glyph } from "@/components/icons";

const APPLICATIONS = [
  ["GLP-1 weekly pen", "Adult self-injection"],
  ["Insulin", "Type 1 Diabetes, daily"],
  ["Routine immunizations", "Pediatric & adult"],
  ["IV starts", "Inpatient & ED"],
  ["Blood draws", "Labs & donation"],
  ["Wound care", "Dressing & debridement"],
];

export default function Home() {
  return (
    <>
      <Intro />
      <Nav />

      {/* ============================== HERO ============================== */}
      <section id="top" className="hero">
        <div className="wrap hero__grid">
          <div>
            <h1 className="hero__title">Synchronized dual-haptic embodiment.</h1>
            <p className="hero__lede lede">
              Every rival soothes with one trick: a buzz, a cartoon, a trickle
              of current. DreamSleeve fuses neurostimulation and piezo-haptic
              texture into a single signal the nervous system can&rsquo;t tell
              from reality, gating the pain before the needle lands, from a
              child&rsquo;s first vaccine to an adult&rsquo;s weekly GLP-1 pen.
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#device">
                <span className="btn__dot" />
                See how it works
              </a>
              <a className="btn btn--ghost" href="#science">
                The science
              </a>
            </div>
          </div>

          <SignalScope />

          <a className="hero__scroll" href="#device">
            <span />
            scroll
          </a>
        </div>
      </section>

      {/* ============================= DEVICE ============================= */}
      <DeviceAnatomy />

      {/* ====================== SCIENCE (intro) ========================== */}
      <section id="science" className="section section--tight">
        <div className="wrap sci-grid">
          <div className="section__head" style={{ marginBottom: 0 }}>
            <span className="marker marker--current">Channel A + B</span>
            <h2 className="h2">Two signals. One nervous system. No gap.</h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              The objective: mitigate procedure-related needle distress, acute
              procedural anxiety, and somatic muscle guarding across routine
              pediatric immunizations and adult self-injections alike, including
              GLP-1 regimens and insulin for Type 1 Diabetes. DreamSleeve runs
              two physiologic channels in lockstep under a sub-5-millisecond sync
              budget, turning a passive medical encounter into an active,
              embodied experience.
            </p>
          </div>
          <ChannelConverge />
        </div>
      </section>

      {/* ===================== MECHANISM SCROLLYTELLING ================== */}
      <GateMechanism />
      <TextureMechanism />
      <BindSync />

      {/* ============================ SESSION ============================ */}
      <section id="session" className="section">
        <div className="wrap">
          <div className="session">
            <div className="session__title">The clinical session</div>
            <ol className="steps">
              <li className="step">
                <span className="step__n">01</span>
                <span className="step__label">Fitting &amp; Calibration</span>
                <span className="step__bar" />
              </li>
              <li className="step">
                <span className="step__n">02</span>
                <span className="step__label">
                  Antiseptic Prep &amp; Shield Charge
                </span>
                <span className="step__bar" />
              </li>
              <li className="step">
                <span className="step__n">03</span>
                <span className="step__label">
                  Shield Strike &amp; Injection Window
                </span>
                <span className="step__bar" />
              </li>
              <li className="step">
                <span className="step__n">04</span>
                <span className="step__label">Victory Cascade</span>
                <span className="step__bar" />
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* ========================= APPLICATIONS ========================= */}
      <section id="applications" className="section">
        <div className="wrap">
          <div className="section__head">
            <span className="marker marker--texture">Across the care continuum</span>
            <h2 className="h2">One platform, a lifetime of injections.</h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              A toddler&rsquo;s vaccines, an adult&rsquo;s weekly GLP-1 pen, daily
              insulin for Type 1 Diabetes, IV starts, blood draws, wound care:
              every recurring needle is an addressable session.
            </p>
          </div>

          <div className="apps">
            {APPLICATIONS.map(([t, s]) => (
              <div key={t} className="app">
                <h3>{t}</h3>
                <span>{s}</span>
              </div>
            ))}
          </div>

          <div className="adapt">
            <div>
              <h3 className="adapt__h">Engagement that scales to the patient</h3>
              <p className="body">
                For adults, a calm, guided session. For children, the control
                app&rsquo;s Game Selector reads age and reframes the procedure as
                an age-appropriate challenge (defeating the pathogen the vaccine
                protects against) without changing the clinical protocol
                underneath.
              </p>
            </div>
            <p className="adapt__note">
              Themed, age-scaled encounters ship per immunization. Titles
              illustrative.
            </p>
          </div>
        </div>
      </section>

      {/* ============================= MARKET ============================= */}
      <section id="market" className="section">
        <div className="wrap">
          <div className="section__head">
            <span className="marker marker--current">The wedge</span>
            <h2 className="h2">Why this wins, and why now</h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              The enabling pieces (low-latency piezo arrays, flexible electrode
              fabric, and on-device sync) only recently got small, cheap, and
              safe enough to wear on a child&rsquo;s arm. DreamSleeve is the first
              to put them under one clock.
            </p>
          </div>

          <div className="moats">
            <article className="moat">
              <span className="moat__mark">wedge</span>
              <h3>The category of one</h3>
              <p>
                Buzzers, distractors, and TENS units each own a corner.
                DreamSleeve is the only platform closing the visuo-haptic loop: a
                defensible wedge, not a feature race.
              </p>
            </article>
            <article className="moat">
              <span className="moat__mark">trust</span>
              <h3>Built-in safety story</h3>
              <p>
                A profile-matched current ceiling (pediatric and adult) plus a
                voice-triggered emergency stop are core architecture, not add-ons:
                the language regulators and hospitals already speak.
              </p>
            </article>
            <article className="moat">
              <span className="moat__mark">market</span>
              <h3>One platform, a lifetime of injections</h3>
              <p>
                A toddler&rsquo;s vaccines, an adult&rsquo;s weekly GLP-1 pen,
                daily insulin for Type 1 Diabetes, IV starts, blood draws, wound
                care: every recurring needle is an addressable session.
              </p>
            </article>
          </div>

          <div className="stats">
            <div className="stat">
              <div className="stat__n">16B</div>
              <div className="stat__label">
                Injections given worldwide / yr <i className="stat__src">WHO</i>
              </div>
            </div>
            <div className="stat">
              <div className="stat__n">1 in 10</div>
              <div className="stat__label">
                US adults now use a GLP-1 <i className="stat__src">CDC, 2025</i>
              </div>
            </div>
            <div className="stat">
              <div className="stat__n">1 in 4</div>
              <div className="stat__label">
                Young adults fear needles{" "}
                <i className="stat__src">meta-analysis, 2019</i>
              </div>
            </div>
            <div className="stat">
              <div className="stat__n">4 ms</div>
              <div className="stat__label">Visuo-haptic sync budget</div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ INVEST CTA ========================= */}
      <DeckRequest />

      {/* ============================= FOOTER ============================ */}
      <footer className="footer">
        <div className="wrap">
          <div className="footer__top">
            <a className="footer__brand" href="#top">
              <Glyph style={{ width: "1.6rem", height: "1.6rem" }} />
              DreamSleeve
            </a>
            <nav className="footer__links" aria-label="Footer">
              <a href="#device">Device</a>
              <a href="#science">Science</a>
              <a href="#applications">Applications</a>
              <a href="#market">Market</a>
              <a href="#invest">Investors</a>
              <ReplayIntro />
            </nav>
          </div>
          <p className="footer__legal">
            DreamSleeve is positioned as a General Wellness product under FDA
            policy for comfort, relaxation, and sensory soothing; it is not a
            cleared or approved medical device and makes no diagnostic or
            treatment claims. © 2026 DreamSleeve.
          </p>
          <div className="footer__legalnav">
            <Link href="/privacy">Privacy Policy</Link>
            <span aria-hidden="true">·</span>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
