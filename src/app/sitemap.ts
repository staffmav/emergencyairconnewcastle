import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config';
import { areaSlugs } from '@/data/areas';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPaths: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]['changeFrequency'] }[] = [
    { path: '/', priority: 1, freq: 'weekly' },
    { path: '/emergency-air-conditioning-repair', priority: 0.9, freq: 'monthly' },
    { path: '/commercial-emergency-aircon', priority: 0.9, freq: 'monthly' },
    { path: '/pricing', priority: 0.8, freq: 'monthly' },
    { path: '/areas-we-cover', priority: 0.8, freq: 'monthly' },
    { path: '/faq', priority: 0.6, freq: 'monthly' },
    { path: '/contact', priority: 0.7, freq: 'monthly' },
    { path: '/privacy-policy', priority: 0.2, freq: 'yearly' },
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((s) => ({
    url: s.path === '/' ? SITE_URL : `${SITE_URL}${s.path}`,
    lastModified: now,
    changeFrequency: s.freq,
    priority: s.priority,
  }));

  const areaEntries: MetadataRoute.Sitemap = areaSlugs.map((slug) => ({
    url: `${SITE_URL}/areas/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...staticEntries, ...areaEntries];
}
