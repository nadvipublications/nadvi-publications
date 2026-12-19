import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Manage Subscription",
  description: "Manage your Jamal ul Quran Early Access subscription, invoices and billing support.",
};

export default function BillingPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <h1 className="font-book text-3xl text-ink sm:text-4xl">Manage your subscription</h1>
      <p className="mt-5 text-base leading-relaxed text-ink-muted">
        Already purchased Jamal ul Quran Early Access through Creem? Use the same
        email address you entered at checkout to view your subscription and invoices,
        update your payment card, or cancel future renewals.
      </p>
      <a href={SITE_CONFIG.customerPortalUrl} target="_blank" rel="noopener noreferrer"
        className="mt-7 inline-flex rounded-lg bg-forest px-6 py-3 font-semibold text-white hover:bg-forest-dark">
        Open billing portal
      </a>
      <ol className="mt-8 list-decimal space-y-3 pl-5 text-ink-muted">
        <li>Enter your checkout email in Creem and open the sign-in link sent to you.</li>
        <li>Select your Jamal ul Quran Early Access subscription.</li>
        <li>Choose Cancel subscription and confirm the cancellation. The portal shows when access ends.</li>
      </ol>
      <p className="mt-6 text-sm leading-relaxed text-ink-muted">
        Cancelling stops future renewals; it does not automatically refund a previous charge.
        For a refund under our <Link href="/refund-policy" className="underline">14-day refund policy</Link>,
        or if you cannot sign in, email <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="underline">{SITE_CONFIG.supportEmail}</a>.
        Include your checkout email and receipt reference. Never send card numbers or security codes.
      </p>
      <p className="mt-6 text-sm text-ink-muted">The Standard mobile app remains free. No subscription is needed to use it.</p>
    </article>
  );
}
