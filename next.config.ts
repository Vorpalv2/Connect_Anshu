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
        hostname: "https://images.unsplash.com",
        port: "",
        search: "",
      },
      { protocol: "https", hostname: "sp-ao.shortpixel.ai", port: "", search: "" },
            {protocol:"https",hostname:"www.anshuanand.in",port:"",search:""}
    ],
  },
};

export default nextConfig;
