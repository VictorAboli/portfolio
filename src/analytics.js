// Thin wrapper around Google Analytics 4 (gtag.js).
// Safe to call even before GA has loaded or if you haven't set up a
// measurement ID yet — it just no-ops.
//
// See index.html for where the gtag script is loaded, and the README
// for how to get your own free GA4 measurement ID.

export function trackEvent(name, params = {}) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", name, params);
  }
}
