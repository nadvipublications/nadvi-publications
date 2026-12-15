import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/jamal-ul-quran",
        destination: "/",
        permanent: false,
      },
      {
        source: "/jamal-ul-quran/terms",
        destination: "/terms",
        permanent: false,
      },
      {
        source: "/website-privacy",
        destination: "/privacy-policy",
        permanent: false,
      },
      {
        source: "/terms-of-service",
        destination: "/terms",
        permanent: false,
      },
      {
        source: "/refunds",
        destination: "/refund-policy",
        permanent: false,
      },
      {
        source: "/pricing",
        destination: "/#editions",
        permanent: false,
      },
      {
        source: "/contact",
        destination: "/#about",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
