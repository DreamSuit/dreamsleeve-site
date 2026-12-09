import Link from "next/link";
import Nav from "@/components/Nav";
import Intro from "@/components/Intro";
import ReplayIntro from "@/components/ReplayIntro";
import SectionKeys from "@/components/SectionKeys";
import ChannelConverge from "@/components/ChannelConverge";
import SignalScope from "@/components/SignalScope";
import DeviceAnatomy from "@/components/DeviceAnatomy";
import GateMechanism from "@/components/GateMechanism";
import TextureMechanism from "@/components/TextureMechanism";
import BindSync from "@/components/BindSync";
import ClinicalSession from "@/components/ClinicalSession";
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
      <SectionKeys />

      {/* ============================== HERO ============================== */}
      <section id="top" className="hero">
        <div className="wrap hero__grid">
          <div>
            <h1 className="hero__title">Power Up Your Protection</h1>
            <p className="hero__lede lede">
              The DreamSleeve Pediatric Procedural Comfort System is a
              dual-haptic wearable device that merges clinical neurostimulation
              with interactive play to eliminate needle anxiety, prevent muscle
              guarding, and empower patients to take control of their health and
              wellness.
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
          <div className="sci-grid__head section__head" style={{ marginBottom: 0 }}>
            <span className="marker marker--current">Channel A + B</span>
            <h2 className="h2">
              Neurobiology Over Distraction: How Dual-Layer Somatosensory Gating
              Closes the Door on Pain.
            </h2>
          </div>
          <div className="sci-grid__figure">
            <ChannelConverge />
          </div>
          <div className="sci-grid__body">
            <p className="lede">
              Traditional medical toys and buzzing gadgets rely purely on
              superficial distraction. But when a patient tenses in anticipation
              of a needle, their clenched muscles create resistance, tissue
              micro-tearing, and prolonged post-procedure trauma. The DreamSleeve
              solves the biological root cause leveraging Melzack and Wall&rsquo;s
              Gate Control Theory of Pain by using embedded TENS arrays across the
              deltoid, biceps, and triceps that deliver gentle micro-currents to
              high-density A large-fiber nerves, flooding the somatosensory cortex
              with pleasant, organized tactile signals. This effectively slams
              shut the presynaptic neural gates in the dorsal horn of the spinal
              cord, blocking slow, sharp C fiber pain signals from ever reaching
              conscious awareness. At the same time, auxiliary piezoelectric
              surface actuators fire high-frequency mechanical transients creating
              a buzzing, crackling sensation on the skin that provides a 1-to-1
              physical analog to the energy shield charging on screen. Bony
              landmark alignment and failsafe architecture ensures the currents
              are delivered safely and can be stopped quickly.
            </p>
          </div>
        </div>
      </section>

      {/* ===================== MECHANISM SCROLLYTELLING ================== */}
      <GateMechanism />
      <TextureMechanism />
      <BindSync />

      {/* ============================ SESSION ============================ */}
      <section id="session" className="section">
        <div className="wrap">
          <ClinicalSession />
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
            <h2 className="h2">
              Unlocking Scalable Healthcare Delivery &amp; Transforming Clinic
              Economics
            </h2>
            <p className="lede" style={{ marginTop: "1.25rem" }}>
              Starting as an immediate solution for pediatric vaccine hesitancy,
              the DreamSleeve expands into a multi-segment platform across
              outpatient clinics, procedure-based hospital wards, community
              retail pharmacies, and adult chronic self-injection markets.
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
              <div className="stat__n">1 in 2</div>
              <div className="stat__label">
                Children fear needles{" "}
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
              <ReplayIntro />
            </nav>
          </div>
          <ul className="footer__status">
            <li>Applying for NIH SBIR grant</li>
            <li>Planning Clinical Pilots at Leading Outpatient Practices</li>
          </ul>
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
