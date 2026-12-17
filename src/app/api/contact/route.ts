// Forwards contact-form submissions to SharpSpring as a new/updated lead.
// SharpSpring's secret key must stay server-side, so this route exists purely
// so the client never talks to SharpSpring directly (see src/app/contact/page.tsx).
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) {
    return Response.json(
      { success: false, error: "We couldn't read your submission. Please refresh the page and try again." },
      { status: 400 }
    );
  }
  const {
    name, email, company, phone, size, interest, investment, timeline, message, formId,
    utmSource, utmMedium, utmCampaign, utmTerm, utmContent, referrer, landingPage,
  } = body;

  // Name and email are the only fields this route truly requires - name a
  // missing field explicitly rather than a generic "invalid form" message,
  // so a visitor can fix it and resubmit without guessing. The newsletter
  // signup (footer) only ever collects an email address, so it's the one
  // form exempt from the name requirement.
  const missing: string[] = [];
  if (formId !== "newsletter" && (!name || !String(name).trim())) missing.push("your name");
  if (!email || !String(email).trim()) missing.push("your email address");
  if (missing.length > 0) {
    return Response.json(
      { success: false, error: `Please enter ${missing.join(" and ")} to continue.` },
      { status: 400 }
    );
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
    return Response.json(
      { success: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const accountID = process.env.SHARPSPRING_ACCOUNT_ID;
  const secretKey = process.env.SHARPSPRING_SECRET_KEY;

  // Each source form declares its own formId (see src/app/contact/page.tsx,
  // src/components/AuditModal.tsx, src/components/GrowthReviewModal.tsx,
  // src/components/WebsiteInquiryModal.tsx, src/components/OutboundStrategyReviewModal.tsx,
  // src/components/RevenueStrategistModal.tsx, src/components/PromoOfferPopup.tsx). Each
  // one maps to its own SharpSpring list and campaign below; a form whose
  // env vars aren't set falls back to the general-inquiry list/campaign
  // rather than being dropped.
  const FORM_LABELS: Record<string, string> = {
    general_inquiry: "General Inquiry",
    ai_visibility_audit: "AI Visibility Audit",
    gtm_growth_review: "GTM Growth Review",
    website_inquiry: "Website Inquiry",
    branding_proposal: "Branding Proposal",
    outbound_strategy_review: "Outbound Strategy Review",
    revenue_strategist_review: "Revenue Engineering Strategist Review",
    promo_25_off: "Year-End 25% Off Promo",
    newsletter: "Newsletter Signup",
  };
  const formLabel = FORM_LABELS[formId as string] || "Website Form";

  const LIST_ID_BY_FORM: Record<string, string | undefined> = {
    general_inquiry: process.env.SHARPSPRING_CONTACT_FORM_LIST_ID,
    ai_visibility_audit: process.env.SHARPSPRING_AI_VISIBILITY_LIST_ID,
    gtm_growth_review: process.env.SHARPSPRING_GTM_GROWTH_REVIEW_LIST_ID,
    website_inquiry: process.env.SHARPSPRING_WEBSITE_INQUIRY_LIST_ID,
    branding_proposal: process.env.SHARPSPRING_BRANDING_PROPOSAL_LIST_ID,
    outbound_strategy_review: process.env.SHARPSPRING_OUTBOUND_STRATEGY_REVIEW_LIST_ID,
    revenue_strategist_review: process.env.SHARPSPRING_REVENUE_STRATEGIST_LIST_ID,
    promo_25_off: process.env.SHARPSPRING_PROMO_25_OFF_LIST_ID,
    newsletter: process.env.SHARPSPRING_NEWSLETTER_LIST_ID,
  };
  const listID = LIST_ID_BY_FORM[formId as string] || process.env.SHARPSPRING_CONTACT_FORM_LIST_ID;

  const CAMPAIGN_ID_BY_FORM: Record<string, string | undefined> = {
    general_inquiry: process.env.SHARPSPRING_CONTACT_FORM_CAMPAIGN_ID,
    ai_visibility_audit: process.env.SHARPSPRING_AI_VISIBILITY_CAMPAIGN_ID,
    gtm_growth_review: process.env.SHARPSPRING_GTM_GROWTH_REVIEW_CAMPAIGN_ID,
    website_inquiry: process.env.SHARPSPRING_WEBSITE_INQUIRY_CAMPAIGN_ID,
    branding_proposal: process.env.SHARPSPRING_BRANDING_PROPOSAL_CAMPAIGN_ID,
    outbound_strategy_review: process.env.SHARPSPRING_OUTBOUND_STRATEGY_REVIEW_CAMPAIGN_ID,
    revenue_strategist_review: process.env.SHARPSPRING_REVENUE_STRATEGIST_CAMPAIGN_ID,
    promo_25_off: process.env.SHARPSPRING_PROMO_25_OFF_CAMPAIGN_ID,
    newsletter: process.env.SHARPSPRING_NEWSLETTER_CAMPAIGN_ID,
  };
  const campaignID = CAMPAIGN_ID_BY_FORM[formId as string] || process.env.SHARPSPRING_CONTACT_FORM_CAMPAIGN_ID;

  if (!accountID || !secretKey) {
    console.error("[api/contact] SHARPSPRING_ACCOUNT_ID / SHARPSPRING_SECRET_KEY missing from process.env at request time");
    return Response.json(
      { success: false, error: "We're unable to submit your request right now. Please email us directly at contact@brandiron.net and we'll follow up personally." },
      { status: 500 }
    );
  }

  const trimmedName = name ? String(name).trim() : "";
  const [firstName, ...rest] = trimmedName ? trimmedName.split(/\s+/) : [""];
  const lastName = rest.join(" ") || firstName;

  // Company size, interest, investment range, and timeline aren't standard
  // SharpSpring lead fields - until real custom-field system names are
  // supplied from the account (Setup > Edit Fields), fold them into the
  // description field so nothing gets silently dropped. Attribution (where
  // the lead actually came from) is listed first so it doesn't require
  // scrolling to find - SharpSpring's own "Campaign" column only populates
  // from its on-page tracking script, which isn't installed on this site,
  // so this first-touch UTM/referrer/landing-page data is the only record
  // of lead source until that script is added.
  const description = [
    `Source Form: ${formLabel}`,
    landingPage && `Landing Page: ${landingPage}`,
    referrer && `Referrer: ${referrer}`,
    utmSource && `UTM Source: ${utmSource}`,
    utmMedium && `UTM Medium: ${utmMedium}`,
    utmCampaign && `UTM Campaign: ${utmCampaign}`,
    utmTerm && `UTM Term: ${utmTerm}`,
    utmContent && `UTM Content: ${utmContent}`,
    company && `Company: ${company}`,
    size && `Company Size: ${size}`,
    interest && `Interested In: ${interest}`,
    investment && `Investment Range: ${investment}`,
    timeline && `Timeline: ${timeline}`,
    message && `Message: ${message}`,
  ].filter(Boolean).join("\n");

  const leadFields = {
    firstName,
    lastName,
    companyName: company || "",
    phoneNumber: phone || "",
    description,
  };

  async function callSharpSpring(method: string, params: Record<string, unknown>, version: "v1" | "v1.2" = "v1") {
    const res = await fetch(
      `https://api.sharpspring.com/pubapi/${version}/?accountID=${encodeURIComponent(accountID!)}&secretKey=${encodeURIComponent(secretKey!)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ method, params, id: `contact-${method}-${Date.now()}` }),
      }
    );
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}: ${await res.text()}`);
    }
    return res.json();
  }

  // Adds the lead to its form's SharpSpring list (LIST_ID_BY_FORM above).
  // List membership is what triggers the "BI Website - New Lead Notification"
  // workflow in SharpSpring, so this step is what makes lead alerts fire.
  //
  // SharpSpring answers HTTP 200 even when a call fails - the real outcome is
  // inside the JSON body (top-level "error" and result.creates[0]). The old
  // version never inspected that body, so failed list adds were silently
  // swallowed. This version checks the body, logs SharpSpring's full reply,
  // and tries in order: add by lead ID (v1.2), add by email (v1.2), add by
  // email (v1). Best-effort: list placement never blocks or fails the
  // visitor's form submission.
  async function addToContactList(leadId?: string | number) {
    if (!listID) {
      console.warn(`[api/contact] No SharpSpring list ID configured for form "${formId}" - lead not added to any list, so no notification will fire.`);
      return;
    }

    const attempts: Array<{ version: "v1" | "v1.2"; method: string; params: Record<string, unknown> }> = [];
    if (leadId) {
      attempts.push({ version: "v1.2", method: "addListMember", params: { objects: [{ listID, memberID: String(leadId) }] } });
    }
    attempts.push({ version: "v1.2", method: "addListMemberEmailAddress", params: { objects: [{ listID, emailAddress: email }] } });
    attempts.push({ version: "v1", method: "addListMemberEmailAddress", params: { objects: [{ listID, emailAddress: email }] } });

    for (const { version, method, params } of attempts) {
      try {
        const data = await callSharpSpring(method, params, version);
        const item = data?.result?.creates?.[0] ?? data?.result?.updates?.[0];
        const topLevelError = Array.isArray(data?.error) ? data.error.length > 0 : Boolean(data?.error);
        const itemErrorCode = item?.error?.code;
        // 301 = already a member of this list, which is fine.
        const ok = !topLevelError && (item ? item.success === true || itemErrorCode === 301 : true);
        if (ok) {
          console.info(`[api/contact] Added lead to SharpSpring list ${listID} via ${version} ${method}`);
          return;
        }
        console.error(`[api/contact] SharpSpring ${version} ${method} did not add lead to list ${listID}:`, JSON.stringify(data));
      } catch (err) {
        console.error(`[api/contact] SharpSpring ${version} ${method} request failed for list ${listID}:`, err instanceof Error ? err.message : err);
      }
    }
    console.error(`[api/contact] All attempts to add ${email} to SharpSpring list ${listID} failed - no lead notification will fire.`);
  }

  try {
    const data = await callSharpSpring("createLeads", {
      objects: [{ emailAddress: email, ...leadFields, ...(campaignID ? { campaignID } : {}) }],
    });

    const createResult = data?.result?.creates?.[0];
    // SharpSpring returns "error": [] (an empty, truthy array) on success, so
    // only a non-empty error array/object counts as a real RPC-level error.
    const rpcError = Array.isArray(data?.error) ? data.error.length > 0 : Boolean(data?.error);
    const failed = rpcError || createResult?.success !== true || Boolean(createResult?.error);

    if (failed) {
      const errCode = createResult?.error?.code ?? (Array.isArray(data?.error) ? data.error[0]?.code : undefined);

      // Code 301 "Entry already exists" means this email is already a lead
      // in SharpSpring - a visitor is free to submit any number of forms
      // (audit, growth review, general inquiry, ...) with the same address,
      // so this must never block or overwrite prior history. Append the new
      // submission to the existing record's description instead of
      // replacing it, and treat it as success either way. This update
      // deliberately omits campaignID too - a returning lead keeps whatever
      // campaign it was originally attributed to, rather than getting
      // reassigned to whatever form they happened to fill out this time.
      if (errCode === 301) {
        let existingId: string | number | undefined;
        try {
          const lookup = await callSharpSpring("getLeads", { where: { emailAddress: email }, limit: 1, offset: 0 });
          const existingLead = lookup?.result?.lead?.[0];
          existingId = existingLead?.id;
          if (existingId) {
            const timestamp = new Date().toISOString();
            const mergedDescription = [
              existingLead?.description,
              `--- New submission (${timestamp}) ---`,
              description,
            ].filter(Boolean).join("\n\n");
            await callSharpSpring("updateLeads", { objects: [{ id: existingId, ...leadFields, description: mergedDescription }] });
          } else {
            console.error("[api/contact] Duplicate lead (301) but lookup found no id:", JSON.stringify(lookup));
          }
        } catch (updateErr) {
          console.error("[api/contact] Duplicate lead (301); follow-up update failed:", updateErr instanceof Error ? updateErr.message : updateErr);
        }
        await addToContactList(existingId);
        return Response.json({ success: true });
      }

      console.error("[api/contact] SharpSpring rejected the lead:", JSON.stringify(data));
      return Response.json(
        { success: false, error: "We're having trouble submitting your request right now. Please try again in a moment, or email us directly at contact@brandiron.net." },
        { status: 502 }
      );
    }

    await addToContactList(createResult?.id);
    return Response.json({ success: true });
  } catch (err) {
    console.error("[api/contact] Could not reach SharpSpring:", err instanceof Error ? err.message : err);
    return Response.json(
      { success: false, error: "We're having trouble submitting your request right now. Please try again in a moment, or email us directly at contact@brandiron.net." },
      { status: 502 }
    );
  }
}
