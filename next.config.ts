import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The whole site is prerendered to ./out, so any free static host can serve it.
  // Cache Components and Partial Prefetching don't support static export yet.
  output: "export",
  // Set when the site is served from a folder, such as github.io/Jason_Portfolio.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: { unoptimized: true },
  experimental: {
    agentFeedback: true,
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
