"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

const confirmationByInterest: Record<string, string> = {
  "AI Visibility Audit (SEO/AEO)": "Your AI Visibility Audit is in the queue - results will be ready within 24 hours.",
  "GTM Growth Review": "Your GTM Growth Review is in the queue - results will be ready within 24 hours.",
};
const defaultConfirmation = "A member of our team will be in touch within one business day.";

// useSearchParams() forces this piece to bail out to client-side rendering during
// static generation, so it's isolated behind a Suspense boundary below.
function ThankYouContent() {
  const searchParams = useSearchParams();
  const interest = searchParams.get("interest") || "";
  const [message, setMessage] = useState(defaultConfirmation);

  useEffect(() => {
    setMessage(confirmationByInterest[interest] || defaultConfirmation);
  }, [interest]);

  // Fires once per page view (not tied to the interest-lookup effect above,
  // which can re-run) so a lead conversion is counted exactly once per
  // successful form submission landing here.
  useEffect(() => {
    try {
      window.gtag?.("event", "generate_lead", {
        lead_type: interest || "general_inquiry",
      });
    } catch {}
  }, []);

  return (
    <section style={{ background: "#F5F0E8", minHeight: "70vh", display: "flex", alignItems: "center", padding: "140px 24px 80px" }}>
      <div style={{ maxWidth: 560, margin: "0 auto", textAlign: "center", background: "#FFFFFF", border: "1px solid #EEEBE7", borderRadius: 12, padding: "48px 40px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
        <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#d87307", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <h1 style={{ fontFamily: "var(--font-burford-black), sans-serif", fontWeight: 900, fontSize: "clamp(26px, 4vw, 36px)", textTransform: "uppercase", letterSpacing: "0.03em", color: "#1a1a1a", marginBottom: 16 }}>
          Message Received
        </h1>
        <p style={{ fontSize: 16, lineHeight: 1.75, color: "#555", marginBottom: 32 }}>{message}</p>
        <Link href="/" className="cta-btn-primary" style={{
          display: "inline-block", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 700, fontSize: 13,
          letterSpacing: "0.12em", textTransform: "uppercase", textDecoration: "none",
          background: "#d87307", color: "#FFFFFF", padding: "15px 36px", borderRadius: 6,
          transition: "background 0.2s",
        }}>
          Back to Home
        </Link>
        <style>{`.cta-btn-primary:hover { background: #c46305 !important; }`}</style>
      </div>
    </section>
  );
}

export default function ThankYouPage() {
  return (
    <main>
      <Suspense fallback={null}>
        <ThankYouContent />
      </Suspense>
    </main>
  );
}
