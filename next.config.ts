import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   output: 'export', // Outputs a static site into an 'out' folder
  images: {
    unoptimized: true, // Image Optimization requires a Node server, so disable it
  },
};

export default nextConfig;
