import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "14-day refund policy for digital purchases made on nadvipublications.online.",
};

export default function RefundPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <header className="border-b border-rule pb-8">
        <h1 className="font-book text-3xl font-normal tracking-tight text-ink sm:text-4xl">
          Refund Policy
        </h1>
        <p className="mt-3 text-sm text-ink-faint">
          Last updated: {SITE_CONFIG.legalLastUpdated}
        </p>
      </header>

      <div className="mt-10 space-y-8 text-base leading-[1.75] text-ink-muted">
        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            1. 14-Day Refund Window &amp; Cancellation
          </h2>
          <p className="mt-3">
            Subscriptions to the{" "}
            <strong className="font-medium text-ink">
              {SITE_CONFIG.digitalEdition.name}
            </strong>{" "}
            made on{" "}
            <strong className="font-medium text-ink">
              nadvipublications.online
            </strong>{" "}
            may be canceled at any time before the next monthly renewal date so
            no future charges occur. Initial charges are also eligible for a
            full refund within{" "}
            <strong className="font-medium text-ink">14 calendar days</strong>{" "}
            of the transaction date. Duplicate, accidental, or unauthorized
            charges are refunded promptly upon verification.
          </p>
        </section>

        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            2. How to Request a Refund
          </h2>
          <p className="mt-3">
            Email{" "}
            <a
              href={`mailto:${SITE_CONFIG.supportEmail}`}
              className="text-forest underline decoration-rule-strong underline-offset-4 hover:decoration-forest"
            >
              {SITE_CONFIG.supportEmail}
            </a>{" "}
            with the email address used at checkout and your order or receipt
            reference. We aim to reply within two business days.
          </p>
        </section>

        <section>
          <h2 className="font-book text-xl font-normal text-ink">
            3. Refund Processing
          </h2>
          <p className="mt-3">
            Approved refunds are returned to the original payment method.
            Depending on your card issuer or bank, it typically takes 5 to 10
            business days for the refunded amount to appear on your statement.
            Mandatory local consumer protection rights always apply alongside
            this policy.
          </p>
        </section>
      </div>
    </article>
  );
}
