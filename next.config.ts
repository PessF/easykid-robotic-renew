import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    localPatterns: [{ pathname: '/**', search: '' }, { pathname: '/media' }],
  },
};

export default nextConfig;
