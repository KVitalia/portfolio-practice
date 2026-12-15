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
  // Keystatic's local-storage reader (src/lib/work.ts) reads case files from disk at
  // runtime, not via `import`, so Next's build-time file tracing can miss them and
  // leave them out of a serverless function's bundle — causing a published case to
  // intermittently 404 in production. Force-include them everywhere.
  outputFileTracingIncludes: {
    "/*": ["src/content/work/**/*"],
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
