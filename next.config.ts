import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  // Experimental turbopack options moved to turbopack config
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
