"use client";

import { useEffect } from "react";

declare global { interface Window { gtag?: (...args: unknown[]) => void } }

// One delegated listener tracks every wa.me link on every page as the GA4 event `contact_whatsapp`.
// page_path lets Analytics attribute WhatsApp contacts to the service page / article that generated them.
function trackWhatsAppClicks(event: MouseEvent) {
  const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="https://wa.me/"]');
  if (!link) return;
  const container = link.closest("section, header, footer");
  window.gtag?.("event", "contact_whatsapp", {
    cta_section: container?.id || container?.tagName.toLowerCase() || "floating",
    cta_text: (link.textContent || link.getAttribute("aria-label") || "").trim().slice(0, 100),
    page_path: window.location.pathname,
  });
}

export function WhatsAppTracker() {
  useEffect(() => {
    document.addEventListener("click", trackWhatsAppClicks);
    return () => document.removeEventListener("click", trackWhatsAppClicks);
  }, []);
  return null;
}
