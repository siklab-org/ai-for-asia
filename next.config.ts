import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.unac.org",
      },
      {
        protocol: "https",
        hostname: "www.shiftcities.org",
      },
    ],
  },
};

export default nextConfig;
