const STORAGE_KEY = "bi-attribution";

export type Attribution = {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  referrer?: string;
  landingPage?: string;
};

// Captures first-touch campaign attribution for this browser tab/session:
// the UTM params, referrer and landing page of whichever page the visitor
// first arrived on. Called once on initial page load; never overwrites an
// existing value, so clicking into other pages on the site before
// converting doesn't erase the campaign that actually brought them here.
export function captureAttribution() {
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const attribution: Attribution = {
      utmSource: params.get("utm_source") || undefined,
      utmMedium: params.get("utm_medium") || undefined,
      utmCampaign: params.get("utm_campaign") || undefined,
      utmTerm: params.get("utm_term") || undefined,
      utmContent: params.get("utm_content") || undefined,
      referrer: document.referrer || undefined,
      landingPage: window.location.pathname + window.location.search,
    };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(attribution));
  } catch {}
}

// Reads the stored first-touch attribution so a form submission can include
// it in its payload. Returns {} if nothing was captured (e.g. storage
// blocked or the capture component never mounted before submission).
export function getAttribution(): Attribution {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
