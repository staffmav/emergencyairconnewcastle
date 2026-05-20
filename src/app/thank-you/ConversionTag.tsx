'use client';

import { useEffect } from 'react';
import { GOOGLE_ADS_ID, GOOGLE_ADS_CONVERSION_LABEL } from '@/lib/config';
import { track } from '@/lib/analytics';

/**
 * Fires the lead conversion when the thank-you page loads.
 *
 * This is the page Google Ads / GA4 conversion tracking should fire on. It stays
 * inert until GOOGLE_ADS_ID (and label) are set in lib/config.ts and the GA tag
 * is loaded by <Scripts />.
 *
 * Once the Ads tag is live, this sends:
 *   gtag('event', 'conversion', { send_to: 'AW-XXXXXXXXXX/CONVERSION_LABEL' });
 */
export default function ConversionTag() {
  useEffect(() => {
    // Generic GA4 event (no-op without gtag).
    track('generate_lead', { value: 1 });

    if (
      GOOGLE_ADS_ID &&
      GOOGLE_ADS_CONVERSION_LABEL &&
      typeof window !== 'undefined' &&
      typeof window.gtag === 'function'
    ) {
      window.gtag('event', 'conversion', {
        send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_CONVERSION_LABEL}`,
      });
    }
  }, []);

  return null;
}
