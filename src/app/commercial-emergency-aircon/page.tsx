import type { Metadata } from 'next';
import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import PricingCards from '@/components/PricingCards';
import EmergencyForm from '@/components/EmergencyForm';
import TrustBadges from '@/components/TrustBadges';
import BrandsStrip from '@/components/BrandsStrip';
import JsonLd from '@/components/JsonLd';
import { CheckCircleIcon, PhoneIcon } from '@/components/icons';
import { buildMetadata } from '@/lib/metadata';
import { serviceSchema, breadcrumbSchema } from '@/lib/schema';
import { PHONE_DISPLAY, PHONE_TEL, SITE_URL } from '@/lib/config';

export const dynamic = 'force-static';

const PATH = '/commercial-emergency-aircon';

export const metadata: Metadata = buildMetadata({
  title: `Commercial Emergency Aircon Repair Newcastle | ${PHONE_DISPLAY}`,
  description: `Emergency air conditioning for offices, retail, restaurants & server rooms across the North East. Fast response, fixed pricing. Call ${PHONE_DISPLAY}.`,
  path: PATH,
});

const sectors = [
  {
    title: 'Offices & workplaces',
    text: 'Keep staff comfortable and productive. We restore cooling fast when a system fails mid-working-day.',
  },
  {
    title: 'Server & comms rooms',
    text: 'Overheating risks equipment and downtime. Server-room cooling failures are our top priority call-out.',
  },
  {
    title: 'Retail & showrooms',
    text: 'A warm shop floor turns customers away. We get retail cooling back online before it costs you trade.',
  },
  {
    title: 'Restaurants & kitchens',
    text: 'Front-of-house and kitchen cooling under strain in summer — repaired quickly to keep service running.',
  },
];

export default function CommercialPage() {
  return (
    <>
      <JsonLd
        data={[
          serviceSchema({
            name: 'Commercial Emergency Air Conditioning Repair',
            description:
              'Emergency air conditioning repair for commercial premises — offices, retail, restaurants and server rooms — across Newcastle and the North East.',
            url: `${SITE_URL}${PATH}`,
          }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Commercial Aircon', path: PATH },
          ]),
        ]}
      />

      <Breadcrumbs
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Commercial Aircon', path: PATH },
        ]}
      />

      <Section ariaLabelledby="com-title">
        <div className="section__head">
          <span className="eyebrow">Commercial cover</span>
          <h1 id="com-title">Commercial emergency air conditioning across the North East</h1>
          <p className="lead">
            Downtime is expensive. When cooling fails in your office, shop,
            restaurant or server room, our F-Gas certified engineers respond fast
            — with a fixed call-out price agreed up front and no long-term
            contract required.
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

      <Section variant="alt" ariaLabelledby="com-sectors">
        <div className="section__head section__head--center">
          <span className="eyebrow">Sectors we help</span>
          <h2 id="com-sectors">Built for business-critical cooling</h2>
        </div>
        <div className="grid grid--2">
          {sectors.map((s) => (
            <div className="card" key={s.title}>
              <h3 style={{ marginBottom: '0.4rem' }}>{s.title}</h3>
              <p style={{ color: 'var(--color-muted)' }}>{s.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section ariaLabelledby="com-why">
        <div className="grid grid--2" style={{ alignItems: 'start' }}>
          <div className="prose">
            <h2 id="com-why">Why businesses call us first</h2>
            <p>
              We understand that for a business, a cooling failure isn’t just
              about comfort — it can mean lost sales, unhappy customers and, in
              the worst cases, damaged equipment. That’s why commercial
              emergencies are prioritised, and why we’re upfront about pricing
              from the very first call.
            </p>
            <p>
              Our engineers are fully insured, F-Gas certified and experienced
              across the brands and system types found in commercial premises,
              from VRV/VRF multi-splits to ceiling cassettes and close-control
              server-room units.
            </p>
          </div>
          <ul className="iconlist">
            <li><CheckCircleIcon /> Server-room and comms-room cooling prioritised</li>
            <li><CheckCircleIcon /> Fixed call-out price, agreed before we travel</li>
            <li><CheckCircleIcon /> Fully insured — public liability &amp; professional indemnity</li>
            <li><CheckCircleIcon /> Common parts carried for first-visit fixes</li>
            <li><CheckCircleIcon /> All major commercial brands serviced</li>
            <li><CheckCircleIcon /> No contract or tie-in required</li>
          </ul>
        </div>
      </Section>

      <Section variant="alt" ariaLabelledby="com-pricing">
        <div className="section__head section__head--center">
          <span className="eyebrow">Pricing</span>
          <h2 id="com-pricing">Fixed call-out pricing</h2>
        </div>
        <PricingCards />
      </Section>

      <Section ariaLabelledby="com-brands">
        <div className="section__head section__head--center">
          <span className="eyebrow">All major brands</span>
          <h2 id="com-brands">Experienced across commercial systems</h2>
        </div>
        <BrandsStrip />
      </Section>

      <Section id="enquiry" variant="alt" ariaLabelledby="com-form">
        <div className="grid grid--2" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Request a call-out</span>
            <h2 id="com-form">Report a commercial emergency</h2>
            <p className="lead">
              Tell us about your premises and the fault, and we’ll respond fast —
              or call{' '}
              <a href={`tel:${PHONE_TEL}`} style={{ color: 'var(--color-accent)', fontWeight: 700 }}>
                {PHONE_DISPLAY}
              </a>{' '}
              for an immediate response.
            </p>
            <div className="mt-2">
              <TrustBadges />
            </div>
          </div>
          <EmergencyForm
            subject="New commercial emergency aircon enquiry"
            defaultProperty="Commercial"
          />
        </div>
      </Section>
    </>
  );
}
