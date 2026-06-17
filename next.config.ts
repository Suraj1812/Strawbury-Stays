import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "strawburystays.com",
      },
      {
        protocol: "https",
        hostname: "peachpuff-dunlin-460956.hostingersite.com",
      },
    ],
  },
};

export default nextConfig;