import type { Metadata } from 'next';
import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import PricingCards from '@/components/PricingCards';
import FAQ from '@/components/FAQ';
import JsonLd from '@/components/JsonLd';
import { CheckCircleIcon, PhoneIcon } from '@/components/icons';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';
import { faqs } from '@/data/faqs';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  PRICE_DAYTIME,
  PRICE_OOH,
  HOURS_DAYTIME,
  HOURS_OOH,
} from '@/lib/config';

export const dynamic = 'force-static';

const PATH = '/pricing';

export const metadata: Metadata = buildMetadata({
  title: 'Air Conditioning Call-Out Prices Newcastle | £100 + VAT',
  description: `Emergency aircon call-outs from £100 + VAT (9 AM–4 PM) and £150 out of hours. Fixed pricing, no surprises. Call ${PHONE_DISPLAY}.`,
  path: PATH,
});

// Pricing-specific FAQs (fee structure questions).
const pricingFaqs = faqs.filter((f) =>
  /fixed call-out fee|£100|areas|first visit/i.test(f.question),
);

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: PATH },
        ])}
      />

      <Breadcrumbs
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: PATH },
        ]}
      />

      <Section ariaLabelledby="pr-title">
        <div className="section__head">
          <span className="eyebrow">Transparent pricing</span>
          <h1 id="pr-title">Emergency air conditioning call-out pricing</h1>
          <p className="lead">
            No hidden fees, no vague estimates. Our call-out pricing is simple,
            fixed and agreed before an engineer travels to you.
          </p>
        </div>
        <PricingCards />
      </Section>

      <Section variant="alt" ariaLabelledby="pr-included">
        <div className="grid grid--2" style={{ alignItems: 'start' }}>
          <div className="prose">
            <h2 id="pr-included">What the call-out price covers</h2>
            <p>
              The call-out fee covers an F-Gas certified engineer attending your
              property, diagnosing the fault and carrying out the work needed to
              get your system running again where it can be done on the visit.
            </p>
            <p>
              If a less common or specialist part is required, we’ll explain
              exactly what’s needed and what it will cost before going ahead —
              you’re always in control, with no work carried out without your
              say-so.
            </p>
            <p>
              The {PRICE_DAYTIME} rate applies {HOURS_DAYTIME.toLowerCase()}. The{' '}
              {PRICE_OOH} rate covers {HOURS_OOH.toLowerCase()}.
            </p>
          </div>
          <ul className="iconlist">
            <li><CheckCircleIcon /> Engineer attendance and travel</li>
            <li><CheckCircleIcon /> Full fault diagnosis</li>
            <li><CheckCircleIcon /> On-the-spot repair where possible</li>
            <li><CheckCircleIcon /> Common parts carried in the van</li>
            <li><CheckCircleIcon /> System test before we leave</li>
            <li><CheckCircleIcon /> A clear quote for any further parts</li>
          </ul>
        </div>
      </Section>

      <Section ariaLabelledby="pr-faq">
        <div className="section__head section__head--center">
          <span className="eyebrow">Pricing questions</span>
          <h2 id="pr-faq">Pricing, answered</h2>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <FAQ items={pricingFaqs} />
        </div>
      </Section>

      <section className="section ctaband" aria-labelledby="pr-cta">
        <div className="container">
          <h2 id="pr-cta">Ready when you are</h2>
          <p>Get a fixed price and a fast response — call our emergency line now.</p>
          <a href={`tel:${PHONE_TEL}`} className="btn btn--primary btn--lg">
            <PhoneIcon className="btn__icon" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </>
  );
}
