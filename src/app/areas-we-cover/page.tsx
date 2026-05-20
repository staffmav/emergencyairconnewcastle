import type { Metadata } from 'next';
import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import AreasGrid from '@/components/AreasGrid';
import PricingCards from '@/components/PricingCards';
import JsonLd from '@/components/JsonLd';
import { PhoneIcon } from '@/components/icons';
import { buildMetadata } from '@/lib/metadata';
import { breadcrumbSchema } from '@/lib/schema';
import { areas } from '@/data/areas';
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/config';

export const dynamic = 'force-static';

const PATH = '/areas-we-cover';

export const metadata: Metadata = buildMetadata({
  title: 'Areas We Cover | Emergency Aircon Newcastle & North East',
  description: `Emergency air conditioning across Newcastle, Gateshead, Sunderland, Durham, Northumberland & Teesside. Find your area. Call ${PHONE_DISPLAY}.`,
  path: PATH,
});

export default function AreasWeCoverPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Areas We Cover', path: PATH },
        ])}
      />

      <Breadcrumbs
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Areas We Cover', path: PATH },
        ]}
      />

      <Section ariaLabelledby="areas-title">
        <div className="section__head">
          <span className="eyebrow">Service area</span>
          <h1 id="areas-title">Areas we cover across Newcastle &amp; the North East</h1>
          <p className="lead">
            Our engineers cover Newcastle upon Tyne and the wider North East —
            from the Northumberland coast and the Tyne valley down through Tyne
            &amp; Wear, County Durham and Teesside. Choose your area below for
            local emergency air conditioning support, or call{' '}
            <a href={`tel:${PHONE_TEL}`} style={{ color: 'var(--color-accent)', fontWeight: 700 }}>
              {PHONE_DISPLAY}
            </a>
            .
          </p>
        </div>
        <p style={{ color: 'var(--color-muted)', marginBottom: '1.25rem' }}>
          {areas.length} areas covered — and plenty between them. Not sure if
          you’re in range? Just call and ask.
        </p>
        <AreasGrid />
      </Section>

      <Section variant="alt" ariaLabelledby="areas-pricing">
        <div className="section__head section__head--center">
          <span className="eyebrow">Same pricing, everywhere we cover</span>
          <h2 id="areas-pricing">Fixed call-out pricing across the region</h2>
        </div>
        <PricingCards />
      </Section>

      <section className="section ctaband" aria-labelledby="areas-cta">
        <div className="container">
          <h2 id="areas-cta">Wherever you are in the North East</h2>
          <p>One call gets a fixed price and a fast response. We’re ready now.</p>
          <a href={`tel:${PHONE_TEL}`} className="btn btn--primary btn--lg">
            <PhoneIcon className="btn__icon" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </>
  );
}
