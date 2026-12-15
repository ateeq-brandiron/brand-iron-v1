"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useEscapeClose } from "./useEscapeClose";
import { labelStyle, inputStyle, modalCloseButtonStyle } from "./modalFormStyles";
import { getAttribution } from "@/lib/attribution";

// Site-wide "Holiday Present" lead-capture pop-up - 25% off Brand Iron
// Premium, per the Dec 8 weekly review (renamed/rescoped from the earlier
// "any service" framing once the team settled on a single Premium-only
// offer running mid-Dec through Jan 15). Hard-stops after OFFER_END so it
// never lingers past the promotion. Suppressed on routes that already are
// their own lead-capture flow, so it doesn't compete with a dedicated form.
//
// Collapsible-drawer behavior per Olivia's Dec 14 call feedback: closing the
// full card (X, Escape, "No thanks") no longer hides it outright - it
// shrinks to a small floating tab that stays on screen so anyone who wants
// to come back to the offer can, without the full card reappearing and
// blocking the page again. The tab persists across visits once collapsed
// (matches the old WordPress site's behavior Katrina described) until
// either the form is submitted (STATE_KEY -> "converted", gone for good) or
// OFFER_END passes.
const OFFER_END = new Date("2027-01-16T00:00:00");
const STATE_KEY = "bi-promo-25-state"; // undefined | "collapsed" | "converted"
const SUPPRESSED_ROUTES = ["/growth-review/", "/ai-visibility-audit/", "/contact/"];
const SHOW_DELAY_MS = 12000;
// Guards against exit-intent firing within the first few seconds of a page
// load - a visitor's cursor often passes near the top of the viewport while
// reaching for the URL bar right after a page loads, which made the popup
// feel like it fired "instantly" sometimes and only at the full 12s other
// times. This keeps the behavior consistent: never before this, then
// whichever of the timer or exit-intent comes first.
const MIN_EXIT_INTENT_DELAY_MS = 4000;

type View = "hidden" | "collapsed" | "expanded";

