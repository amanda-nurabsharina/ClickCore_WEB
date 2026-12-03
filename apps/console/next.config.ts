import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: [
    "@clickcore/ui",
    "@clickcore/api-client",
    "@clickcore/swim-utils",
    "@clickcore/cms-renderer",
    "@clickcore/auth",
  ],
};

export default nextConfig;
