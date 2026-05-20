import type { ReactNode } from 'react';
import Button from './Button';
import {
  PHONE_DISPLAY,
  PHONE_TEL,
  PRICE_DAYTIME,
  PRICE_OOH,
  HOURS_DAYTIME,
  HOURS_OOH,
} from '@/lib/config';
import { PhoneIcon, CheckIcon, ClockIcon } from './icons';

interface HeroProps {
  title: ReactNode;
  subtitle: string;
  /** Hash target for the secondary "call-back" CTA. */
  formHref?: string;
}

const heroBadges = [
  'F-Gas Certified',
  'REFCOM Registered',
  'City & Guilds Qualified',
  '20+ Years’ Experience',
];

export default function Hero({ title, subtitle, formHref = '#enquiry' }: HeroProps) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div>
          <h1 id="hero-title">{title}</h1>
          <p className="hero__sub">{subtitle}</p>

          <div className="hero__ctas">
            <a href={`tel:${PHONE_TEL}`} className="btn btn--primary btn--lg">
              <PhoneIcon className="btn__icon" />
              Call {PHONE_DISPLAY}
            </a>
            <Button href={formHref} variant="secondary" size="lg">
              Get a call-back
            </Button>
          </div>

          <p className="hero__priceteaser">
            <ClockIcon style={{ width: 18, height: 18 }} />
            From <strong>{PRICE_DAYTIME}</strong> · {HOURS_DAYTIME}
          </p>

          <ul className="hero__badges">
            {heroBadges.map((b) => (
              <li key={b}>
                <CheckIcon />
                {b}
              </li>
            ))}
          </ul>
        </div>

        <aside className="card hero__panel" aria-label="Availability and pricing summary">
          <p className="hero__avail">
            <span className="hero__dot" aria-hidden="true" />
            Emergency line open now
          </p>
          <div className="hero__prices">
            <div>
              <span className="hero__priceval">{PRICE_DAYTIME}</span>
              <span className="hero__pricelbl">{HOURS_DAYTIME}</span>
            </div>
            <div>
              <span className="hero__priceval">{PRICE_OOH}</span>
              <span className="hero__pricelbl">{HOURS_OOH}</span>
            </div>
          </div>
          <ul className="hero__panellist">
            <li>
              <CheckIcon /> Fixed call-out price, agreed before we travel
            </li>
            <li>
              <CheckIcon /> Common parts carried for first-visit fixes
            </li>
            <li>
              <CheckIcon /> All major brands serviced
            </li>
          </ul>
          <a
            href={`tel:${PHONE_TEL}`}
            className="btn btn--primary btn--block btn--lg"
          >
            <PhoneIcon className="btn__icon" />
            Call now
          </a>
        </aside>
      </div>
    </section>
  );
}
