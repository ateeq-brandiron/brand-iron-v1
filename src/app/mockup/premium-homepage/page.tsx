"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import GrowthReviewForm from "@/components/GrowthReviewForm";

// INTERNAL MOCKUP — not the live homepage, not linked from anywhere on the
// site, noindexed (see layout.tsx). Built from the hero/form-up-top
// direction discussed in #bi-internal-team Dec 15-18: Shelly's wireframe
// reference (lead form in the hero, proof right below, "What's holding you
// back" problem framing, real-results proof, closing CTA) plus Ateeq's
// follow-up - the hero form IS the Free Growth Check (one CTA instead of
// three), with a proof strip right under it and the site's real "Forging
// Brands. Driving Revenue." messaging kept rather than generic wireframe
// copy. Everything below the fold reuses real, already-live homepage
// content (trust bar, client logos, "Why Great Companies..." card) rather
// than inventing new copy, so what's being tested is specifically the
// hero's lead-capture approach, not a wholesale rewrite.

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

const clientLogos = [
  { name: "AARDEX Real Estate", logo: "/images/client-logos/aardex-real-estate-logo.png" },
  { name: "Artistic Roofing Systems", logo: "/images/client-logos/artistic-roofing-systems-logo.png" },
  { name: "Ascendancy MC", logo: "/images/client-logos/ascendancy-mc-inc-logo.png" },
  { name: "Cities Project Global", logo: "/images/client-logos/cities-project-global-logo.svg" },
  { name: "Lift Out Capital", logo: "/images/client-logos/lift-out-capital-logo.png" },
  { name: "Offen Petroleum", logo: "/images/client-logos/offen-petroleum-logo.png" },
  { name: "Bellwether", logo: "/images/portfolio/bellwether/bellwether-logo-transparent.png" },
  { name: "Sage Professional Services", logo: "/images/client-logos/sage-logo.png" },
  { name: "Real International", logo: "/images/client-logos/real-international-logo.png" },
  { name: "Haefele Flanagan Consulting", logo: "/images/client-logos/haefele-flanagan-consulting-logo.svg" },
  { name: "Strike Flyers", logo: "/images/client-logos/strike-flyers-logo.svg" },
  { name: "MSP Platform Accelerator", logo: "/images/client-logos/msp-platform-accelerator-logo.png" },
  { name: "Innovatix Technology Partners", logo: "/images/client-logos/innovatix-technology-partners-logo.png" },
  { name: "PUR Evergreen", logo: "/images/client-logos/pur-evergreen-logo.png" },
  { name: "Volition Hospitality", logo: "/images/client-logos/volition-hospitality-logo.png" },
  { name: "Massive Networks", logo: "/images/client-logos/massive-networks-logo.png" },
  { name: "ScamRocket", logo: "/images/client-logos/scamrocket-logo.png" },
  { name: "Maadaadizi", logo: "/images/client-logos/maadaadizi-logo.png" },
  { name: "Black Lake Capital", logo: "/images/client-logos/black-lake-capital-logo.png" },
  { name: "Blendification", logo: "/images/client-logos/blendification-logo.png" },
  { name: "US Transport", logo: "/images/client-logos/us-transport-logo.png" },
  { name: "FRD Legacy Advisors", logo: "/images/client-logos/frd-legacy-advisors-logo.png" },
  { name: "Worldwide Vintage Autos", logo: "/images/client-logos/worldwide-vintage-autos-logo.png" },
  { name: "CESA", logo: "/images/client-logos/cesa-logo.png" },
  { name: "Silver Stag Brewing", logo: "/images/client-logos/silver-stag-brewing-logo.png" },
];

const trustStats = [
  { num: "50+", label: "Brands Supported" },
  { num: "150,000+", label: "Investor Network" },
  { num: "AI-First", label: "Growth Strategies" },
  { num: "Brand Strategy", label: "GTM • Revenue Engineering" },
];

const realResults = [
  { client: "Center6 & InformXL", value: "450%", label: "Increase in software sales over three years", href: "/case-studies/center6-informxl/" },
  { client: "Garbanzo", value: "37%", label: "Increase in revenue across 16 Colorado stores", href: "/case-studies/garbanzo/" },
  { client: "Black Lake Capital", value: "10x", label: "Cash-on-cash returns on exited investments", href: "/case-studies/black-lake-capital/" },
];

