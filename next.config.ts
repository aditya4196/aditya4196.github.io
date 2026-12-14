import type { NextConfig } from "next";

// Static export for GitHub Pages (aditya4196.github.io): `next build` writes plain
// HTML/CSS/JS to `out/`. Cache Components and Partial Prefetching aren't supported
// with static exports, so they stay off.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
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
