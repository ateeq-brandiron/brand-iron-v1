import type { Metadata } from "next";

const TITLE = "Free AI Visibility & SEO Audit | Brand Iron";
const DESCRIPTION =
  "Get a free, no-obligation audit of how search engines and AI platforms like ChatGPT and Gemini currently see your business, with a plain-English summary of what's working and what isn't.";
const SOCIAL_IMAGE = "/images/shared/shared-footer-logo.jpeg";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/ai-visibility-audit/" },
  openGraph: {
    type: "website",
    url: "https://brandiron.net/ai-visibility-audit/",
    title: TITLE,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE],
    siteName: "Brand Iron",
  },
  twitter: {
    card: "summary_large_image",
    site: "@BrandIron",
    title: TITLE,
    description: DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
};

export default function AiVisibilityAuditLayout({ children }: { children: React.ReactNode }) {
  return children;
}
