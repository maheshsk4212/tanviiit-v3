import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Served under /v3 on tanviit.netlify.app, beside v1 at / and v2 at /v2.
  basePath: "/v3",
  // Files in /public (the hero videos) need the base path added by hand.
  env: { NEXT_PUBLIC_BASE_PATH: "/v3" },
  cacheComponents: true,
  // Solution areas the client renamed in December 2026.
  redirects: async () => [
    {
      source: "/capabilities/devops-cloud-enablement",
      destination: "/capabilities/cloud-devsecops",
      permanent: true,
    },
    {
      source: "/capabilities/quality-engineering-ivv",
      destination: "/capabilities/quality-engineering",
      permanent: true,
    },
  ],
  images: { qualities: [75, 85] },
  partialPrefetching: true,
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
