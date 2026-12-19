import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Early Access Checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutReturnPage() {
  return (
    <article className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <h1 className="font-book text-3xl text-ink sm:text-4xl">Your Early Access checkout</h1>
      <p className="mt-5 leading-relaxed text-ink-muted">
        Check the payment confirmation from Creem in your email. Your receipt and
        billing portal show whether the purchase completed. This page alone is not
        proof of payment and does not activate membership.
      </p>
      <p className="mt-5 leading-relaxed text-ink-muted">
        For Early Access delivery or help with a receipt, contact
        <a href={`mailto:${SITE_CONFIG.supportEmail}`} className="ml-1 underline">{SITE_CONFIG.supportEmail}</a>
        using your checkout email and order reference.
      </p>
      <p className="mt-5 leading-relaxed text-ink-muted">
        If you used a test checkout, no real payment was taken and no paid membership was activated.
      </p>
      <Link href="/billing" className="mt-7 inline-flex rounded-lg bg-forest px-6 py-3 font-semibold text-white">Manage subscription</Link>
    </article>
  );
}
