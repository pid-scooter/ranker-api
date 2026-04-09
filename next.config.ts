import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,

  allowedDevOrigins: [
    "http://10.87.3.255:3000",
    "http://localhost:3000",
  ],
};

export default nextConfig;
