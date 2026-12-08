import type { NextConfig } from "next";

const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://api.site2crm.io https://t.contentsquare.net",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://i.ytimg.com https://api.site2crm.io https://site2crm.io",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://api.site2crm.io https://t.contentsquare.net",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const nextConfig: NextConfig = {
  // Hostinger's Next.js SSR hosting docs recommend standalone output so
  // their platform can run a self-contained build (.next/standalone) without
  // needing the full node_modules tree. This is additive - it doesn't change
  // anything for `next dev`, and the full .next directory our custom
  // server.js (programmatic next()) relies on is still produced alongside it.
  output: "standalone",
  // Canonical URL structure is trailing-slash (domain.com/services/, per
  // Alberto/SEO) - this makes next/link render hrefs that already include
  // it, so internal navigation doesn't take an extra redirect hop.
  trailingSlash: true,
  // Next's automatic trailing-slash redirect fires before middleware ever
  // sees the request, so a no-slash URL chains through that redirect first,
  // then middleware's own www/host redirect (or vice versa) - two hops
  // instead of one. This hands trailing-slash enforcement to middleware
  // instead, which combines it with the www check into a single redirect.
  skipTrailingSlashRedirect: true,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "Content-Security-Policy",
            value: CSP,
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
