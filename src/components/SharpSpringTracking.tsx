"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

declare global {
  interface Window {
    _ss?: unknown[];
  }
}

// Re-fires a SharpSpring page view on every client-side route change. The
// base script below only tracks the very first page load; without this,
// every visit past the first would look like a single-page session to
// SharpSpring, since Next.js navigation never reloads the page. This
// mirrors the same "push a pageview command again on each route change"
// pattern every other command-queue tracker (classic Google Analytics,
// HubSpot's _hsq, Matomo) uses for SPA tracking.
function SharpSpringRouteTracker() {
  const pathname = usePathname();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      // Base script's own _trackPageView call already covers this load.
      isFirstRender.current = false;
      return;
    }
    window._ss = window._ss || [];
    window._ss.push(["_trackPageView"]);
  }, [pathname]);

  return null;
}

export default function SharpSpringTracking() {
  return (
    <>
      <Script id="sharpspring-tracking" strategy="afterInteractive">
        {`
          var _ss = _ss || [];
          _ss.push(['_setDomain', 'https://koi-3QNA7ZV6LE.marketingautomation.services/net']);
          _ss.push(['_setAccount', 'KOI-4J8CHGS336']);
          _ss.push(['_trackPageView']);
          (function() {
            var ss = document.createElement('script');
            ss.type = 'text/javascript'; ss.async = true;
            ss.src = 'https://koi-3QNA7ZV6LE.marketingautomation.services/client/ss.js?ver=2.4.1';
            var scr = document.getElementsByTagName('script')[0];
            scr.parentNode.insertBefore(ss, scr);
          })();
        `}
      </Script>
      <SharpSpringRouteTracker />
    </>
  );
}
