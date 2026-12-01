import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/legal",
        destination: "/legal/privacy",
        permanent: true,
      },
      // Short links used by the Stripe Customer Portal (lib/portal-config.ts).
      { source: "/privacy", destination: "/legal/privacy", permanent: true },
      { source: "/terms", destination: "/legal/terms", permanent: true },
    ];
  },
};

export default nextConfig;
