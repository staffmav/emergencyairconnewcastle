'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { PHONE_DISPLAY, PHONE_TEL, SITE_NAME } from '@/lib/config';
import { trackCall } from '@/lib/analytics';
import { MenuIcon, CloseIcon, PhoneIcon, SnowflakeIcon } from './icons';

const navLinks = [
  { href: '/emergency-air-conditioning-repair', label: 'Service' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/areas-we-cover', label: 'Areas' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu on Escape for keyboard users.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="brand" aria-label={`${SITE_NAME} — home`}>
          <SnowflakeIcon className="brand__mark" style={{ color: 'var(--color-teal)' }} />
          <span>
            Emergency Aircon <strong>Newcastle</strong>
          </span>
        </Link>

        <nav className="nav" aria-label="Primary">
          <ul className="nav__links" id="primary-nav" data-open={open}>
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="header__cta">
            <a
              href={`tel:${PHONE_TEL}`}
              className="header__phone"
              onClick={() => trackCall('header')}
            >
              {PHONE_DISPLAY}
            </a>
            <a
              href={`tel:${PHONE_TEL}`}
              className="btn btn--primary"
              onClick={() => trackCall('header_button')}
            >
              <PhoneIcon className="btn__icon" />
              Call now
            </a>
            <button
              type="button"
              className="nav__toggle"
              aria-expanded={open}
              aria-controls="primary-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
