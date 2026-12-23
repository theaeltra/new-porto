import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  webpack: (config) => {
    // Termux's Android filesystem cannot snapshot resolved webpack dependencies,
    // so use in-memory caching there to avoid repeated PackFileCacheStrategy warnings.
    if (process.platform === "android") {
      config.cache = { type: "memory" };
    }
    return config;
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

export default withNextIntl(nextConfig);
