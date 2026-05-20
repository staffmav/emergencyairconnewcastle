'use client';

import { useId, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { FORMSPREE_ENDPOINT, PHONE_DISPLAY, PHONE_TEL } from '@/lib/config';

const PHONE_RE = /^0[0-9]{9,10}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POSTCODE_RE = /^([A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2})$/i;

type PropertyType = 'Home' | 'Commercial';
type Urgency = 'Right now' | 'Today' | 'This week';

interface FormState {
  name: string;
  phone: string;
  email: string;
  postcode: string;
  property: PropertyType;
  message: string;
  urgency: Urgency;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

interface EmergencyFormProps {
  /** Sets the hidden _subject sent to Formspree. */
  subject: string;
  /** Pre-select the property type (e.g. on the commercial page). */
  defaultProperty?: PropertyType;
}

const initial = (defaultProperty: PropertyType): FormState => ({
  name: '',
  phone: '',
  email: '',
  postcode: '',
  property: defaultProperty,
  message: '',
  urgency: 'Right now',
});

export default function EmergencyForm({
  subject,
  defaultProperty = 'Home',
}: EmergencyFormProps) {
  const router = useRouter();
  const uid = useId();
  const [values, setValues] = useState<FormState>(initial(defaultProperty));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  function validate(v: FormState): FieldErrors {
    const e: FieldErrors = {};
    if (!v.name.trim()) e.name = 'Please enter your name.';
    const phone = v.phone.replace(/\s+/g, '');
    if (!phone) e.phone = 'Please enter your phone number.';
    else if (!PHONE_RE.test(phone))
      e.phone = 'Enter a valid UK phone number, e.g. 0191 743 9144.';
    if (!v.email.trim()) e.email = 'Please enter your email.';
    else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address.';
    if (!v.postcode.trim()) e.postcode = 'Please enter your postcode.';
    else if (!POSTCODE_RE.test(v.postcode.trim()))
      e.postcode = 'Enter a valid UK postcode, e.g. NE1 1AA.';
    return e;
  }

  async function handleSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    setSubmitError(false);

    // Honeypot — if a bot filled the hidden field, pretend success and stop.
    const form = ev.currentTarget;
    const gotcha = (form.elements.namedItem('_gotcha') as HTMLInputElement)?.value;
    if (gotcha) {
      router.push('/thank-you');
      return;
    }

    const found = validate(values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      const firstKey = Object.keys(found)[0];
      const el = form.querySelector<HTMLElement>(`[name="${firstKey}"]`);
      el?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const data = new FormData();
      data.append('name', values.name.trim());
      data.append('phone', values.phone.trim());
      data.append('email', values.email.trim());
      data.append('postcode', values.postcode.trim().toUpperCase());
      data.append('property', values.property);
      data.append('message', values.message.trim());
      data.append('urgency', values.urgency);
      data.append('_subject', subject);

      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        router.push('/thank-you');
      } else {
        setSubmitError(true);
        setSubmitting(false);
      }
    } catch {
      setSubmitError(true);
      setSubmitting(false);
    }
  }

  const fid = (name: string) => `${uid}-${name}`;
  const errId = (name: string) => `${uid}-${name}-err`;

  return (
    <form className="form form--card" onSubmit={handleSubmit} noValidate>
      <div aria-live="polite">
        {submitError && (
          <p className="form__status form__status--error" role="alert">
            Sorry — something went wrong. Please call us on{' '}
            <a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>.
          </p>
        )}
      </div>

      {/* Honeypot — visually hidden, ignored by humans, tempting to bots. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor={fid('gotcha')}>Leave this field empty</label>
        <input id={fid('gotcha')} type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="form__row form__row--2">
        <div className="field">
          <label htmlFor={fid('name')}>
            Full name <span className="req">*</span>
          </label>
          <input
            id={fid('name')}
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => set('name', e.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? errId('name') : undefined}
          />
          {errors.name && (
            <span className="field__error" id={errId('name')}>
              {errors.name}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor={fid('phone')}>
            Phone number <span className="req">*</span>
          </label>
          <input
            id={fid('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={(e) => set('phone', e.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={errors.phone ? errId('phone') : undefined}
          />
          {errors.phone && (
            <span className="field__error" id={errId('phone')}>
              {errors.phone}
            </span>
          )}
        </div>
      </div>

      <div className="form__row form__row--2">
        <div className="field">
          <label htmlFor={fid('email')}>
            Email <span className="req">*</span>
          </label>
          <input
            id={fid('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => set('email', e.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? errId('email') : undefined}
          />
          {errors.email && (
            <span className="field__error" id={errId('email')}>
              {errors.email}
            </span>
          )}
        </div>

        <div className="field">
          <label htmlFor={fid('postcode')}>
            Postcode <span className="req">*</span>
          </label>
          <input
            id={fid('postcode')}
            name="postcode"
            type="text"
            inputMode="text"
            autoComplete="postal-code"
            required
            value={values.postcode}
            onChange={(e) => set('postcode', e.target.value)}
            aria-invalid={errors.postcode ? true : undefined}
            aria-describedby={errors.postcode ? errId('postcode') : undefined}
          />
          {errors.postcode && (
            <span className="field__error" id={errId('postcode')}>
              {errors.postcode}
            </span>
          )}
        </div>
      </div>

      <fieldset className="fieldset">
        <legend className="fieldset__legend">Type of property</legend>
        <div className="radio-row">
          {(['Home', 'Commercial'] as PropertyType[]).map((opt) => (
            <label className="radio" key={opt}>
              <input
                type="radio"
                name="property"
                value={opt}
                checked={values.property === opt}
                onChange={() => set('property', opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="fieldset">
        <legend className="fieldset__legend">How urgent is it?</legend>
        <div className="radio-row">
          {(['Right now', 'Today', 'This week'] as Urgency[]).map((opt) => (
            <label className="radio" key={opt}>
              <input
                type="radio"
                name="urgency"
                value={opt}
                checked={values.urgency === opt}
                onChange={() => set('urgency', opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor={fid('message')}>Brief description of the problem</label>
        <textarea
          id={fid('message')}
          name="message"
          value={values.message}
          onChange={(e) => set('message', e.target.value)}
          placeholder="e.g. Office unit blowing warm air and showing an error code"
        />
      </div>

      <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={submitting}>
        {submitting ? 'Sending…' : 'Request emergency call-out'}
      </button>

      <p className="form__note">
        In a hurry? Call us directly on{' '}
        <a href={`tel:${PHONE_TEL}`} style={{ fontWeight: 700 }}>
          {PHONE_DISPLAY}
        </a>
        .
      </p>
    </form>
  );
}
