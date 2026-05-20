import type { Metadata } from 'next';
import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';
import { SITE_NAME, EMAIL, PHONE_DISPLAY, PHONE_TEL } from '@/lib/config';

export const dynamic = 'force-static';

const PATH = '/privacy-policy';

export const metadata: Metadata = buildMetadata({
  title: `Privacy Policy | ${SITE_NAME}`,
  description:
    'How we collect, use and protect the personal data you share when enquiring about emergency air conditioning in the North East.',
  path: PATH,
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: PATH },
        ])}
      />

      <Breadcrumbs
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: PATH },
        ]}
      />

      <Section ariaLabelledby="pp-title">
        <div className="prose">
          <h1 id="pp-title">Privacy policy</h1>
          <p>
            This policy explains how {SITE_NAME} (&ldquo;we&rdquo;,
            &ldquo;us&rdquo;) collects and uses the personal information you
            provide when you contact us or submit an enquiry. We are committed to
            protecting your privacy and handling your data in line with UK data
            protection law (the UK GDPR and the Data Protection Act 2018).
          </p>

          <h2>What we collect</h2>
          <p>
            When you submit our enquiry form or contact us, we may collect your
            name, phone number, email address, postcode, property type and any
            details you choose to include about your air conditioning fault. We
            only ask for what we need to respond to your enquiry and arrange a
            call-out.
          </p>

          <h2>How we use your information</h2>
          <ul>
            <li>To respond to your enquiry and arrange an emergency call-out.</li>
            <li>To contact you about your request by phone or email.</li>
            <li>To keep a record of work carried out and provide aftercare.</li>
          </ul>
          <p>
            Our lawful basis for processing is your consent (when you submit an
            enquiry) and our legitimate interest in responding to potential and
            existing customers. We do not sell your personal data to third
            parties.
          </p>

          <h2>Form submissions</h2>
          <p>
            Our enquiry form is processed by Formspree, a third-party form
            backend, which forwards your submission to us by email. Your data is
            handled in line with Formspree’s own privacy practices for the
            purpose of delivering your enquiry to us.
          </p>

          <h2>Analytics &amp; cookies</h2>
          <p>
            This website does not run analytics or advertising cookies by
            default. If we enable analytics in future (for example Google
            Analytics or Google Ads conversion measurement), this policy will be
            updated to explain what is collected and how to opt out.
          </p>

          <h2>How long we keep it</h2>
          <p>
            We keep enquiry information only as long as necessary to deal with
            your request and for our legitimate business and legal record-keeping
            needs, after which it is securely deleted.
          </p>

          <h2>Your rights</h2>
          <p>
            You have the right to access the personal data we hold about you, to
            ask us to correct or delete it, and to object to or restrict its
            processing. To exercise any of these rights, contact us using the
            details below. You also have the right to complain to the Information
            Commissioner’s Office (ICO).
          </p>

          <h2>Contact us</h2>
          <p>
            For any privacy questions or requests, email{' '}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or call{' '}
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>.
          </p>

          <p style={{ color: 'var(--color-muted)', fontSize: '0.9rem' }}>
            This policy may be updated from time to time. Please check back for
            the latest version.
          </p>
        </div>
      </Section>
    </>
  );
}
