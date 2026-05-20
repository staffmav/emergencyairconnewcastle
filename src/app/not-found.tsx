import Link from 'next/link';
import Section from '@/components/Section';
import { PhoneIcon } from '@/components/icons';
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/config';

export default function NotFound() {
  return (
    <Section ariaLabelledby="nf-title">
      <div style={{ maxWidth: 620, margin: '0 auto', textAlign: 'center' }}>
        <span className="eyebrow">404</span>
        <h1 id="nf-title">We can’t find that page</h1>
        <p className="lead" style={{ marginTop: '0.75rem' }}>
          The page you were after doesn’t exist or has moved. But if your air
          conditioning has packed in, we can still help — call our emergency line
          now.
        </p>
        <div style={{ marginTop: '1.75rem', display: 'flex', gap: '0.85rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={`tel:${PHONE_TEL}`} className="btn btn--primary btn--lg">
            <PhoneIcon className="btn__icon" />
            Call {PHONE_DISPLAY}
          </a>
          <Link href="/" className="btn btn--ghost btn--lg">
            Back to homepage
          </Link>
        </div>
      </div>
    </Section>
  );
}
