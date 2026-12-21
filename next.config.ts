import type { NextConfig } from "next";

const CSP = [
  "default-src 'self'",
  // SharpSpring's visitor-tracking script (SharpSpringTracking.tsx) loads
  // from an account-specific "koi-<id>.marketingautomation.services"
  // subdomain - separate from site2crm.io above, which is the unrelated
  // Site2CRM chat widget. That tracking domain was never allowlisted, so
  // the browser has been silently blocking it the same way it was
  // blocking Clarity. Wildcarding *.marketingautomation.services covers
  // the exact subdomain plus a future SharpSpring-side rotation of it.
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://api.site2crm.io https://t.contentsquare.net https://www.clarity.ms https://*.clarity.ms https://c.bing.com https://*.marketingautomation.services",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://i.ytimg.com https://api.site2crm.io https://site2crm.io https://www.clarity.ms https://*.clarity.ms https://c.bing.com",
  "font-src 'self'",
  "media-src 'self'",
  // Clarity's loader (www.clarity.ms) hands data collection off to lettered
  // subdomains (a.clarity.ms, k.clarity.ms, etc.) and shares infra with Bing
  // (c.bing.com) for its sync pixel - script-src alone isn't enough, these
  // also need connect-src/img-src or the beacons get silently CSP-blocked
  // after the script itself loads fine. Per https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-csp
  "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://api.site2crm.io https://t.contentsquare.net https://www.clarity.ms https://*.clarity.ms https://c.bing.com https://*.marketingautomation.services",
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
