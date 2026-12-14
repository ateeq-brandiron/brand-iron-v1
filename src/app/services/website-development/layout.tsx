import type { Metadata } from "next";

const TITLE = "B2B Website Development in Denver | Brand Iron";
const DESCRIPTION = "AI-ready, conversion-focused B2B websites designed and built by Brand Iron in Denver.";
const URL = "https://brandiron.net/services/website-development/";
const SOCIAL_IMAGE = "/images/shared/shared-footer-logo.jpeg";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services/website-development/" },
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

export default function WebsiteDevelopmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}
