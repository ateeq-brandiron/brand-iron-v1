import type { Metadata } from "next";

// Noindex: this page exists purely as a post-submit redirect target so GA4
// can fire a real pageview-based conversion event, not as a page for Google
// to surface in search results.
export const metadata: Metadata = {
  title: "Thank You | Brand Iron",
  robots: { index: false, follow: true },
};

export default function ThankYouLayout({ children }: { children: React.ReactNode }) {
  return children;
}
