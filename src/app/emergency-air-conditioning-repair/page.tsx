import type { Metadata } from 'next';
import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import PricingCards from '@/components/PricingCards';
import EmergencyForm from '@/components/EmergencyForm';
import ProcessSteps from '@/components/ProcessSteps';
import BrandsStrip from '@/components/BrandsStrip';
import TrustBadges from '@/components/TrustBadges';
import FAQ from '@/components/FAQ';
import JsonLd from '@/components/JsonLd';
import { AlertIcon, PhoneIcon } from '@/components/icons';
import { buildMetadata } from '@/lib/metadata';
import { serviceSchema, breadcrumbSchema } from '@/lib/schema';
import { faqs } from '@/data/faqs';
import { PHONE_DISPLAY, PHONE_TEL, SITE_URL } from '@/lib/config';

export const dynamic = 'force-static';

const PATH = '/emergency-air-conditioning-repair';

export const metadata: Metadata = buildMetadata({
  title: `Emergency Air Conditioning Repair Newcastle | ${PHONE_DISPLAY}`,
  description: `Fast emergency air conditioning repair across Newcastle & the North East. F-Gas engineers, all brands, fixed pricing. Call ${PHONE_DISPLAY}.`,
  path: PATH,
});

const faults = [
  'No cooling — the unit runs but blows warm air',
  'Complete shutdown or repeated tripping',
  'Water leaking from the indoor unit or ceiling cassette',
  'Error or fault codes on the controller',
  'Grinding, rattling or loud buzzing noises',
  'Ice forming on pipework or coils',
  'Burning or musty smells when running',
  'Suspected refrigerant (F-Gas) leak',
];

export default function ServicePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: 'Emergency Air Conditioning Repair',
            description:
              'Same-day-where-possible emergency air conditioning repair and call-out across Newcastle upon Tyne and the North East, by F-Gas certified engineers.',
            url: `${SITE_URL}${PATH}`,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Emergency Repair', path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Emergency Repair', path: PATH },
        ]}
      />

      <Section ariaLabelledby="svc-title">
        <div className="section__head">
          <span className="eyebrow">Emergency repair</span>
          <h1 id="svc-title">Emergency air conditioning repair in Newcastle &amp; the North East</h1>
          <p className="lead">
            When your air conditioning fails, every hour counts. Our F-Gas
            certified engineers diagnose and repair faults fast across Newcastle
            upon Tyne and the wider region — with a fixed call-out price agreed
            before anyone travels.
          </p>
        </div>
        <div className="hero__ctas" style={{ marginTop: 0 }}>
          <a href={`tel:${PHONE_TEL}`} className="btn btn--primary btn--lg">
            <PhoneIcon className="btn__icon" />
            Call {PHONE_DISPLAY}
          </a>
          <a href="#enquiry" className="btn btn--secondary btn--lg">
            Get a call-back
          </a>
        </div>
      </Section>

      <Section variant="alt" ariaLabelledby="faults-title">
        <div className="grid grid--2" style={{ alignItems: 'start' }}>
          <div className="prose">
            <h2 id="faults-title">Faults we fix</h2>
            <p>
              We handle the full range of air conditioning emergencies for homes
              and businesses — from a single wall-mounted split refusing to cool,
              to multi-head systems, ceiling cassettes and dedicated server-room
              cooling. If your system is doing something it shouldn’t, we can
              almost certainly help.
            </p>
            <p>
              Most call-outs are resolved on the first visit. Our vans carry the
              parts that most commonly fail — capacitors, fan motors, contactors,
              sensors and refrigerant — so you’re back up and running as quickly
              as possible. If a specialist part is needed, we’ll tell you exactly
              what’s required and what it will cost before going ahead.
            </p>
          </div>
          <ul className="iconlist">
            {faults.map((f) => (
              <li key={f}>
                <AlertIcon />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section ariaLabelledby="svc-process">
        <div className="section__head section__head--center">
          <span className="eyebrow">How it works</span>
          <h2 id="svc-process">A simple, fast process</h2>
        </div>
        <ProcessSteps />
      </Section>

      <Section variant="alt" ariaLabelledby="svc-pricing">
        <div className="section__head section__head--center">
          <span className="eyebrow">Pricing</span>
          <h2 id="svc-pricing">Fixed call-out pricing</h2>
        </div>
        <PricingCards />
      </Section>

      <Section ariaLabelledby="svc-brands">
        <div className="section__head section__head--center">
          <span className="eyebrow">All major brands</span>
          <h2 id="svc-brands">Experienced across every leading brand</h2>
        </div>
        <BrandsStrip />
      </Section>

      <Section id="enquiry" variant="alt" ariaLabelledby="svc-form">
        <div className="grid grid--2" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Request a call-out</span>
            <h2 id="svc-form">Book an emergency repair</h2>
            <p className="lead">
              Send your details and we’ll be in touch fast — or call{' '}
              <a href={`tel:${PHONE_TEL}`} style={{ color: 'var(--color-accent)', fontWeight: 700 }}>
                {PHONE_DISPLAY}
              </a>{' '}
              for the quickest response.
            </p>
            <div className="mt-2">
              <TrustBadges />
            </div>
          </div>
          <EmergencyForm subject="New emergency aircon enquiry — repair service page" />
        </div>
      </Section>

      <Section ariaLabelledby="svc-faq">
        <div className="section__head section__head--center">
          <span className="eyebrow">Good to know</span>
          <h2 id="svc-faq">Repair questions, answered</h2>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <FAQ items={faqs.slice(0, 6)} />
        </div>
      </Section>
    </>
  );
}
