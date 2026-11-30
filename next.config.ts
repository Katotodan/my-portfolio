import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      new URL('https://raw.githubusercontent.com/Katotodan/Katotodan/main/**'),
    ],
  },
};

export default nextConfig;
