"use client";

import { useState } from "react";

const DECK_EMAIL = "daniel@fishman.org"; // where deck requests are sent

export default function DeckRequest() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent("Investor deck request — DreamSleeve");
    const body = encodeURIComponent(
      `I'd like the DreamSleeve investor deck.\n\nContact: ${email}\n`
    );
    window.location.href = `mailto:${DECK_EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="invest" className="section cta">
      <div className="wrap cta__inner">
        <span className="marker marker--current">For investors</span>
        <h2 className="h2">Request the investor deck.</h2>
        <p className="lede">
          The first platform closing the visuo-haptic loop: one device across a
          lifetime of injections. See the science, the moat, and the roadmap.
        </p>

        <form className="cta__form" onSubmit={submit}>
          <input
            className="cta__input"
            type="email"
            required
            placeholder="you@fund.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Your email"
          />
          <button className="btn btn--primary" type="submit">
            <span className="btn__dot" />
            Request the deck
          </button>
        </form>

        {sent ? (
          <p className="cta__note" role="status">
            Opening your email client. Send the message to reach us.
          </p>
        ) : (
          <p className="cta__fine">
            We&rsquo;ll reply with the deck and a short intro. No list, no spam.
          </p>
        )}
      </div>
    </section>
  );
}
