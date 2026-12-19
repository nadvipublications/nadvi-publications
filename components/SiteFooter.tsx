import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0b2b22] text-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-6">
            <img
              src="/nadvi-publications-logo-new.png"
              alt="Nadvi Publications"
              width={182}
              height={56}
              className="h-10 w-auto"
            />
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
              {SITE_CONFIG.companyName}
              <br />
              {SITE_CONFIG.postalAddress}
            </p>
            <p className="mt-3 text-sm text-white/80">
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="underline decoration-[#c8a556]/60 underline-offset-4 hover:text-[#e3c67f]"
              >
                {SITE_CONFIG.supportEmail}
              </a>
              <span className="mx-2 text-white/40">&middot;</span>
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#c8a556]/60 underline-offset-4 hover:text-[#e3c67f]"
              >
                {SITE_CONFIG.whatsappDisplay}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-[#e3c67f]">
              {SITE_CONFIG.projectName}
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-white/75">
              <li>
                <a
                  href={SITE_CONFIG.googlePlayUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Google Play Store
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.appStoreUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Apple App Store
                </a>
              </li>
              <li>
                <Link href="/#editions" className="hover:text-white">
                  Pricing &amp; Early Access
                </Link>
              </li>
              <li>
                <Link href="/billing" className="hover:text-white">
                  Manage Subscription
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-sm font-semibold text-[#e3c67f]">
              Legal &amp; Contact
            </h2>
            <ul className="mt-3.5 space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/terms" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-white">
                  Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/60">
          &copy; {new Date().getFullYear()} {SITE_CONFIG.companyName}. All
          rights reserved.
        </div>
      </div>
    </footer>
  );
}
