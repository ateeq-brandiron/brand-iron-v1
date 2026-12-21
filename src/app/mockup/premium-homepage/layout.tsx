import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Premium Homepage Mockup (Internal) | Brand Iron",
  robots: { index: false, follow: false },
};

export default function PremiumHomepageMockupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
