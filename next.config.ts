import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pictures are already small webp files, so they go straight from the CDN with no resize step
  images: { unoptimized: true },
  async headers() {
    return [{ source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }] }];
  },
  turbopack: {
    root: __dirname,
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