export default function PromoOfferPopup() {
  const pathname = usePathname();
  const [view, setView] = useState<View>("hidden");
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const suppressed = SUPPRESSED_ROUTES.includes(pathname);

  useEffect(() => {
    if (suppressed) return;
    if (new Date() > OFFER_END) return;
    let state: string | null = null;
    try {
      state = localStorage.getItem(STATE_KEY);
    } catch {}

    if (state === "converted") return;
    if (state === "collapsed") {
      setView("collapsed");
      return;
    }

    // Never seen yet - run the timer/exit-intent dance once to show the
    // full card the first time.
    let shown = false;
    let exitIntentArmed = false;
    const show = () => {
      if (shown) return;
      shown = true;
      setView("expanded");
    };

    const timer = window.setTimeout(show, SHOW_DELAY_MS);
    const armTimer = window.setTimeout(() => { exitIntentArmed = true; }, MIN_EXIT_INTENT_DELAY_MS);

    // Exit-intent: mouse leaving toward the top of the viewport (desktop only -
    // the timer above is what actually reaches mobile visitors).
    const onMouseOut = (e: MouseEvent) => {
      if (exitIntentArmed && e.clientY <= 0) show();
    };
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(armTimer);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [suppressed]);

  function dismiss() {
    // Escape is listened for globally - ignore it unless the full card is
    // actually open, so it can't spawn the collapsed tab out of nowhere.
    if (view !== "expanded") return;
    // Already converted (viewing the "You're In!" step) - nothing left to
    // offer, so this closes for good instead of collapsing to a tab.
    if (step === 2) {
      setView("hidden");
      return;
    }
    setView("collapsed");
    try {
      localStorage.setItem(STATE_KEY, "collapsed");
    } catch {}
  }

  function expand() {
    setView("expanded");
  }

  useEscapeClose(dismiss);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const result = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        interest: "Holiday Present - 25% Off Brand Iron Premium",
        formId: "promo_25_off",
        ...getAttribution(),
      }),
    }).then(res => res.json()).catch(() => null);

    setSubmitting(false);
    if (result?.success) {
      setStep(2);
      try {
        localStorage.setItem(STATE_KEY, "converted");
      } catch {}
    } else {
      setError(result?.error || "Something went wrong sending your request. Please try again or email us directly.");
    }
  }

  if (view === "hidden" || suppressed) return null;

  if (view === "collapsed") {
    return (
      <button
        onClick={expand}
        aria-label="Reopen 25% off offer"
        style={{
          // Bottom-left, not bottom-right, so it never overlaps the
          // Site2CRM chat widget bubble (bottom-right) - that widget's
          // footprint changes size (collapsed bubble vs. open panel,
          // unread badge), so stacking above it would risk overlapping
          // again rather than avoiding the conflict outright.
          position: "fixed", left: 20, bottom: 20, zIndex: 9999,
          display: "flex", alignItems: "center", gap: 8,
          padding: "14px 20px", borderRadius: 999,
          background: "#0F1B2D", border: "1px solid rgba(216,115,7,0.45)",
          boxShadow: "0 12px 32px rgba(0,0,0,0.35)",
          color: "#FFFFFF", cursor: "pointer",
          fontFamily: "var(--font-montserrat), sans-serif", fontSize: 13, fontWeight: 700,
          letterSpacing: "0.04em", transition: "transform 0.2s, border-color 0.2s",
          animation: "scaleIn 0.25s ease-out",
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = "#d87307"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.borderColor = "rgba(216,115,7,0.45)"; }}
      >
        <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#d87307", flexShrink: 0 }} />
        25% Off Brand Iron Premium →
      </button>
    );
  }

  return (
    <div
      style={{
        position: "fixed", inset: 0, zIndex: 9999,
        background: "rgba(8,16,36,0.85)", backdropFilter: "blur(6px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "24px", overflowY: "auto",
      }}
      onClick={e => { if (e.target === e.currentTarget) dismiss(); }}
    >
      <div style={{
        background: "#0F1B2D", borderRadius: 16, maxWidth: 460, width: "100%",
        border: "1px solid rgba(216,115,7,0.30)", boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
        position: "relative", overflow: "hidden",
        animation: "scaleIn 0.3s ease-out",
      }}>
        <div style={{ height: 3, background: "linear-gradient(to right, transparent, #d87307, transparent)" }} />

        <button onClick={dismiss} aria-label="Close" style={modalCloseButtonStyle}
          onMouseEnter={e => (e.currentTarget.style.background = "rgba(216,115,7,0.30)")}
          onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
        >×</button>

        <div style={{ padding: "36px 36px 40px", textAlign: "center" }}>
          {step === 1 ? (
            <>
              <p style={{ fontFamily: "var(--font-montserrat), sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "#d87307", marginBottom: 10 }}>
                Holiday Offer · Ends January 15
              </p>
              <h2 style={{ fontFamily: "var(--font-burford-black), sans-serif", fontSize: "clamp(26px, 4vw, 36px)", fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.04em", color: "#FFFFFF", lineHeight: 1.1, marginBottom: 10 }}>
                25% Off Brand Iron Premium
              </h2>
              <p style={{ fontFamily: "var(--font-montserrat), sans-serif", fontSize: 14, color: "rgba(255,255,255,0.65)", lineHeight: 1.7, marginBottom: 26 }}>
                Lock in 25% off Brand Iron Premium, our flagship brand strategy, website, and GTM engagement, booked before January 15. Drop your info below and we&apos;ll send your code and next steps.
              </p>

              <form onSubmit={handleSubmit} style={{ textAlign: "left" }}>
                <div style={{ marginBottom: 14 }}>
                  <label style={labelStyle}>Full Name *</label>
                  <input required value={name} onChange={e => setName(e.target.value)} style={inputStyle} placeholder="Your name" />
                </div>
                <div style={{ marginBottom: 22 }}>
                  <label style={labelStyle}>Email Address *</label>
                  <input required type="email" value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} placeholder="you@company.com" />
                </div>

                {error && (
                  <p style={{ fontFamily: "var(--font-montserrat), sans-serif", fontSize: 13, color: "#ff8a80", lineHeight: 1.5, marginBottom: 14 }}>{error}</p>
                )}
                <button type="submit" disabled={submitting} style={{
                  width: "100%", padding: "17px 32px",
                  background: submitting ? "rgba(216,115,7,0.50)" : "#d87307",
                  color: "#FFFFFF", border: "none", borderRadius: 8,
                  fontFamily: "var(--font-montserrat), sans-serif", fontSize: 14, fontWeight: 700,
                  letterSpacing: "0.12em", textTransform: "uppercase", cursor: submitting ? "default" : "pointer",
                  transition: "background 0.2s",
                }}>
                  {submitting ? "Submitting…" : "Claim My 25% Off →"}
                </button>
                <button type="button" onClick={dismiss} style={{
                  width: "100%", marginTop: 12, padding: "10px", background: "transparent", border: "none",
                  color: "rgba(255,255,255,0.45)", fontFamily: "var(--font-montserrat), sans-serif", fontSize: 12,
                  cursor: "pointer", textDecoration: "underline",
                }}>
                  No thanks
                </button>
              </form>
            </>
          ) : (
            <div style={{ padding: "8px 0 4px" }}>
              <div style={{ width: 64, height: 64, borderRadius: "50%", background: "rgba(216,115,7,0.15)", border: "2px solid #d87307", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                  <path d="M20 6L9 17l-5-5" stroke="#d87307" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h2 style={{ fontFamily: "var(--font-burford-black), sans-serif", fontSize: 26, fontWeight: 400, textTransform: "uppercase", letterSpacing: "0.06em", color: "#FFFFFF", marginBottom: 12 }}>
                You&apos;re In!
              </h2>
              <p style={{ fontFamily: "var(--font-montserrat), sans-serif", fontSize: 15, color: "rgba(255,255,255,0.75)", lineHeight: 1.75, marginBottom: 8 }}>
                Our team will follow up within 1 business day with your 25% off code and next steps.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
