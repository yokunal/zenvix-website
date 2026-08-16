import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.0.100",
    "192.168.0.100:3000",
    "localhost",
    "localhost:3000",
    "0.0.0.0",
    "0.0.0.0:3000",
  ],
};

export default nextConfig;
