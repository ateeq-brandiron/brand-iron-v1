import type { Metadata } from "next";

const TITLE = "Revenue Engineering Agency in Denver | Brand Iron";
const DESCRIPTION = "Connect brand, GTM and sales into one predictable growth system. Revenue engineering in Denver.";
const URL = "https://brandiron.net/services/revenue-engineering/";
const SOCIAL_IMAGE = "/images/shared/shared-footer-logo.jpeg";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services/revenue-engineering/" },
  openGraph: {
    type: "website",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE],
    siteName: "Brand Iron",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@BrandIron",
    title: TITLE,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
};

export default function RevenueEngineeringLayout({ children }: { children: React.ReactNode }) {
  return children;
}
