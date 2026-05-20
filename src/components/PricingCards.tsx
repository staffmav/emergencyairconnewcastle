import {
  PHONE_DISPLAY,
  PHONE_TEL,
  PRICE_DAYTIME,
  PRICE_OOH,
  HOURS_DAYTIME,
  HOURS_OOH,
} from '@/lib/config';
import { PhoneIcon } from './icons';

export default function PricingCards() {
  return (
    <div className="pricing">
      <div className="pricecard">
        <span className="pricecard__tag">Daytime call-out</span>
        <p className="pricecard__price">
          £100 <span>+ VAT</span>
        </p>
        <p className="pricecard__hours">{HOURS_DAYTIME}</p>
        <p className="pricecard__desc">
          Our standard rate for emergency call-outs booked during normal working
          hours. You’ll know the price before we travel — no hidden extras.
        </p>
        <a
          href={`tel:${PHONE_TEL}`}
          className="btn btn--primary btn--block"
          aria-label={`Call ${PHONE_DISPLAY} for a daytime call-out at ${PRICE_DAYTIME}`}
        >
          <PhoneIcon className="btn__icon" />
          Call now
        </a>
      </div>

      <div className="pricecard pricecard--accent">
        <span className="pricecard__tag">Out-of-hours emergency</span>
        <p className="pricecard__price">£150</p>
        <p className="pricecard__hours">{HOURS_OOH}</p>
        <p className="pricecard__desc">
          When you need us outside normal working hours, we turn out specially to
          get your system back online — at one clear, fixed rate.
        </p>
        <a
          href={`tel:${PHONE_TEL}`}
          className="btn btn--primary btn--block"
          aria-label={`Call ${PHONE_DISPLAY} for an out-of-hours call-out at ${PRICE_OOH}`}
        >
          <PhoneIcon className="btn__icon" />
          Call now
        </a>
      </div>
    </div>
  );
}
