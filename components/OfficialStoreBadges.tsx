import { SITE_CONFIG } from "@/lib/site-config";

export function OfficialStoreBadges() {
  return (
    <div className="flex flex-wrap items-center gap-3.5">
      {/* Official Black Google Play Badge */}
      <a
        href={SITE_CONFIG.googlePlayUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get it on Google Play"
        className="inline-flex h-[52px] items-center gap-3 rounded-lg border border-white/25 bg-black px-4 text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:shadow-lg"
      >
        <svg
          className="h-7 w-7 shrink-0"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path
            fill="#4285F4"
            d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92z"
          />
          <path
            fill="#FBBC04"
            d="M17.207 8.585L13.792 12l3.415 3.415 3.87-2.203a1.4 1.4 0 0 0 0-2.424l-3.87-2.203z"
          />
          <path
            fill="#34A853"
            d="M3.609 1.814L13.792 12l3.415-3.415L5.016 1.648a1.02 1.02 0 0 0-1.407.166z"
          />
          <path
            fill="#EA4335"
            d="M13.792 12L3.609 22.186a1.02 1.02 0 0 0 1.407.166l12.191-6.937L13.792 12z"
          />
        </svg>
        <div className="flex flex-col text-left leading-none">
          <span className="text-[10px] font-medium tracking-[0.06em] text-white/85 uppercase">
            Get it on
          </span>
          <span className="mt-1 text-[17px] font-semibold tracking-tight text-white">
            Google Play
          </span>
        </div>
      </a>

      {/* Official Black Apple App Store Badge */}
      <a
        href={SITE_CONFIG.appStoreUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Download on the App Store"
        className="inline-flex h-[52px] items-center gap-3 rounded-lg border border-white/25 bg-black px-4 text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/50 hover:shadow-lg"
      >
        <svg
          className="h-7 w-7 shrink-0 fill-white"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.58.68-1.1 1.78-.96 2.84 1.04.08 2.08-.52 2.72-1.3z" />
        </svg>
        <div className="flex flex-col text-left leading-none">
          <span className="text-[10px] font-medium tracking-tight text-white/85">
            Download on the
          </span>
          <span className="mt-1 text-[17px] font-semibold tracking-tight text-white">
            App Store
          </span>
        </div>
      </a>
    </div>
  );
}
