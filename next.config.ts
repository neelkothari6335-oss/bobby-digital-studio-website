import type { NextConfig } from "next";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: "/bobby-digital-studio-website",
  assetPrefix: "/bobby-digital-studio-website"
};
export default nextConfig;