export default function PremiumHomepageMockup() {
  const { ref: trustRef, inView: trustInView } = useInView();
  const { ref: resultsRef, inView: resultsInView } = useInView();

  return (
    <main>
      {/* Internal-only banner so this is never mistaken for the live site */}
      <div style={{ background: "#1a1a1a", color: "#f0a860", textAlign: "center", padding: "8px 16px", fontFamily: "var(--font-montserrat), sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>
        Internal Mockup — Hero Form Direction — Not the Live Site
      </div>

      {/* ── HERO: form up top, one clear CTA ─────────────────── */}
      <section className="mockup-hero-section" style={{ position: "relative", minHeight: "100vh", overflow: "hidden" }}>
        <video
          src="/videos/home/home-hero.mp4"
          aria-label="Rustic wooden barn in a green field beneath a dramatic sunset sky, representing Brand Iron's growth marketing agency roots"
          autoPlay muted loop playsInline preload="auto"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }}
        />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.65) 100%)" }} />

        <div className="mockup-hero-grid" style={{ position: "relative", zIndex: 1, maxWidth: 1200, margin: "0 auto", padding: "160px 24px 80px", display: "grid", gridTemplateColumns: "1.05fr 0.95fr", gap: 48, alignItems: "center" }}>

          {/* LEFT: headline + secondary link */}
          <div>
            <h1 style={{
              fontFamily: "var(--font-burford-inline), sans-serif",
              fontSize: "clamp(36px, 5.5vw, 76px)", fontWeight: 400,
              textTransform: "uppercase", letterSpacing: "0.02em",
              color: "#FFFFFF", lineHeight: 0.95, marginBottom: 20,
              filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.4))",
            }}>
              Forging Brands.<br />Driving Revenue.
            </h1>
            <p style={{
              fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 600,
              fontSize: "clamp(15px, 1.6vw, 18px)", lineHeight: 1.7, color: "rgba(255,255,255,0.88)",
              maxWidth: 480, marginBottom: 28, textShadow: "0 1px 8px rgba(0,0,0,0.5)",
            }}>
              Helping organizations become discoverable, trusted, and chosen in today&apos;s AI-driven buying landscape.
            </p>
            <Link href="/services/" style={{
              fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 700, fontSize: 13,
              letterSpacing: "0.1em", textTransform: "uppercase",
              color: "#FFFFFF", textDecoration: "underline", textUnderlineOffset: 3,
              textShadow: "0 1px 8px rgba(0,0,0,0.5)",
            }}>
              Explore Our Services →
            </Link>
          </div>

          {/* RIGHT: the hero form IS the Free Growth Check - one CTA, not three */}
          <div style={{
            background: "#0F1B2D", borderRadius: 16, padding: "32px 32px 36px",
            border: "1px solid rgba(216,115,7,0.30)", boxShadow: "0 32px 80px rgba(0,0,0,0.5)",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: "linear-gradient(to right, transparent, #d87307, transparent)" }} />
            <GrowthReviewForm />
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .mockup-hero-grid { grid-template-columns: 1fr !important; padding-top: 120px !important; }
          }
        `}</style>
      </section>

      {/* ── PROOF: trust stats right under the hero ──────────── */}
      <section style={{ background: "#FFFFFF", padding: "48px 24px 24px" }}>
        <div ref={trustRef} style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "var(--font-burford-black), sans-serif", fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.03em", color: "#1a1a1a", lineHeight: 1.25, marginBottom: 32, textAlign: "center" }}>
            Trusted by founders, executives, and growth-focused organizations.
          </h2>
          <div className="mockup-trust-stats" style={{ display: "flex", gap: "20px 32px", justifyContent: "center", flexWrap: "wrap" }}>
            {trustStats.map(({ num, label }, i) => (
              <div key={label} className={`reveal${trustInView ? " visible" : ""}`} style={{ textAlign: "center", transitionDelay: `${i * 0.08}s`, minWidth: 160 }}>
                <p style={{ fontFamily: "var(--font-burford-black), sans-serif", fontSize: 25, fontWeight: 900, color: "#1a1a1a", letterSpacing: "0.02em", lineHeight: 1.15 }}>{num}</p>
                <p style={{ fontFamily: "var(--font-montserrat), sans-serif", fontSize: 14, color: "#555", fontWeight: 500, marginTop: 4 }}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLIENT LOGO MARQUEE (reused from the live homepage) ── */}
      <section style={{ background: "#F7F4EE", padding: "24px 0 30px" }}>
        <h2 style={{ textAlign: "center", fontFamily: "var(--font-burford-black), sans-serif", fontWeight: 900, fontSize: "clamp(24px, 3.5vw, 44px)", textTransform: "uppercase", letterSpacing: "0.03em", lineHeight: 1.25, color: "#1a1a1a", marginBottom: 28 }}>
          Trusted By Growing Brands
        </h2>
        <div className="client-logo-marquee" style={{ width: "100vw", marginLeft: "calc(50% - 50vw)" }}>
          <div className="client-logo-track">
            {[...clientLogos, ...clientLogos].map((c, i) => (
              <div key={`${c.name}-${i}`} className="logo-card logo-card-mono" style={{ position: "relative" }}>
                <img loading="lazy" src={c.logo} alt={c.name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHAT'S HOLDING YOU BACK ──────────────────────────── */}
      <section style={{ position: "relative", overflow: "hidden", minHeight: 320 }}>
        <Image loading="lazy" src="/images/home/home-competition-banner.jpg" alt="" fill sizes="100vw" style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.18)" }} />
        <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 320, padding: "44px 24px" }}>
          <div style={{ background: "#FFFFFF", maxWidth: 720, width: "100%", padding: "48px 56px", borderRadius: 16, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
            <h2 style={{ fontFamily: "var(--font-burford-black), sans-serif", fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.03em", color: "#1a1a1a", lineHeight: 1.1, marginBottom: 20 }}>
              What&apos;s Holding Your Business Back?
            </h2>
            <p style={{ fontFamily: "var(--font-montserrat), sans-serif", fontSize: 14, lineHeight: 1.8, color: "#444" }}>
              Not enough visibility? Inconsistent leads? A marketing plan that isn&apos;t pulling its weight? Most organizations don&apos;t have a product problem or a talent problem — they have an alignment problem between brand, marketing, sales, and technology. We&apos;ll uncover the gaps and build a strategy to move your business forward.
            </p>
          </div>
        </div>
      </section>

      {/* ── REAL RESULTS ─────────────────────────────────────── */}
      <section style={{ background: "#FFFFFF", padding: "80px 24px" }}>
        <div ref={resultsRef} style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "var(--font-burford-black), sans-serif", fontSize: "clamp(24px, 3.5vw, 44px)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.03em", color: "#1a1a1a", lineHeight: 1.25, marginBottom: 12, textAlign: "center" }}>
            Real Results
          </h2>
          <p style={{ fontFamily: "var(--font-montserrat), sans-serif", fontSize: 16, color: "#666", textAlign: "center", marginBottom: 48 }}>
            See how we&apos;ve helped businesses like yours gain traction, grow revenue, and win in their market.
          </p>
          <div className="mockup-results-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {realResults.map(({ client, value, label, href }, i) => (
              <Link key={client} href={href} className={`reveal${resultsInView ? " visible" : ""}`} style={{
                display: "block", background: "#F9F8F6", border: "1px solid #EEEBE7", borderRadius: 14,
                padding: "32px 28px", textDecoration: "none", transitionDelay: `${i * 0.08}s`,
              }}>
                <p style={{ fontFamily: "var(--font-burford-black), sans-serif", fontSize: 40, fontWeight: 900, color: "#d87307", marginBottom: 10 }}>{value}</p>
                <p style={{ fontFamily: "var(--font-montserrat), sans-serif", fontSize: 14, color: "#444", lineHeight: 1.6, marginBottom: 14 }}>{label}</p>
                <p style={{ fontFamily: "var(--font-montserrat), sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#1a1a1a" }}>{client} →</p>
              </Link>
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 900px) {
            .mockup-results-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── CLOSING CTA ──────────────────────────────────────── */}
      <section style={{ background: "#0A1220", padding: "80px 24px", textAlign: "center" }}>
        <h2 style={{ fontFamily: "var(--font-burford-black), sans-serif", fontSize: "clamp(24px, 3.5vw, 40px)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "0.02em", color: "#FFFFFF", marginBottom: 16 }}>
          Ready for Your Free Growth Check?
        </h2>
        <p style={{ fontFamily: "var(--font-montserrat), sans-serif", fontSize: 16, color: "rgba(255,255,255,0.7)", marginBottom: 28, maxWidth: 480, marginLeft: "auto", marginRight: "auto" }}>
          Discover where you&apos;re losing opportunities and get a clear, actionable plan to grow.
        </p>
        <Link href="/growth-review/" style={{
          display: "inline-block", fontFamily: "var(--font-montserrat), sans-serif", fontWeight: 700, fontSize: 13,
          letterSpacing: "0.14em", textTransform: "uppercase",
          background: "#d87307", color: "#FFFFFF", padding: "16px 40px", borderRadius: 6,
          textDecoration: "none",
        }}>
          Get My Growth Check →
        </Link>
      </section>
    </main>
  );
}
