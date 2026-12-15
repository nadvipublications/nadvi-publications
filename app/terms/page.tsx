import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service governing Nadvi Publication, nadvipublications.online, and the Jamal al-Quran mobile application and Digital Edition.",
};

export default function TermsPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <header className="border-b border-rule pb-8">
        <h1 className="font-book text-3xl font-normal tracking-tight text-ink sm:text-4xl">
          Terms of Service
        </h1>
        <p className="mt-3 text-sm text-ink-faint">
          Last updated: {SITE_CONFIG.legalLastUpdated}
        </p>
      </header>

      <div className="mt-10 space-y-8 text-base leading-[1.75] text-ink-muted">
        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            1. About the Publisher
          </h2>
          <p className="mt-3">
            These Terms of Service govern your use of{" "}
            <strong className="font-medium text-ink">
              nadvipublications.online
            </strong>{" "}
            and{" "}
            <strong className="font-medium text-ink">
              {SITE_CONFIG.projectName}
            </strong>
            , a digital project of{" "}
            <strong className="font-medium text-ink">
              {SITE_CONFIG.companyName}
            </strong>
            , located at {SITE_CONFIG.postalAddress}.
          </p>
        </section>

        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            2. Software &amp; Digital Edition License
          </h2>
          <p className="mt-3">
            We grant you a personal, non-exclusive, non-transferable license to
            use {SITE_CONFIG.projectName} and any purchased{" "}
            {SITE_CONFIG.digitalEdition.name} materials for personal reading,
            listening, and study. The Arabic Mushaf presentation, Balochi
            translation by {SITE_CONFIG.translatorName}, audio assets, and
            application code remain the intellectual property of{" "}
            {SITE_CONFIG.companyName} or their respective licensors. You may not
            republish or commercially redistribute the Balochi translation or
            audio files without written permission.
          </p>
        </section>

        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            3. Pricing, Subscriptions &amp; Cancellation
          </h2>
          <p className="mt-3">
            The core mobile application is free on Google Play and the Apple App
            Store. The{" "}
            <strong className="font-medium text-ink">
              {SITE_CONFIG.digitalEdition.name}
            </strong>{" "}
            is offered on this website as a recurring monthly subscription at $
            {SITE_CONFIG.digitalEdition.priceUsd} USD per month. Subscriptions
            renew automatically each month until canceled. You may cancel at any
            time before your next billing date through your billing link or by
            emailing{" "}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest"
            >
              {SITE_CONFIG.supportEmail}
            </a>
            . Checkout clearly displays the total amount, currency, and any
            applicable local taxes before you confirm payment.
          </p>
          <p className="mt-3">
            All purchases on nadvipublications.online are commercial digital
            software and edition licenses.
          </p>
        </section>

        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            4. Refunds &amp; Billing Support
          </h2>
          <p className="mt-3">
            Purchases made on nadvipublications.online are covered by our{" "}
            <Link
              href="/refund-policy"
              className="text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest"
            >
              14-day Refund Policy
            </Link>
            . Any duplicate, accidental, or unauthorized charge can be reported
            to{" "}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest"
            >
              {SITE_CONFIG.supportEmail}
            </a>
            .
          </p>
        </section>

        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            5. Accuracy &amp; Availability
          </h2>
          <p className="mt-3">
            We take great care in verifying Quranic text, Balochi translation,
            audio recitation, and prayer time calculations. However, software is
            provided on an &ldquo;as is&rdquo; basis. Prayer times depend on
            device settings and calculation methods and should be verified
            against your local mosque timetable when needed.
          </p>
        </section>

        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            6. Contact Information
          </h2>
          <p className="mt-3">
            Questions about these Terms may be sent to{" "}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest"
            >
              {SITE_CONFIG.supportEmail}
            </a>{" "}
            or by post to {SITE_CONFIG.companyName},{" "}
            {SITE_CONFIG.postalAddress}.
          </p>
        </section>
      </div>
    </article>
  );
}
