"use client";
import AuditForm from "./AuditForm";
import { useEscapeClose } from "./useEscapeClose";
import { modalCloseButtonStyle } from "./modalFormStyles";

export default function AuditModal({ onClose }: { onClose: () => void }) {
  useEscapeClose(onClose);
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 9999,
      background: "rgba(8,16,36,0.85)", backdropFilter: "blur(6px)",
      display: "flex", alignItems: "flex-start", justifyContent: "center",
      padding: "40px 24px", overflowY: "auto",
    }} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div style={{
        background: "#0F1B2D", borderRadius: 16, maxWidth: 680, width: "100%",
        border: "1px solid rgba(216,115,7,0.30)", boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
        position: "relative", overflow: "hidden",
      }}>
        {/* Copper top accent */}
        <div style={{ height: 3, background: "linear-gradient(to right, transparent, #d87307, transparent)" }} />

        {/* Close button */}
        <button onClick={onClose} aria-label="Close" style={modalCloseButtonStyle}
        onMouseEnter={e => (e.currentTarget.style.background = "rgba(216,115,7,0.30)")}
        onMouseLeave={e => (e.currentTarget.style.background = "rgba(255,255,255,0.08)")}
        >×</button>

        <div style={{ padding: "36px 40px 40px" }}>
          <AuditForm onClose={onClose} />
        </div>
      </div>
    </div>
  );
}
