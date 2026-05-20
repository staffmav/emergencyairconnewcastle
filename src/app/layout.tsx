import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import StickyCallBar from '@/components/StickyCallBar';
import Scripts from '@/components/Scripts';
import { SITE_NAME, SITE_URL, PHONE_DISPLAY } from '@/lib/config';

// Self-hosted variable font via next/font (no runtime font CDN). The hero subset
// is preloaded automatically. Exposed to CSS as --font-sans.
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Emergency Air Conditioning Newcastle | ${PHONE_DISPLAY}`,
  description: `Emergency air conditioning repairs across Newcastle & the North East. F-Gas engineers, fixed call-out pricing. Call ${PHONE_DISPLAY}.`,
  applicationName: SITE_NAME,
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  formatDetection: { telephone: true },
};

export const viewport = {
  themeColor: '#0b2545',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={inter.variable}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <StickyCallBar />
        <Scripts />
      </body>
    </html>
  );
}
