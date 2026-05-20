import type { Metadata } from 'next';
import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import FAQ from '@/components/FAQ';
import JsonLd from '@/components/JsonLd';
import { PhoneIcon } from '@/components/icons';
import { buildMetadata } from '@/lib/metadata';
import { faqSchema, breadcrumbSchema } from '@/lib/schema';
import { faqs } from '@/data/faqs';
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/config';

export const dynamic = 'force-static';

const PATH = '/faq';

export const metadata: Metadata = buildMetadata({
  title: 'Emergency Aircon FAQ | Newcastle & North East',
  description: `Answers on emergency aircon call-outs, pricing, response times, brands and coverage across the North East. Call ${PHONE_DISPLAY}.`,
  path: PATH,
});

export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          faqSchema(faqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'FAQ', path: PATH },
        ]}
      />

      <Section ariaLabelledby="faq-title">
        <div className="section__head">
          <span className="eyebrow">Good to know</span>
          <h1 id="faq-title">Emergency air conditioning — frequently asked questions</h1>
          <p className="lead">
            Everything you might want to know before you call. Still unsure?
            We’re happy to talk it through on the phone.
          </p>
        </div>
        <FAQ items={faqs} />
      </Section>

      <section className="section ctaband" aria-labelledby="faq-cta">
        <div className="container">
          <h2 id="faq-cta">Got an emergency right now?</h2>
          <p>Don’t wait — speak to an engineer and get a fixed price up front.</p>
          <a href={`tel:${PHONE_TEL}`} className="btn btn--primary btn--lg">
            <PhoneIcon className="btn__icon" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </>
  );
}
