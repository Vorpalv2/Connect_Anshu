import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    viewTransition:true
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      { protocol: "https", hostname: "sp-ao.shortpixel.ai" },
      { protocol: "https", hostname: "www.anshuanand.com" },
      { protocol: "https", hostname: "anshuanand.com" },
      { protocol: "https", hostname: "www.anshuanand.in" },
    ],
  },
};

export default nextConfig;
