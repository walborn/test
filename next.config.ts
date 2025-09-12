import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',  // Enables static export
  basePath: '/test',  // Matches your GitHub repo name (include leading slash)
  assetPrefix: '/test/',  // Fixes images/CSS/JS paths
  trailingSlash: true,  // Optional: Adds trailing slashes for cleaner URLs
  images: {
    unoptimized: true
  },
};

export default nextConfig;
