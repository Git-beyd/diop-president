"use client";

import { useEffect } from "react";
import Clarity from "@microsoft/clarity";
import { CONSENT_EVENT, getConsent, type ConsentChoice } from "@/lib/consent";

const PROJECT_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "x8p3vpqken";

// Microsoft Clarity, gated on cookie consent (RGPD).
// Clarity only initialises once the visitor has explicitly accepted, and we
// pass the consent signal through Clarity's own consent API. Declining keeps
// Clarity from loading at all.
export default function ClarityAnalytics() {
  useEffect(() => {
    if (!PROJECT_ID) return;

    let started = false;

    const start = () => {
      if (started) return;
      started = true;
      Clarity.init(PROJECT_ID);
      Clarity.consent(true);
    };

    const apply = (choice: ConsentChoice | null) => {
      if (choice === "accepted") start();
      else if (started) Clarity.consent(false);
    };

    // Honour any choice already stored, then react to live changes.
    apply(getConsent());

    const onChange = (e: Event) =>
      apply((e as CustomEvent<ConsentChoice>).detail);
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  return null;
}
