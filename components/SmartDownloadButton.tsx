"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/lib/site-config";

export function SmartDownloadButton({
  className = "",
  label = "Download App",
}: {
  className?: string;
  label?: string;
}) {
  const [storeUrl, setStoreUrl] = useState<string>(SITE_CONFIG.googlePlayUrl);

  useEffect(() => {
    const ua = navigator.userAgent || "";
    const isApple =
      /iPad|iPhone|iPod|Macintosh/i.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    setStoreUrl(isApple ? SITE_CONFIG.appStoreUrl : SITE_CONFIG.googlePlayUrl);
  }, []);

  return (
    <a
      href={storeUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {label}
    </a>
  );
}
