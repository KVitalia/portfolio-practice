import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  allowedDevOrigins: ["127.0.0.1"],
  experimental: {
    // The site has two separate root layouts ((site) and /keystatic), so there's
    // no single layout Next can compose a 404 from for a totally unmatched URL —
    // this lets global-not-found.tsx provide one instead of Next's generic fallback.
    globalNotFound: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
