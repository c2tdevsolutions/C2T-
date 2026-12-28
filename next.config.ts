import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  allowedDevOrigins: ["10.122.127.172", "192.168.56.1", "localhost", "127.0.0.1"],
};

export default nextConfig;
