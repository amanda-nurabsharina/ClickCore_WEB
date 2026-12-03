import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.NEXT_STANDALONE === "false" ? undefined : "standalone",
  transpilePackages: [
    "@clickcore/ui",
    "@clickcore/api-client",
    "@clickcore/swim-utils",
    "@clickcore/cms-renderer",
    "@clickcore/auth",
  ],
};

export default nextConfig;
