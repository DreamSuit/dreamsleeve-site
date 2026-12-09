"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "ds-consent";
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Choice = "granted" | "denied";

declare global {
  interface Window {
    dataLayer?: unknown[];
    __dsAnalyticsLoaded?: boolean;
  }
}

/**
 * Loads Google Analytics (gtag) only after the visitor has granted consent,
 * and only if NEXT_PUBLIC_GA_ID is configured. No analytics cookies are set
 * before consent — the script simply never loads until then. Harmless no-op
 * when no measurement ID is present, so the banner still works as a consent
 * record out of the box.
 */
function loadAnalytics() {
  if (!GA_ID || typeof window === "undefined") return;
  if (window.__dsAnalyticsLoaded) return;
  window.__dsAnalyticsLoaded = true;

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag(...args: unknown[]) {
    window.dataLayer!.push(args);
  }
  gtag("js", new Date());
  gtag("config", GA_ID, { anonymize_ip: true });
}

export default function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      // Private mode / storage blocked — show the banner but don't persist.
    }
    if (stored === "granted") {
      loadAnalytics();
    } else if (stored !== "denied") {
      setVisible(true);
    }
  }, []);

  function decide(choice: Choice) {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      /* ignore */
    }
    if (choice === "granted") loadAnalytics();
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      className="consent"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
    >
      <div className="consent__inner">
        <p className="consent__copy">
          We use a single privacy-respecting analytics cookie to understand how
          the page performs. Nothing loads until you choose. See our{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
        <div className="consent__actions">
          <button
            type="button"
            className="consent__btn consent__btn--ghost"
            onClick={() => decide("denied")}
          >
            Decline
          </button>
          <button
            type="button"
            className="consent__btn consent__btn--accept"
            onClick={() => decide("granted")}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
