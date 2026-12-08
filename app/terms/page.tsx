import type { Metadata } from "next";
import Link from "next/link";
import { Glyph } from "@/components/icons";

export const metadata: Metadata = {
  title: "Terms of Service — DreamSleeve",
  description: "The terms that govern your use of the DreamSleeve website.",
};

export default function TermsPage() {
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
        <h1>Terms of Service</h1>
        <p className="legal__updated">Last updated · December 7, 2026</p>

        <p>
          These terms govern your use of the DreamSleeve website (the
          &ldquo;Site&rdquo;). By using the Site, you agree to them. If you do not
          agree, please do not use the Site.
        </p>

        <h2>About this site</h2>
        <p>
          The Site is provided for general information about DreamSleeve and for
          clinicians, partners, and investors. It is not the DreamSleeve device or
          its companion app, and using it does not create any clinical or
          commercial relationship.
        </p>

        <h2>Not medical advice</h2>
        <p>
          Content on the Site is for information only and is not medical advice,
          diagnosis, or treatment. DreamSleeve is positioned as a General Wellness
          product under FDA policy for comfort, relaxation, and sensory soothing;
          it is not a cleared or approved medical device and makes no diagnostic or
          treatment claims. Always consult a qualified health professional about
          any medical procedure.
        </p>

        <h2>Investor materials</h2>
        <p>
          Any investor deck, financial information, or roadmap we share on request
          is confidential, provided for your evaluation only, and may contain
          forward-looking statements that involve risk and uncertainty. Nothing on
          the Site or in those materials is an offer to sell or a solicitation of
          an offer to buy any security, and nothing here should be relied upon as a
          promise of future performance.
        </p>

        <h2>Intellectual property</h2>
        <p>
          The Site and its content, including text, design, graphics, and the
          DreamSleeve name and marks, are owned by DreamSleeve or its licensors
          and are protected by law. You may not copy, reproduce, or create
          derivative works from the Site without our permission, except as allowed
          by applicable law.
        </p>

        <h2>Acceptable use</h2>
        <p>
          You agree not to misuse the Site, including by attempting to disrupt it,
          access it without authorization, or use it in violation of any law.
        </p>

        <h2>Third-party links</h2>
        <p>
          The Site may link to third-party sites or services that we do not
          control. We are not responsible for their content or practices.
        </p>

        <h2>Disclaimer of warranties</h2>
        <p>
          The Site is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
          without warranties of any kind, whether express or implied, including
          merchantability, fitness for a particular purpose, and non-infringement.
        </p>

        <h2>Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, DreamSleeve will not be liable
          for any indirect, incidental, special, consequential, or punitive
          damages, or any loss of data or goodwill, arising from your use of the
          Site.
        </p>

        <h2>Changes</h2>
        <p>
          We may update these terms from time to time. Continued use of the Site
          after changes take effect means you accept the updated terms.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about these terms? Email{" "}
          <a href="mailto:daniel@fishman.org">daniel@fishman.org</a>.
        </p>

        <p className="legal__disclaimer">© 2026 DreamSleeve. All rights reserved.</p>

        <p>
          <Link className="legal__back" href="/privacy">
            Read the Privacy Policy →
          </Link>
        </p>
      </div>
    </main>
  );
}
