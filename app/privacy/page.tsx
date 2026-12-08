import type { Metadata } from "next";
import Link from "next/link";
import { Glyph } from "@/components/icons";

export const metadata: Metadata = {
  title: "Privacy Policy — DreamSleeve",
  description: "How DreamSleeve handles information collected through this site.",
};

export default function PrivacyPage() {
  return (
    <main className="legal">
      <div className="wrap legal__bar">
        <Link className="footer__brand" href="/">
          <Glyph style={{ width: "1.4rem", height: "1.4rem" }} />
          DreamSleeve
        </Link>
        <Link className="legal__back" href="/">
          ← Back to site
        </Link>
      </div>

      <div className="legal__wrap">
        <h1>Privacy Policy</h1>
        <p className="legal__updated">Last updated · December 7, 2026</p>

        <p>
          This policy explains what information DreamSleeve (&ldquo;we,&rdquo;
          &ldquo;us&rdquo;) collects through this website, how we use it, and the
          choices you have. This site is informational and is directed at
          clinicians, partners, and investors. It is not the DreamSleeve device
          or its companion app.
        </p>

        <h2>Information we collect</h2>
        <ul>
          <li>
            <strong>Information you give us.</strong> When you request the
            investor deck or otherwise contact us, we receive the email address
            and any message you send.
          </li>
          <li>
            <strong>Usage information.</strong> Like most sites, our hosting and
            analytics may collect basic technical data such as pages viewed,
            approximate region, device and browser type, and referring links.
          </li>
        </ul>

        <h2>How we use information</h2>
        <ul>
          <li>To respond to your request and send materials you asked for.</li>
          <li>To understand how the site is used and improve it.</li>
          <li>To maintain the security and integrity of the site.</li>
        </ul>

        <h2>How we share information</h2>
        <p>
          We do not sell your personal information. We share it only with service
          providers who help us operate the site (such as hosting, email, and
          analytics), or when required by law. These providers may process data
          on our behalf under appropriate confidentiality terms.
        </p>

        <h2>Cookies &amp; analytics</h2>
        <p>
          We may use privacy-respecting analytics to measure site usage. You can
          limit cookies through your browser settings; the site remains usable
          without them.
        </p>

        <h2>Data retention</h2>
        <p>
          We keep the information you submit for as long as needed to respond to
          your request and for reasonable business and legal purposes, then
          delete or anonymize it.
        </p>

        <h2>Your choices</h2>
        <p>
          You may ask us to access, correct, or delete the information you have
          provided by emailing{" "}
          <a href="mailto:daniel@fishman.org">daniel@fishman.org</a>. Depending on
          where you live, you may have additional rights under applicable privacy
          law.
        </p>

        <h2>Children</h2>
        <p>
          This website is not directed to children, and we do not knowingly
          collect personal information from children through it. The DreamSleeve
          device is used by children under the supervision of a caregiver or
          clinician; any data handling for the device and companion app is
          described in the materials that accompany them, not here.
        </p>

        <h2>Security</h2>
        <p>
          We use reasonable technical and organizational measures to protect the
          information we hold. No method of transmission or storage is perfectly
          secure, and we cannot guarantee absolute security.
        </p>

        <h2>Changes</h2>
        <p>
          We may update this policy from time to time. Material changes will be
          reflected by the date above.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy? Email{" "}
          <a href="mailto:daniel@fishman.org">daniel@fishman.org</a>.
        </p>

        <p className="legal__disclaimer">
          DreamSleeve is positioned as a General Wellness product under FDA policy
          for comfort, relaxation, and sensory soothing; it is not a cleared or
          approved medical device and makes no diagnostic or treatment claims.
          © 2026 DreamSleeve.
        </p>

        <p>
          <Link className="legal__back" href="/terms">
            Read the Terms of Service →
          </Link>
        </p>
      </div>
    </main>
  );
}
