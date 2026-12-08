"use client";

export default function ReplayIntro() {
  return (
    <button
      className="footer__replay"
      onClick={() => window.dispatchEvent(new Event("ds-replay-intro"))}
    >
      Replay intro
    </button>
  );
}
