import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChunkErrorRecovery from "@/components/ChunkErrorRecovery";
import AttributionCapture from "@/components/AttributionCapture";
import SharpSpringTracking from "@/components/SharpSpringTracking";
import PromoOfferPopup from "@/components/PromoOfferPopup";
import OrganizationSchema from "@/components/OrganizationSchema";
import WebSiteSchema from "@/components/WebSiteSchema";

const montserrat = localFont({
  src: "../../public/fonts/Montserrat-variable.woff2",
  variable: "--font-montserrat",
  display: "swap",
});

const burfordBlack = localFont({
  src: "../../public/fonts/BurfordRusticBookBlack.woff",
  variable: "--font-burford-black",
  display: "swap",
});

const burfordInline = localFont({
  src: "../../public/fonts/BurfordRusticInline.woff2",
  variable: "--font-burford-inline",
  display: "swap",
});

const HOME_TITLE = "Brand Iron | Denver Brand Strategy & B2B Marketing Agency";
const HOME_DESCRIPTION =
  "Denver-based brand strategy and B2B marketing agency helping Colorado companies build discoverable, trusted brands that drive revenue. Book a strategy session.";
// Interim OG/Twitter image - the site doesn't have a dedicated 1200x630 social
// card graphic yet, so this reuses the embossed-logo footer image (dark
// background, full wordmark, reads fine as a link-preview thumbnail). Swap
// for a purpose-built social card image when one exists.
const HOME_SOCIAL_IMAGE = "/images/shared/shared-footer-logo.jpeg";

export const metadata: Metadata = {
  metadataBase: new URL("https://brandiron.net"),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://brandiron.net/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [HOME_SOCIAL_IMAGE],
    siteName: "Brand Iron",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    site: "@BrandIron",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [HOME_SOCIAL_IMAGE],
  },
  verification: {
    google: "m_klKTKoL_FJOzCG_xUsnWkqCvJCLgUbxu9dXg_Ug5U",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${burfordBlack.variable} ${burfordInline.variable}`}
    >
      <body>
        <Script id="scroll-restoration" strategy="beforeInteractive">
          {`try { history.scrollRestoration = "manual"; } catch (e) {}`}
        </Script>
        {/* Contentsquare session recording/analytics - vendor snippet asks for
            <head> placement with native defer, so this uses beforeInteractive
            (injected into the initial HTML) rather than afterInteractive. */}
        <Script
          src="https://t.contentsquare.net/uxa/7fab4f14dcccb.js"
          defer
          strategy="beforeInteractive"
        />
        {/* Microsoft Clarity session recording/heatmaps. Vendor snippet asks
            for <head> placement, but inline beforeInteractive scripts don't
            reliably execute with next/script in this Next.js version (tested:
            window.clarity stayed undefined) - afterInteractive is what GA4's
            own inline init script below already uses successfully, so this
            matches that proven pattern instead. */}
        <Script id="clarity-init" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
                c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
                t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
                y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "zv303wpltz");
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-BDTVFDLTDK"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-BDTVFDLTDK');
          `}
        </Script>
        {/* Site2CRM AI chat widget (Asana: Integrate Site2CRM to Brand Iron
            and Sage Websites). Site2CRM is lead capture only - it does not
            identify anonymous visitors - so the earlier form-widget script
            (no container, captured nothing) is replaced by this site-wide
            chat bubble. Widget is configured in site2crm.io > AI Chat Widget
            ("Brand Iron"); leads sync from there via Zapier to SharpSpring. */}
        <Script
          src="https://api.site2crm.io/api/public/chat-widget/widget.js"
          data-widget-key="wgt_efIAQyom6ZvR6LFLN27sKA"
          strategy="afterInteractive"
        />
        <OrganizationSchema />
        <WebSiteSchema />
        <ChunkErrorRecovery />
        <AttributionCapture />
        <SharpSpringTracking />
        <PromoOfferPopup />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
