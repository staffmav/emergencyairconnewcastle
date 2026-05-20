import type { Metadata } from 'next';
import Hero from '@/components/Hero';
import Section from '@/components/Section';
import PricingCards from '@/components/PricingCards';
import EmergencyForm from '@/components/EmergencyForm';
import TrustBadges from '@/components/TrustBadges';
import BrandsStrip from '@/components/BrandsStrip';
import ProcessSteps from '@/components/ProcessSteps';
import FAQ from '@/components/FAQ';
import Testimonials from '@/components/Testimonials';
import AreasGrid from '@/components/AreasGrid';
import JsonLd from '@/components/JsonLd';
import { AlertIcon, PhoneIcon } from '@/components/icons';
import { buildMetadata } from '@/lib/metadata';
import { localBusinessSchema, faqSchema } from '@/lib/schema';
import { homeFaqs } from '@/data/faqs';
import { PHONE_DISPLAY, PHONE_TEL, SITE_URL } from '@/lib/config';

export const dynamic = 'force-static';

export const metadata: Metadata = buildMetadata({
  title: `Emergency Air Conditioning Newcastle | ${PHONE_DISPLAY}`,
  description: `Aircon down? F-Gas engineers across Newcastle & the North East. Daytime call-outs from £100 + VAT, out-of-hours £150. Call ${PHONE_DISPLAY}.`,
  path: '/',
});

const symptoms = [
  'Unit blowing warm air',
  'Complete shutdown / no power',
  'Water leaking from the indoor unit',
  'Error codes on the display',
  'Loud grinding or buzzing',
  'Server room overheating',
  'Retail floor overheating',
  'Suspected F-Gas refrigerant leak',
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[localBusinessSchema({ url: SITE_URL }), faqSchema(homeFaqs)]}
      />

      <Hero
        title={
          <>
            Emergency Air Conditioning Repairs Across Newcastle &amp; the North
            East
          </>
        }
        subtitle={`F-Gas certified engineers on call across Newcastle upon Tyne and the wider North East. Daytime call-outs from £100 + VAT, out-of-hours from £150. Call ${PHONE_DISPLAY} now.`}
      />

      {/* Pricing — kept high on the page, never buried */}
      <Section variant="alt" ariaLabelledby="pricing-heading">
        <div className="section__head section__head--center">
          <span className="eyebrow">Transparent pricing</span>
          <h2 id="pricing-heading">Clear, fixed call-out pricing</h2>
          <p className="lead">
            No call-out is a mystery. You’ll know exactly what you’re paying
            before an engineer travels.
          </p>
        </div>
        <PricingCards />
      </Section>

      {/* When to call us */}
      <Section ariaLabelledby="symptoms-heading">
        <div className="section__head">
          <span className="eyebrow">When to call us</span>
          <h2 id="symptoms-heading">Signs your aircon needs an emergency repair</h2>
          <p className="lead">
            If you’re seeing any of these, don’t wait for it to get worse — pick
            up the phone.
          </p>
        </div>
        <ul className="iconlist iconlist--2col">
          {symptoms.map((s) => (
            <li key={s}>
              <AlertIcon />
              {s}
            </li>
          ))}
        </ul>
        <div className="mt-2">
          <a href={`tel:${PHONE_TEL}`} className="btn btn--primary btn--lg">
            <PhoneIcon className="btn__icon" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </Section>

      {/* Process */}
      <Section variant="alt" ariaLabelledby="process-heading">
        <div className="section__head section__head--center">
          <span className="eyebrow">How it works</span>
          <h2 id="process-heading">From your call to a working system</h2>
        </div>
        <ProcessSteps />
      </Section>

      {/* Enquiry form */}
      <Section id="enquiry" ariaLabelledby="enquiry-heading">
        <div className="grid grid--2" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Request a call-out</span>
            <h2 id="enquiry-heading">Tell us what’s gone wrong</h2>
            <p className="lead">
              Send a few details and we’ll call you back fast. For the quickest
              response in a genuine emergency, call{' '}
              <a
                href={`tel:${PHONE_TEL}`}
                style={{ color: 'var(--color-accent)', fontWeight: 700 }}
              >
                {PHONE_DISPLAY}
              </a>
              .
            </p>
            <div className="mt-2">
              <TrustBadges />
            </div>
          </div>
          <EmergencyForm subject="New emergency aircon enquiry from the website" />
        </div>
      </Section>

      {/* Trust + brands */}
      <Section variant="alt" ariaLabelledby="brands-heading">
        <div className="section__head section__head--center">
          <span className="eyebrow">Qualified &amp; experienced</span>
          <h2 id="brands-heading">All major brands, expertly serviced</h2>
          <p className="lead">
            Our F-Gas certified engineers work on every leading air conditioning
            brand fitted across the North East.
          </p>
        </div>
        <BrandsStrip />
      </Section>

      {/* Areas */}
      <Section ariaLabelledby="areas-heading">
        <div className="section__head">
          <span className="eyebrow">Areas we cover</span>
          <h2 id="areas-heading">Emergency cover across Newcastle &amp; the North East</h2>
          <p className="lead">
            From the coast to the Tyne valley — find your area for local
            emergency air conditioning support.
          </p>
        </div>
        <AreasGrid />
      </Section>

      {/* Testimonials */}
      <Section variant="alt" ariaLabelledby="reviews-heading">
        <div className="section__head section__head--center">
          <span className="eyebrow">What customers say</span>
          <h2 id="reviews-heading">Trusted when it matters most</h2>
        </div>
        <Testimonials />
      </Section>

      {/* FAQ */}
      <Section ariaLabelledby="faq-heading">
        <div className="section__head section__head--center">
          <span className="eyebrow">Good to know</span>
          <h2 id="faq-heading">Frequently asked questions</h2>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <FAQ items={homeFaqs} />
        </div>
      </Section>

      {/* Final CTA */}
      <section className="section ctaband" aria-labelledby="final-cta">
        <div className="container">
          <h2 id="final-cta">Still reading? Your aircon isn’t going to fix itself.</h2>
          <p>
            Talk to a real engineer now and get a fixed price before anyone
            travels. We cover Newcastle and the wider North East, day and night.
          </p>
          <a href={`tel:${PHONE_TEL}`} className="btn btn--primary btn--lg">
            <PhoneIcon className="btn__icon" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </>
  );
}
