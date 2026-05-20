import Script from 'next/script';
import { GA4_ID, GOOGLE_ADS_ID } from '@/lib/config';

/**
 * Analytics placeholders.
 *
 * Nothing loads by default: GA4_ID and GOOGLE_ADS_ID are empty in lib/config.ts,
 * so this component renders null and no tracking fires. Populate those constants
 * to switch tracking on. The raw snippets are reproduced in comments below for
 * reference.
 *
 * ---------------------------------------------------------------------------
 * GA4 (replace G-XXXXXXXXXX):
 *
 *   <Script src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
 *           strategy="afterInteractive" />
 *   <Script id="ga4" strategy="afterInteractive">{`
 *     window.dataLayer = window.dataLayer || [];
 *     function gtag(){dataLayer.push(arguments);}
 *     gtag('js', new Date());
 *     gtag('config', 'G-XXXXXXXXXX');
 *   `}</Script>
 *
 * Google Ads conversion tag (replace AW-XXXXXXXXXX):
 *
 *   <Script src="https://www.googletagmanager.com/gtag/js?id=AW-XXXXXXXXXX"
 *           strategy="afterInteractive" />
 *   <Script id="google-ads" strategy="afterInteractive">{`
 *     window.dataLayer = window.dataLayer || [];
 *     function gtag(){dataLayer.push(arguments);}
 *     gtag('js', new Date());
 *     gtag('config', 'AW-XXXXXXXXXX');
 *   `}</Script>
 *
 * Then fire the conversion on /thank-you (and/or on call clicks) with:
 *   gtag('event', 'conversion', { send_to: 'AW-XXXXXXXXXX/CONVERSION_LABEL' });
 * ---------------------------------------------------------------------------
 */
export default function Scripts() {
  if (!GA4_ID && !GOOGLE_ADS_ID) return null;

  return (
    <>
      {GA4_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA4_ID}');`}
          </Script>
        </>
      )}

      {GOOGLE_ADS_ID && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-ads" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GOOGLE_ADS_ID}');`}
          </Script>
        </>
      )}
    </>
  );
}
