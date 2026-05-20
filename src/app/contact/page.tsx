import type { Metadata } from 'next';
import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import EmergencyForm from '@/components/EmergencyForm';
import TrustBadges from '@/components/TrustBadges';
import JsonLd from '@/components/JsonLd';
import { PhoneIcon, MailIcon, ClockIcon } from '@/components/icons';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  EMAIL,
  HOURS_DAYTIME,
  HOURS_OOH,
  PRICE_DAYTIME,
  PRICE_OOH,
} from '@/lib/config';

export const dynamic = 'force-static';

const PATH = '/contact';

export const metadata: Metadata = buildMetadata({
  title: `Contact | Emergency Aircon Newcastle | ${PHONE_DISPLAY}`,
  description: `Book an emergency air conditioning call-out across Newcastle & the North East. Call ${PHONE_DISPLAY} or send an enquiry online.`,
  path: PATH,
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: PATH },
        ])}
      />

      <Breadcrumbs
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Contact', path: PATH },
        ]}
      />

      <Section ariaLabelledby="ct-title">
        <div className="section__head">
          <span className="eyebrow">Get in touch</span>
          <h1 id="ct-title">Book an emergency call-out</h1>
          <p className="lead">
            The fastest way to reach us in an emergency is always a phone call.
            Prefer to send details? Use the form and we’ll call you back.
          </p>
        </div>

        <div className="grid grid--2" style={{ alignItems: 'start' }}>
          <div className="stack">
            <div className="card">
              <h2 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>
                Call the emergency line
              </h2>
              <a href={`tel:${PHONE_TEL}`} className="btn btn--primary btn--lg btn--block">
                <PhoneIcon className="btn__icon" />
                {PHONE_DISPLAY}
              </a>
              <ul className="iconlist" style={{ marginTop: '1.25rem' }}>
                <li>
                  <ClockIcon />
                  {HOURS_DAYTIME} — {PRICE_DAYTIME}
                </li>
                <li>
                  <ClockIcon />
                  {HOURS_OOH} — {PRICE_OOH}
                </li>
                <li>
                  <MailIcon />
                  <a href={`mailto:${EMAIL}`} style={{ color: 'var(--color-teal-700)', fontWeight: 600 }}>
                    {EMAIL}
                  </a>
                </li>
              </ul>
            </div>
            <div className="card">
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.6rem' }}>
                Why call us
              </h3>
              <TrustBadges />
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>
              Send an enquiry
            </h2>
            <EmergencyForm subject="New emergency aircon enquiry — contact page" />
          </div>
        </div>
      </Section>
    </>
  );
}
