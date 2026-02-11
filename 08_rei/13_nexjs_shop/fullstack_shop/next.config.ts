import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      /*  {
        protocol: "https",
        hostname: "images.unsplash.com",
      }, */
      {
        protocol: "https",
        hostname: "images.pexels.com", // Hinzugefügt für deine Produktbilder
      },
      /*  {
        protocol: "https",
        hostname: "plus.unsplash.com",
      }, */
    ],
  },
};
export default nextConfig;
