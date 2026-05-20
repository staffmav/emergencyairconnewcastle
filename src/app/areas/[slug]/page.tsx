import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import Hero from '@/components/Hero';
import Section from '@/components/Section';
import Breadcrumbs from '@/components/Breadcrumbs';
import PricingCards from '@/components/PricingCards';
import EmergencyForm from '@/components/EmergencyForm';
import TrustBadges from '@/components/TrustBadges';
import AreasGrid from '@/components/AreasGrid';
import FAQ from '@/components/FAQ';
import JsonLd from '@/components/JsonLd';
import { PhoneIcon } from '@/components/icons';
import { buildMetadata } from '@/lib/metadata';
import { localBusinessSchema, faqSchema, breadcrumbSchema } from '@/lib/schema';
import { areaSlugs, getArea, getNeighbours } from '@/data/areas';
import { homeFaqs } from '@/data/faqs';
import { PHONE_DISPLAY, PHONE_TEL, SITE_URL } from '@/lib/config';

export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return areaSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};

  return buildMetadata({
    title: `Emergency Aircon ${area.name} | ${PHONE_DISPLAY}`,
    description: `Emergency air conditioning repair in ${area.name}. F-Gas engineers, all brands, fixed call-out pricing from £100 + VAT. Call ${PHONE_DISPLAY} now.`,
    path: `/areas/${area.slug}`,
  });
}

export default async function AreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const neighbours = getNeighbours(area);
  const path = `/areas/${area.slug}`;

  return (
    <>
      <JsonLd
        data={[
          localBusinessSchema({ area: area.name, url: `${SITE_URL}${path}` }),
          faqSchema(homeFaqs),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Areas We Cover', path: '/areas-we-cover' },
            { name: area.name, path },
          ]),
        ]}
      />

      <Breadcrumbs
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'Areas We Cover', path: '/areas-we-cover' },
          { name: area.name, path },
        ]}
      />

      <Hero
        title={`Emergency air conditioning in ${area.name}`}
        subtitle={area.intro}
      />

      <Section ariaLabelledby="area-about">
        <div className="grid grid--2" style={{ alignItems: 'start' }}>
          <div className="prose">
            <h2 id="area-about">
              Fast emergency aircon repairs in {area.name}
            </h2>
            {area.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}

            {neighbours.length > 0 && (
              <p>
                We also cover nearby{' '}
                {neighbours.map((n, i) => (
                  <span key={n.slug}>
                    <Link href={`/areas/${n.slug}`}>{n.name}</Link>
                    {i < neighbours.length - 2
                      ? ', '
                      : i === neighbours.length - 2
                        ? ' and '
                        : '.'}
                  </span>
                ))}{' '}
                Wherever you are around {area.region}, one call gets a fixed price
                and a fast response.
              </p>
            )}
          </div>

          <aside className="stack">
            <div className="card">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>
                Aircon down in {area.name}?
              </h3>
              <a href={`tel:${PHONE_TEL}`} className="btn btn--primary btn--lg btn--block">
                <PhoneIcon className="btn__icon" />
                Call {PHONE_DISPLAY}
              </a>
              <p className="form__note" style={{ marginTop: '0.85rem' }}>
                Daytime call-outs from £100 + VAT, out-of-hours £150.
              </p>
            </div>
            <div className="card">
              <h3 style={{ fontSize: '1.05rem', marginBottom: '0.6rem' }}>
                Why {area.name} calls us
              </h3>
              <TrustBadges />
            </div>
          </aside>
        </div>
      </Section>

      <Section variant="alt" ariaLabelledby="area-pricing">
        <div className="section__head section__head--center">
          <span className="eyebrow">Transparent pricing</span>
          <h2 id="area-pricing">Fixed call-out pricing in {area.name}</h2>
        </div>
        <PricingCards />
      </Section>

      <Section id="enquiry" ariaLabelledby="area-form">
        <div className="grid grid--2" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Request a call-out</span>
            <h2 id="area-form">Book an engineer in {area.name}</h2>
            <p className="lead">
              Send your details and we’ll call you straight back. In a genuine
              emergency, calling{' '}
              <a href={`tel:${PHONE_TEL}`} style={{ color: 'var(--color-accent)', fontWeight: 700 }}>
                {PHONE_DISPLAY}
              </a>{' '}
              is always fastest.
            </p>
          </div>
          <EmergencyForm
            subject={`New emergency aircon enquiry — ${area.name} area page`}
          />
        </div>
      </Section>

      <Section variant="alt" ariaLabelledby="area-faq">
        <div className="section__head section__head--center">
          <span className="eyebrow">Good to know</span>
          <h2 id="area-faq">Common questions</h2>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <FAQ items={homeFaqs} />
        </div>
      </Section>

      {neighbours.length > 0 && (
        <Section ariaLabelledby="area-neighbours">
          <div className="section__head">
            <span className="eyebrow">Nearby areas</span>
            <h2 id="area-neighbours">We also cover the areas around {area.name}</h2>
          </div>
          <AreasGrid items={neighbours} />
        </Section>
      )}

      <section className="section ctaband" aria-labelledby="area-cta">
        <div className="container">
          <h2 id="area-cta">Your {area.name} aircon won’t fix itself</h2>
          <p>Speak to an F-Gas engineer now and get a fixed price before we travel.</p>
          <a href={`tel:${PHONE_TEL}`} className="btn btn--primary btn--lg">
            <PhoneIcon className="btn__icon" />
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </section>
    </>
  );
}
