import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://via.placeholder.com/600/FF0000/FFFFFF?text=Old+Photo+(Before)"),
      new URL("https://via.placeholder.com/600/0000FF/FFFFFF?text=New+Photo+(After)")
    ],
  },
};

export default nextConfig;
