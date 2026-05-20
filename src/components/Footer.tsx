import Link from 'next/link';
import { PHONE_DISPLAY, PHONE_TEL, EMAIL, SITE_NAME } from '@/lib/config';
import { areas } from '@/data/areas';
import { PhoneIcon, MailIcon } from './icons';

const quickLinks = [
  { href: '/emergency-air-conditioning-repair', label: 'Emergency Repair' },
  { href: '/commercial-emergency-aircon', label: 'Commercial Aircon' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/areas-we-cover', label: 'Areas We Cover' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <p className="footer__brand">{SITE_NAME}</p>
            <p>
              Emergency air conditioning repairs and call-outs across Newcastle
              upon Tyne and the wider North East. Emergencies only — we don’t
              cover new installations.
            </p>
            <p className="footer__contact mt-1">
              <a href={`tel:${PHONE_TEL}`}>
                <PhoneIcon style={{ display: 'inline', verticalAlign: 'middle', width: 18, height: 18, marginRight: 6 }} />
                {PHONE_DISPLAY}
              </a>
            </p>
            <p className="footer__contact">
              <a href={`mailto:${EMAIL}`}>
                <MailIcon style={{ display: 'inline', verticalAlign: 'middle', width: 18, height: 18, marginRight: 6 }} />
                {EMAIL}
              </a>
            </p>
          </div>

          <div>
            <h4>Quick links</h4>
            <ul>
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Areas we cover</h4>
            <ul className="footer__areas">
              {areas.map((a) => (
                <li key={a.slug}>
                  <Link href={`/areas/${a.slug}`}>{a.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {SITE_NAME}. All rights reserved.
          </span>
          <span>UK English · North East England</span>
        </div>
      </div>
    </footer>
  );
}
