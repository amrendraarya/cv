import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: "/cv",
  assetPrefix: "/cv",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
