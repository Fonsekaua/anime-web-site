import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pinimg.com",
        pathname: "/**",
      },
            {
        protocol: "https",
        hostname: "placehold.net",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;