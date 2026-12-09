"use client";
import { useState } from "react";

const iconButtonStyle: React.CSSProperties = {
  width: 32, height: 32, borderRadius: "50%",
  background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)",
  display: "flex", alignItems: "center", justifyContent: "center",
  transition: "background 0.2s", cursor: "pointer", flexShrink: 0,
};

function HoverIcon({ label, onClick, href, children }: { label: string; onClick?: () => void; href?: string; children: React.ReactNode }) {
  const props = {
    "aria-label": label,
    style: iconButtonStyle,
    onMouseEnter: (e: React.MouseEvent) => ((e.currentTarget as HTMLElement).style.background = "rgba(216,115,7,0.5)"),
    onMouseLeave: (e: React.MouseEvent) => ((e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.12)"),
  };
  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
  }
  return <button type="button" onClick={onClick} {...props}>{children}</button>;
}

export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  }

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ fontFamily: "var(--font-montserrat), sans-serif", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(255,255,255,0.45)" }}>
        Share
      </span>
      <HoverIcon label="Share on LinkedIn" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4V9h4v2a6 6 0 0 1 2-2z" fill="white"/><rect x="2" y="9" width="4" height="13" fill="white"/><circle cx="4" cy="4" r="2" fill="white"/></svg>
      </HoverIcon>
      <HoverIcon label="Share on X" href={`https://x.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
      </HoverIcon>
      <HoverIcon label="Share on Facebook" href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
      </HoverIcon>
      <HoverIcon label="Copy link" onClick={handleCopy}>
        {copied
          ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          : <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M10 13a5 5 0 0 0 7.07 0l2.83-2.83a5 5 0 0 0-7.07-7.07L11.5 4.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14 11a5 5 0 0 0-7.07 0l-2.83 2.83a5 5 0 0 0 7.07 7.07L12.5 19.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
      </HoverIcon>
    </div>
  );
}
