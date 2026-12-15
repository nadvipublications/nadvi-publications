import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";
import { SmartDownloadButton } from "@/components/SmartDownloadButton";

const NAV_LINKS = [
  { href: "/#project", label: "Jamal al-Quran" },
  { href: "/#updates", label: "Updates" },
  { href: "/#about", label: "About" },
  { href: "/#editions", label: "Pricing" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-white/95 text-ink backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3.5">
        <Link
          href="/"
          aria-label={SITE_CONFIG.companyName}
          className="inline-flex items-center transition-opacity hover:opacity-90"
        >
          <img
            src="/nadvi-publications-logo-new.png"
            alt="Nadvi Publications"
            width={182}
            height={56}
            className="h-9 w-auto sm:h-11"
          />
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 text-sm font-medium text-ink-muted md:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-forest"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <SmartDownloadButton
          label="Download App"
          className="inline-flex items-center justify-center rounded-md bg-[#0b2b22] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#134234]"
        />
      </div>
    </header>
  );
}
