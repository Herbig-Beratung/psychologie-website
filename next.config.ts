import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/angebote",
        destination: "/neuropsychologie",
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
