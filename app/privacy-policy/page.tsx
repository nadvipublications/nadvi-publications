import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Unified Privacy Policy for Nadvi Publication, nadvipublications.online, and the Jamal al-Quran mobile application.",
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <header className="border-b border-rule pb-8">
        <h1 className="font-book text-3xl font-normal tracking-tight text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-ink-faint">
          Last updated: {SITE_CONFIG.legalLastUpdated}
        </p>
      </header>

      <div className="mt-10 space-y-8 text-base leading-[1.75] text-ink-muted">
        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            1. Scope &amp; Data Controller
          </h2>
          <p className="mt-3">
            This Privacy Policy explains how{" "}
            <strong className="font-medium text-ink">
              {SITE_CONFIG.companyName}
            </strong>{" "}
            handles information across our official website{" "}
            <strong className="font-medium text-ink">
              nadvipublications.online
            </strong>{" "}
            and our mobile application{" "}
            <strong className="font-medium text-ink">
              {SITE_CONFIG.projectName}
            </strong>{" "}
            (Android and iOS).
          </p>
        </section>

        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            2. Mobile Application Data Practices
          </h2>
          <p className="mt-3">
            {SITE_CONFIG.projectName} does not require user accounts, does not
            run third-party advertising SDKs, and does not sell personal data.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5">
            <li>
              <strong className="font-medium text-ink">
                Reading preferences and bookmarks:
              </strong>{" "}
              Stored locally on your device so you can resume your last read
              ayah or surah offline.
            </li>
            <li>
              <strong className="font-medium text-ink">
                Location for prayer times (optional):
              </strong>{" "}
              If you grant location permission on your device, it is used solely
              to calculate accurate local prayer times and Qibla direction. You
              may also select your city manually without granting GPS access.
            </li>
            <li>
              <strong className="font-medium text-ink">
                Audio streaming:
              </strong>{" "}
              When you stream Quran recitation or Balochi audio, standard
              network requests are made to deliver the audio files.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            3. Website &amp; Payment Data
          </h2>
          <p className="mt-3">
            If you purchase the {SITE_CONFIG.digitalEdition.name} on
            nadvipublications.online, card processing, tax handling, and payment
            security are managed by our third-party payment processor.{" "}
            {SITE_CONFIG.companyName} does not see or store your full payment
            card number or CVV.
          </p>
        </section>

        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            4. Support Communications
          </h2>
          <p className="mt-3">
            If you email us at{" "}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest"
            >
              {SITE_CONFIG.supportEmail}
            </a>{" "}
            or contact us on WhatsApp, we use your contact details solely to
            respond to your enquiry or troubleshoot app issues.
          </p>
        </section>

        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            5. Your Rights &amp; Data Deletion
          </h2>
          <p className="mt-3">
            You may request access to, correction of, or deletion of any support
            correspondence we hold by emailing{" "}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest"
            >
              {SITE_CONFIG.supportEmail}
            </a>
            . Local app bookmarks and settings can be cleared at any time by
            clearing app storage or uninstalling the app on your device.
          </p>
        </section>

        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            6. Contact Us
          </h2>
          <p className="mt-3">
            {SITE_CONFIG.companyName}
            <br />
            {SITE_CONFIG.postalAddress}
            <br />
            Email:{" "}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest"
            >
              {SITE_CONFIG.supportEmail}
            </a>
          </p>
        </section>
      </div>
    </article>
  );
}
