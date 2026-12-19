import Link from "next/link";
import { Check } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const FREE_FEATURES = [
  "15-line and 16-line Arabic Mushaf layouts",
  "Complete Balochi Quran translation",
  "Arabic Quran audio recitation",
  "Daily duas, bookmarks, and offline prayer times",
  "Zero ads and no account required",
];

const EARLY_ACCESS_FEATURES = [
  "Everything included in the Standard mobile app",
  "Early access to newly recorded Balochi audio Surahs before public release",
  "Pre-release beta builds for Android and iPhone",
  "First-to-know release updates delivered directly by email",
  "Priority feedback channel for feature and typography requests",
  "Cancel anytime with 14-day Refund Policy",
];

export function PricingPackages() {
  const checkoutHref =
    SITE_CONFIG.checkoutUrl ||
    `mailto:${SITE_CONFIG.supportEmail}?subject=Jamal%20al-Quran%20Early%20Access%20Interest`;
  const isExternalCheckout = Boolean(SITE_CONFIG.checkoutUrl);

  return (
    <div className="mx-auto grid max-w-4xl items-stretch gap-8 md:grid-cols-2">
      {/* Package 1: Standard (Free) */}
      <div className="flex flex-col justify-between rounded-2xl border border-rule bg-white p-8 shadow-sm">
        <div>
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-book text-2xl font-normal text-ink">
              Standard
            </h3>
            <span className="rounded-full bg-paper-alt px-3 py-1 text-xs font-medium text-ink-muted">
              Free App
            </span>
          </div>
          <p className="mt-2 text-sm text-ink-muted">
            Full daily reading app for Android and iPhone.
          </p>

          <div className="mt-6 flex items-baseline gap-1.5">
            <span className="text-4xl font-bold tracking-tight text-ink">
              $0
            </span>
            <span className="text-sm text-ink-muted">/ forever</span>
          </div>
          <p className="mt-1 text-xs text-ink-faint">
            Free download on Google Play &amp; App Store
          </p>

          <div className="my-6 border-t border-rule" />

          <ul className="space-y-3 text-sm text-ink-muted">
            {FREE_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-forest"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap items-start gap-4">
          <a href={SITE_CONFIG.googlePlayUrl} target="_blank" rel="noopener noreferrer" aria-label="Get it on Google Play" className="relative block h-12 w-[161px] shrink-0 overflow-hidden">
            <img src="/store-badges/google-play.png" width={154} height={60} alt="Get it on Google Play" className="absolute left-[-11.72px] top-[-11.71px] h-[71.43px] w-[184.57px] max-w-none" />
          </a>
          <a href={SITE_CONFIG.appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label="Download on the App Store" className="block h-12 w-[144px] shrink-0">
            <img src="/store-badges/app-store.svg" width={120} height={40} alt="Download on the App Store" className="block h-12 w-[144px]" />
          </a>
        </div>
      </div>

      {/* Package 2: Early Access Edition ($50/month) */}
      <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#0b2e24] to-[#071d16] p-8 text-white shadow-xl ring-1 ring-[#d8b463]/40">
        <div>
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-book text-2xl font-normal text-white">
              Early Access
            </h3>
            <span className="rounded-full bg-[#d8b463]/20 px-3 py-1 text-xs font-medium text-[#e7ca84]">
              Monthly Plan
            </span>
          </div>
          <p className="mt-2 text-sm text-white/75">
            Pre-release features, early Balochi audio, and direct updates.
          </p>

          <div className="mt-6 flex items-baseline gap-1.5">
            <span className="text-4xl font-bold tracking-tight text-white">
              ${SITE_CONFIG.digitalEdition.priceUsd}
            </span>
            <span className="text-sm text-white/75">/ month</span>
          </div>
          <p className="mt-1 text-xs text-white/60">
            USD &middot; {SITE_CONFIG.digitalEdition.billingLabel}
          </p>

          <div className="my-6 border-t border-white/15" />

          <ul className="space-y-3 text-sm text-white/85">
            {EARLY_ACCESS_FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#e7ca84]"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 space-y-3">
          <a
            href={checkoutHref}
            target={isExternalCheckout ? "_blank" : undefined}
            rel={isExternalCheckout ? "noopener noreferrer" : undefined}
            className="inline-flex w-full items-center justify-center rounded-lg bg-[#d8b463] px-5 py-3 text-sm font-semibold text-[#08221b] transition-colors hover:bg-[#e5c67d]"
          >
            {isExternalCheckout
              ? "Subscribe to Early Access"
              : "Email Us to Join Early Access"}
          </a>
          <p className="text-center text-xs text-white/65">
            {isExternalCheckout
              ? "Cancel anytime. "
              : "Send us an email to register your interest and receive your early access invite. "}
            See{" "}
            <Link
              href="/terms"
              className="underline underline-offset-2 hover:text-white"
            >
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link
              href="/refund-policy"
              className="underline underline-offset-2 hover:text-white"
            >
              14-day Refund Policy
            </Link>
            .
          </p>
          <p className="text-center text-xs text-white/75">
            Already subscribed? <Link href="/billing" className="underline underline-offset-2">Manage your subscription</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
