"use client";
import { useEffect } from "react";
import { captureAttribution } from "@/lib/attribution";

// Mounted once, site-wide, in the root layout - records first-touch UTM
// params/referrer/landing page before any form on the site could be
// submitted, so every lead carries where it actually came from.
export default function AttributionCapture() {
  useEffect(() => { captureAttribution(); }, []);
  return null;
}
