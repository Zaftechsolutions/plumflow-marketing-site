import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The site is now one page. The old SaaS-era pages are gone, so their
  // addresses land on the matching home-page section instead of a 404.
  async redirects() {
    return [
      { source: "/platform", destination: "/#how", permanent: false },
      { source: "/results", destination: "/", permanent: false },
      { source: "/pricing", destination: "/#pricing", permanent: false },
    ];
  },
};

export default nextConfig;
