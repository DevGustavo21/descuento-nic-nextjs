import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  // Dev only: without this, opening the site at 127.0.0.1 blocks Next's client
  // bundles and the page never hydrates (search, menu, filters stop responding).
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
