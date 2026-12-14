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
// Shows again on every visit if just closed (per Dec 2026 team discussion -
// someone who dismisses it without redeeming should still see it next time
// they're back). DISMISSED_KEY only gets set once the form is actually
// submitted, so it stops nagging people who already claimed the offer.
const OFFER_END = new Date("2027-01-16T00:00:00");
const DISMISSED_KEY = "bi-promo-25-dismissed";
const SUPPRESSED_ROUTES = ["/growth-review/", "/ai-visibility-audit/", "/contact/"];
const SHOW_DELAY_MS = 12000;
// Guards against exit-intent firing within the first few seconds of a page
// load - a visitor's cursor often passes near the top of the viewport while
// reaching for the URL bar right after a page loads, which made the popup
// feel like it fired "instantly" sometimes and only at the full 12s other
// times. This keeps the behavior consistent: never before this, then
// whichever of the timer or exit-intent comes first.
const MIN_EXIT_INTENT_DELAY_MS = 4000;

export default function PromoOfferPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const suppressed = SUPPRESSED_ROUTES.includes(pathname);

  useEffect(() => {
    if (suppressed) return;
    if (new Date() > OFFER_END) return;
    let dismissed = false;
    try {
      dismissed = localStorage.getItem(DISMISSED_KEY) === "1";
    } catch {}
    if (dismissed) return;

    let shown = false;
    let exitIntentArmed = false;
    const show = () => {
      if (shown) return;
      shown = true;
      setOpen(true);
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
    setOpen(false);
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
        localStorage.setItem(DISMISSED_KEY, "1");
      } catch {}
    } else {
      setError(result?.error || "Something went wrong sending your request. Please try again or email us directly.");
    }
  }

  if (!open || suppressed) return null;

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
