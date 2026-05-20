'use client';

import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/config';
import { trackCall } from '@/lib/analytics';
import { PhoneIcon } from './icons';

/**
 * Always-visible call CTA: a full-width bottom bar on mobile, a floating pill on
 * desktop. The body has bottom padding equal to the bar height so nothing is hidden.
 */
export default function StickyCallBar() {
  return (
    <div className="callbar">
      <a
        href={`tel:${PHONE_TEL}`}
        className="callbar__link"
        onClick={() => trackCall('sticky_bar')}
        aria-label={`Call our emergency line now on ${PHONE_DISPLAY}`}
      >
        <PhoneIcon className="callbar__icon" />
        <span className="callbar__label">
          {PHONE_DISPLAY}
          <small>Call now — emergency line</small>
        </span>
      </a>
    </div>
  );
}
