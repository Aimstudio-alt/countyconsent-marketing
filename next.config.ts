import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

// Report-only for now: violations show in the browser console, nothing is blocked.
// Based on the app's (countyconsent.uk) policy, minus Supabase: this site never
// talks to Supabase from the browser. Stripe Checkout is a full-page redirect
// (window.location), which CSP does not govern, so no Stripe domains are needed.
// vercel.live / vercel.com / assets.vercel.com / pusher = Vercel preview toolbar.
// 'unsafe-eval' only in `next dev` (React needs it there, not in production).
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://vercel.live`,
  "style-src 'self' 'unsafe-inline' https://vercel.live",
  "img-src 'self' data: blob: https://vercel.live https://vercel.com",
  "font-src 'self' data: https://vercel.live https://assets.vercel.com",
  "connect-src 'self' https://vercel.live wss://ws-us3.pusher.com",
  "frame-src https://vercel.live",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy-Report-Only", value: contentSecurityPolicy },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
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
