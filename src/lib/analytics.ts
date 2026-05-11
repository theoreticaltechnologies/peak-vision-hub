// Lightweight analytics wrapper for GA4 + Meta Pixel.
// IDs are configured in index.html. Safe no-op if scripts blocked.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

type Params = Record<string, unknown>;

export function trackEvent(name: string, params: Params = {}) {
  try {
    window.gtag?.("event", name, params);
    window.fbq?.("trackCustom", name, params);
  } catch {
    /* ignore */
  }
}

export function trackConversion(name: string, params: Params = {}) {
  trackEvent(name, params);
  // Mirror to Meta standard events where it makes sense
  try {
    if (name === "cta_click") window.fbq?.("track", "Lead", params);
    if (name === "email_click") window.fbq?.("track", "Contact", params);
  } catch {
    /* ignore */
  }
}

/** Fire `section_view` once per section as it enters the viewport. */
export function observeSections(ids: string[]) {
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) return () => {};
  const seen = new Set<string>();
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && !seen.has(entry.target.id)) {
          seen.add(entry.target.id);
          trackEvent("section_view", { section: entry.target.id });
        }
      }
    },
    { threshold: 0.4 }
  );
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
  return () => io.disconnect();
}
