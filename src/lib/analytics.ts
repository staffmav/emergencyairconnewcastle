// Lightweight, dependency-free analytics helpers.
//
// These call window.gtag only if it exists, so they are safe no-ops until the
// commented-out GA4 / Google Ads snippets in <Scripts /> are activated.

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Fire a generic event (no-op when gtag is absent). */
export function track(event: string, params?: Record<string, unknown>): void {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('event', event, params ?? {});
  }
}

/** Fire when a user taps a call CTA. */
export function trackCall(source: string): void {
  track('call_click', { source });
  // When the Google Ads tag is live, also fire the conversion here, e.g.:
  // window.gtag?.('event', 'conversion', { send_to: 'AW-XXXXXXXXXX/abcDEFghIJ' });
}

export {};
