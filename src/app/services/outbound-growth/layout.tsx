import type { Metadata } from "next";

const TITLE = "Outbound Growth & Lead Generation in Denver | Brand Iron";
const DESCRIPTION = "Outbound programs that book qualified B2B meetings. Lead generation from Brand Iron, Denver.";
const URL = "https://brandiron.net/services/outbound-growth/";
const SOCIAL_IMAGE = "/images/shared/shared-footer-logo.jpeg";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/services/outbound-growth/" },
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

export default function OutboundGrowthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
