import {
  EMAIL,
  PHONE_TEL,
  PRICE_DAYTIME,
  PRICE_OOH,
  SITE_NAME,
  SITE_URL,
} from './config';
import { areaNames } from '@/data/areas';
import type { Faq } from '@/data/faqs';

// NOTE: Per the brief, no PostalAddress / company-number / founder data is ever
// included in any structured data.

/** HVACBusiness LocalBusiness schema — used on the home page and area pages. */
export function localBusinessSchema(opts?: {
  /** Restrict areaServed to a single town (used on area pages). */
  area?: string;
  /** Canonical URL of the page the schema is embedded on. */
  url?: string;
}) {
  const url = opts?.url ?? SITE_URL;
  const served = opts?.area ? [opts.area, 'North East England'] : areaNames;

  return {
    '@context': 'https://schema.org',
    '@type': 'HVACBusiness',
    '@id': `${SITE_URL}/#business`,
    name: SITE_NAME,
    url,
    telephone: PHONE_TEL,
    email: EMAIL,
    priceRange: '££',
    image: `${SITE_URL}/og-default.png`,
    areaServed: served.map((name) => ({ '@type': 'City', name })),
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
        description: '24/7 emergency air conditioning call-out line',
      },
    ],
    makesOffer: [
      {
        '@type': 'Offer',
        name: 'Daytime emergency call-out',
        description: 'Call-out during normal working hours (Mon–Fri, 9 AM – 4 PM)',
        price: '100',
        priceCurrency: 'GBP',
        // Excludes VAT — displayed on site as "£100 + VAT".
      },
      {
        '@type': 'Offer',
        name: 'Out-of-hours emergency call-out',
        description: 'Call-out during evenings, nights, weekends and bank holidays',
        price: '150',
        priceCurrency: 'GBP',
      },
    ],
  };
}

/** Service schema for the emergency repair service page. */
export function serviceSchema(opts: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Emergency air conditioning repair',
    name: opts.name,
    description: opts.description,
    url: opts.url,
    provider: {
      '@type': 'HVACBusiness',
      name: SITE_NAME,
      telephone: PHONE_TEL,
      url: SITE_URL,
    },
    areaServed: areaNames.map((name) => ({ '@type': 'City', name })),
    offers: [
      {
        '@type': 'Offer',
        name: `Daytime call-out — ${PRICE_DAYTIME}`,
        price: '100',
        priceCurrency: 'GBP',
      },
      {
        '@type': 'Offer',
        name: `Out-of-hours call-out — ${PRICE_OOH}`,
        price: '150',
        priceCurrency: 'GBP',
      },
    ],
  };
}

/** FAQPage schema from a list of Q&As. */
export function faqSchema(items: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}

export interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList schema for inner pages. */
export function breadcrumbSchema(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: `${SITE_URL}${c.path === '/' ? '' : c.path}`,
    })),
  };
}
