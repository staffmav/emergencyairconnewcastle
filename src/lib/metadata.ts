import type { Metadata } from 'next';
import { SITE_NAME, SITE_URL } from './config';

interface BuildMetaArgs {
  title: string;
  description: string;
  /** Path beginning with "/" (e.g. "/pricing"). Use "/" for the home page. */
  path: string;
  /** Override the default OG image path if a page-specific one exists. */
  ogImage?: string;
}

// TODO: Provide a real 1200x630 share image at /public/og-default.png.
const DEFAULT_OG = '/og-default.png';

export function buildMetadata({
  title,
  description,
  path,
  ogImage = DEFAULT_OG,
}: BuildMetaArgs): Metadata {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  const absoluteOg = `${SITE_URL}${ogImage}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_NAME,
      title,
      description,
      locale: 'en_GB',
      images: [
        {
          url: absoluteOg,
          width: 1200,
          height: 630,
          alt: SITE_NAME,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [absoluteOg],
    },
  };
}
