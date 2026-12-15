import { SITE_CONFIG } from "@/lib/site-config";
import { OfficialStoreBadges } from "@/components/OfficialStoreBadges";
import { PricingPackages } from "@/components/PricingPackages";

const SCREENS = [
  {
    src: "/quran-app/reading.webp",
    alt: "Jamal ul Quran Arabic verses and Balochi translation screen",
    title: "Arabic & Balochi Translation",
    text: "Read every verse alongside the Balochi translation by Jamal Abdul Nasir Baluch with direct audio playback.",
  },
  {
    src: "/quran-app/mushaf.webp",
    alt: "Jamal ul Quran 15-line and 16-line Mushaf pages",
    title: "15-Line & 16-Line Mushaf",
    text: "Familiar Indo-Pak page layouts for daily tilawat with automatic offline bookmarks.",
  },
  {
    src: "/quran-app/duas.webp",
    alt: "Jamal ul Quran daily duas and prayer times",
    title: "Duas & Offline Prayer Times",
    text: "Organized daily supplications, remembrance sections, and local prayer schedules without needing an internet connection.",
  },
];

const UPDATES = [
  {
    date: "In Progress · December 2026",
    title: "Balochi Audio Version Recording",
    summary:
      "We are actively recording and reviewing the Balochi audio version of the Quran Surah by Surah. Selected Surahs are already live inside Jamal ul Quran, and new recordings are being edited and added continuously.",
  },
  {
    date: "Active Maintenance",
    title: "Android & iPhone App Releases",
    summary:
      "Ongoing updates for both Google Play and the Apple App Store covering 15-line and 16-line Mushaf clarity, Balochi script rendering, bookmark sync, and offline prayer time reliability.",
  },
  {
    date: "Editorial Review",
    title: "Textual Verification & Reader Feedback",
    summary:
      "Every reader correction and typography suggestion submitted to our team is reviewed directly by Nadvi Publication and rolled into upcoming app releases.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Architectural Heritage Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#08221b] via-[#0b2e24] to-[#071c16] text-white">
        {/* Subtle Islamic 8-point geometric filigree pattern */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.045]"
        >
          <defs>
            <pattern
              id="islamic-star-grid"
              width="72"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M36 4 L44 28 L68 36 L44 44 L36 68 L28 44 L4 36 L28 28 Z"
                fill="none"
                stroke="#e3c67f"
                strokeWidth="0.9"
              />
              <circle
                cx="36"
                cy="36"
                r="6"
                fill="none"
                stroke="#e3c67f"
                strokeWidth="0.8"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#islamic-star-grid)" />
        </svg>

        {/* Soft warm golden studio glow behind phone showcase */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-[-80px] h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[#d8b463]/14 blur-[110px]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-7">
            <div className="inline-flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#d8b463]/40 bg-white p-1.5 shadow-lg">
                <img
                  src="/jamal-ul-quran-logo.svg"
                  alt="Jamal ul Quran emblem"
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="font-book text-[23px] leading-none text-[#e7ca84]">
                  {SITE_CONFIG.projectName}
                </p>
                <p className="mt-1 text-xs font-medium tracking-wide text-white/70">
                  Flagship mobile app by {SITE_CONFIG.companyName}
                </p>
              </div>
            </div>

            <h1 className="font-book mt-7 text-4xl leading-[1.14] font-normal tracking-tight text-white sm:text-5xl lg:text-[3.45rem]">
              The Noble Quran with authentic Balochi translation.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-[1.75] text-white/80 sm:text-lg">
              Experience 15-line and 16-line Arabic Mushaf pages paired verse by
              verse with the Balochi translation of {SITE_CONFIG.translatorName}
              , audio recitation, daily duas, and offline prayer times. Free and
              ad-free on Android and iPhone.
            </p>

            <div className="mt-9">
              <OfficialStoreBadges />
            </div>

            <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6 text-left">
              <div>
                <p className="font-book text-lg text-[#e7ca84]">15 &amp; 16 Line</p>
                <p className="mt-0.5 text-xs text-white/65">
                  Indo-Pak Mushaf
                </p>
              </div>
              <div>
                <p className="font-book text-lg text-[#e7ca84]">100% Free</p>
                <p className="mt-0.5 text-xs text-white/65">
                  Zero ads or trackers
                </p>
              </div>
              <div>
                <p className="font-book text-lg text-[#e7ca84]">Offline Ready</p>
                <p className="mt-0.5 text-xs text-white/65">
                  Duas &amp; prayer times
                </p>
              </div>
            </div>
          </div>

          {/* Layered 2-Phone Studio Showcase */}
          <div className="md:col-span-5 flex justify-center md:justify-end">
            <div className="relative w-full max-w-[360px] py-4">
              {/* Secondary companion screen tucked behind */}
              <div className="hidden sm:block absolute top-10 right-0 w-[215px] rotate-[3deg] rounded-[30px] border border-[#d8b463]/30 bg-[#0c1411] p-2 shadow-2xl opacity-90">
                <div className="overflow-hidden rounded-[22px] bg-white">
                  <img
                    src="/quran-app/mushaf.webp"
                    alt="Jamal ul Quran Mushaf layout preview"
                    width={640}
                    height={1422}
                    className="block h-auto w-full"
                  />
                </div>
              </div>

              {/* Primary foreground phone */}
              <div className="relative z-10 mx-auto w-[250px] sm:mx-0 sm:w-[265px] rounded-[36px] border border-[#e3c67f]/45 bg-[#0f1714] p-2.5 shadow-[0_32px_80px_-16px_rgba(0,0,0,0.65)]">
                <div className="overflow-hidden rounded-[27px] bg-white">
                  <img
                    src="/quran-app/reading.webp"
                    alt="Jamal ul Quran Arabic and Balochi translation screen"
                    width={640}
                    height={1422}
                    className="block h-auto w-full"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inside Jamal ul Quran */}
      <section id="project" className="scroll-mt-20 border-b border-rule bg-paper py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <h2 className="font-book text-3xl font-normal tracking-tight text-ink">
              Inside {SITE_CONFIG.projectName}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Built for calm daily recitation and clear Balochi study. Free to
              download on Android and iPhone with no accounts, no pop-up ads,
              and full offline reading support.
            </p>
          </div>

          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {SCREENS.map((item) => (
              <div key={item.src} className="flex flex-col">
                <div className="rounded-xl border border-rule bg-paper-alt p-5">
                  <div className="mx-auto max-w-[230px] overflow-hidden rounded-lg border border-rule bg-white shadow-xs">
                    <img
                      src={item.src}
                      alt={item.alt}
                      width={640}
                      height={1422}
                      className="block h-auto w-full"
                    />
                  </div>
                </div>
                <h3 className="font-book mt-5 text-lg font-normal text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What's New & Active Project Updates */}
      <section id="updates" className="scroll-mt-20 border-b border-rule bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <h2 className="font-book text-3xl font-normal tracking-tight text-ink">
              What&apos;s New &amp; Current Work
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              {SITE_CONFIG.projectName} is under active development by{" "}
              {SITE_CONFIG.companyName}. Here is what our team is currently
              working on.
            </p>
          </div>

          <div className="mt-10 divide-y divide-rule border-t border-b border-rule">
            {UPDATES.map((item) => (
              <div
                key={item.title}
                className="grid gap-3 py-6 md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-3">
                  <p className="text-sm font-medium text-forest">{item.date}</p>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-book text-lg font-normal text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Nadvi Publication & Founder Portrait */}
      <section id="about" className="scroll-mt-20 border-b border-rule bg-paper py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <h2 className="font-book text-3xl font-normal tracking-tight text-ink">
              About {SITE_CONFIG.companyName}
            </h2>

            <div className="mt-7 flex flex-col gap-6 sm:flex-row sm:items-start">
              <figure className="w-40 shrink-0 sm:w-44">
                <div className="overflow-hidden rounded-xl border border-rule bg-paper-alt">
                  <img
                    src="/jamal-abdul-nasir-baloch.jpg"
                    alt="Jamal Abdul Nasir Baluch, Founder of Nadvi Publication and Balochi Quran Translator"
                    width={440}
                    height={540}
                    className="block aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
                <figcaption className="mt-2.5 text-xs leading-snug text-ink-muted">
                  <span className="block font-semibold text-ink">
                    Jamal Abdul Nasir Baluch
                  </span>
                  <span>Founder &amp; Translator</span>
                </figcaption>
              </figure>

              <div className="space-y-4 text-base leading-relaxed text-ink-muted">
                <p>
                  {SITE_CONFIG.companyName} is led by{" "}
                  <strong className="font-medium text-ink">
                    Jamal Abdul Nasir Baluch
                  </strong>
                  . Our work is dedicated to publishing authentic Islamic
                  literature and making the Balochi Quran translation of{" "}
                  {SITE_CONFIG.translatorName} freely accessible to readers
                  everywhere.
                </p>
                <p>
                  {SITE_CONFIG.projectName} is maintained directly by our team
                  for Android and iPhone, with ongoing care for Quranic script
                  accuracy, Balochi typography, audio production, and offline
                  reliability.
                </p>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 rounded-xl border border-rule bg-white p-7">
            <h3 className="font-book text-xl font-normal text-ink">
              Contact &amp; Reader Support
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              For app help, Balochi translation feedback, or publication
              enquiries, reach us directly.
            </p>
            <dl className="mt-5 space-y-3 text-sm text-ink-muted">
              <div>
                <dt className="font-medium text-ink">Email</dt>
                <dd className="mt-0.5">
                  <a
                    href={`mailto:${SITE_CONFIG.supportEmail}`}
                    className="text-forest underline underline-offset-4"
                  >
                    {SITE_CONFIG.supportEmail}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-ink">WhatsApp &amp; Phone</dt>
                <dd className="mt-0.5">
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-forest underline underline-offset-4"
                  >
                    {SITE_CONFIG.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium text-ink">Office</dt>
                <dd className="mt-0.5 leading-relaxed">
                  {SITE_CONFIG.postalAddress}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Editions & Pricing */}
      <section id="editions" className="scroll-mt-20 bg-paper-alt py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-book text-3xl font-normal tracking-tight text-ink sm:text-4xl">
              Editions &amp; Pricing
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Read {SITE_CONFIG.projectName} free on mobile, or subscribe to the{" "}
              {SITE_CONFIG.digitalEdition.name} for early Balochi audio and
              pre-release app features.
            </p>
          </div>

          <div className="mt-12">
            <PricingPackages />
          </div>
        </div>
      </section>
    </div>
  );
}
