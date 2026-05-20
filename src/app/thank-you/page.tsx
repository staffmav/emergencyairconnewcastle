import type { Metadata } from 'next';
import Link from 'next/link';
import Section from '@/components/Section';
import { CheckCircleIcon, PhoneIcon } from '@/components/icons';
import ConversionTag from './ConversionTag';
import { SITE_NAME, PHONE_DISPLAY, PHONE_TEL } from '@/lib/config';

export const dynamic = 'force-static';

// Thank-you pages should not be indexed.
export const metadata: Metadata = {
  title: `Thank you — we’ve received your enquiry | ${SITE_NAME}`,
  description:
    'Thanks for your enquiry. We’ll be in touch shortly. For an urgent emergency, call us now.',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      {/* Conversion tracking fires here. Inert until GOOGLE_ADS_ID is set. */}
      <ConversionTag />

      <Section ariaLabelledby="ty-title">
        <div
          style={{
            maxWidth: 640,
            margin: '0 auto',
            textAlign: 'center',
          }}
        >
          <CheckCircleIcon
            style={{ width: 64, height: 64, color: 'var(--color-success)', margin: '0 auto 1rem' }}
          />
          <span className="eyebrow">Enquiry received</span>
          <h1 id="ty-title">Thank you — we’ve got your details</h1>
          <p className="lead" style={{ marginTop: '0.75rem' }}>
            Your enquiry has been received and we’ll be in touch as soon as
            possible. If this is a genuine emergency and you need help right now,
            please call us straight away — it’s always the fastest way to reach
            an engineer.
          </p>
          <div style={{ marginTop: '1.75rem' }}>
            <a href={`tel:${PHONE_TEL}`} className="btn btn--primary btn--lg">
              <PhoneIcon className="btn__icon" />
              Call {PHONE_DISPLAY}
            </a>
          </div>
          <p style={{ marginTop: '2rem' }}>
            <Link href="/" style={{ color: 'var(--color-teal-700)', fontWeight: 600 }}>
              ← Back to the homepage
            </Link>
          </p>
        </div>
      </Section>
    </>
  );
}
