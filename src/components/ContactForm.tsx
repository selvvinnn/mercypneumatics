import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { productCategories } from '../data/productCategories';
import { products } from '../data/products';
import { siteConfig } from '../data/siteConfig';
import Icon from './Icon';

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  interest: string;
  quantity: string;
  message: string;
};

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = {
  name: '',
  company: '',
  email: '',
  phone: '',
  interest: '',
  quantity: '',
  message: '',
};

function validate(form: FormState): Errors {
  const errors: Errors = {};
  if (!form.name.trim()) errors.name = 'Please enter your name.';
  if (!form.company.trim()) errors.company = 'Please enter your company name.';
  if (!form.email.trim()) errors.email = 'Please enter your work email.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter a valid email address.';
  if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 10)
    errors.phone = 'Enter a valid phone number.';
  if (!form.interest) errors.interest = 'Select a product or category.';
  if (form.quantity.trim() && !/^\d{1,6}$/.test(form.quantity.trim()))
    errors.quantity = 'Enter a numeric quantity.';
  if (form.message.trim().length < 10) errors.message = 'Please describe your requirement (min. 10 characters).';
  return errors;
}

type Props = {
  initialProduct?: string | null;
};

export default function ContactForm({ initialProduct }: Props) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [reference, setReference] = useState('');

  const interestOptions = useMemo(() => {
    const categories = productCategories.map((c) => ({ value: `category:${c.id}`, label: c.name }));
    const items = products.map((p) => ({ value: `product:${p.id}`, label: p.name }));
    return [
      { value: '', label: 'Select a product or category' },
      ...items,
      { value: 'general', label: 'General enquiry' },
      ...categories,
    ];
  }, []);

  // Prefill from ?product= query param (also accepts category ids).
  useEffect(() => {
    if (!initialProduct) return;
    const byId = products.some((p) => p.id === initialProduct);
    const byCategory = productCategories.some((c) => c.id === initialProduct);
    if (byId) setForm((prev) => ({ ...prev, interest: `product:${initialProduct}` }));
    else if (byCategory) setForm((prev) => ({ ...prev, interest: `category:${initialProduct}` }));
  }, [initialProduct]);

  const setField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (touched[key]) {
      const next = validate({ ...form, [key]: value });
      setErrors((prev) => ({ ...prev, [key]: next[key] }));
    }
  };

  const blurField = (key: keyof FormState) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
    const next = validate(form);
    setErrors((prev) => ({ ...prev, [key]: next[key] }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    setTouched({ name: true, company: true, email: true, phone: true, interest: true, quantity: true, message: true });
    if (Object.keys(found).length > 0) {
      const firstKey = (['name', 'company', 'email', 'phone', 'interest', 'quantity', 'message'] as const).find(
        (key) => found[key],
      );
      if (firstKey) document.getElementById(`field-${firstKey}`)?.focus();
      return;
    }

    setStatus('submitting');
    const ref = `AP-ENQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    window.setTimeout(() => {
      setReference(ref);
      setStatus('success');
    }, 650);
  };

  if (status === 'success') {
    return (
      <div
        className="rounded border border-border-subtle bg-surface-white p-6 md:p-8"
        role="status"
        aria-live="polite"
      >
        <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded border border-primary/30 bg-surface-light text-primary">
          <Icon name="task_alt" className="text-[24px]" />
        </span>
        <h3 className="font-headline-md text-headline-md text-surface-dark">Enquiry received</h3>
        <p className="mt-2 font-body-md text-body-md text-text-muted">
          Your reference number is <strong className="font-label-mono-lg text-label-mono-lg text-primary">{reference}</strong>.
          Keep it handy when you follow up with our team.
        </p>
        <div className="mt-5 rounded border border-border-subtle bg-surface-light p-4">
          <p className="mono-label mb-1 text-text-muted">Next steps</p>
          <ul className="space-y-1.5 font-body-sm text-body-sm text-text-primary">
            <li className="flex items-start gap-2">
              <Icon name="check_small" className="mt-0.5 text-[16px] text-primary" />
              We review your requirement and application details.
            </li>
            <li className="flex items-start gap-2">
              <Icon name="check_small" className="mt-0.5 text-[16px] text-primary" />
              You receive a configuration recommendation with lead time.
            </li>
            <li className="flex items-start gap-2">
              <Icon name="check_small" className="mt-0.5 text-[16px] text-primary" />
              Quotation follows after scope confirmation.
            </li>
          </ul>
        </div>
        <p className="mt-4 font-label-mono-sm text-label-mono-sm text-text-muted">
          Note: this is a front-end demo submission. Connect an email or CRM endpoint before launch.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(EMPTY);
            setErrors({});
            setTouched({});
            setStatus('idle');
          }}
          className="mt-5 rounded border border-border-subtle px-4 py-2.5 font-label-mono-sm text-label-mono-sm uppercase tracking-wider text-text-primary transition-colors hover:border-primary hover:text-primary"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  const errorText = (key: keyof FormState) =>
    touched[key] && errors[key] ? (
      <p id={`error-${key}`} className="mt-1 flex items-center gap-1 font-body-sm text-[13px] text-accent-signal">
        <Icon name="error" className="text-[14px]" />
        {errors[key]}
      </p>
    ) : null;

  const inputClass = (key: keyof FormState) =>
    [
      'w-full rounded border bg-surface-white px-3 py-2.5 font-body-sm text-base text-text-primary placeholder:text-text-muted transition-colors focus:outline-none focus:ring-0 sm:text-body-sm',
      touched[key] && errors[key]
        ? 'border-accent-signal focus:border-accent-signal'
        : 'border-border-subtle focus:border-primary',
    ].join(' ');

  const labelClass = 'mb-1.5 flex items-center gap-1 font-label-mono-sm text-label-mono-sm uppercase text-text-primary';
  const requiredMark = <span className="text-accent-signal">*</span>;

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="field-name" className={labelClass}>
            Full Name {requiredMark}
          </label>
          <input
            id="field-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(event) => setField('name', event.target.value)}
            onBlur={() => blurField('name')}
            aria-invalid={Boolean(touched.name && errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            placeholder="Your name"
            className={inputClass('name')}
          />
          {errorText('name')}
        </div>

        <div>
          <label htmlFor="field-company" className={labelClass}>
            Company {requiredMark}
          </label>
          <input
            id="field-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={form.company}
            onChange={(event) => setField('company', event.target.value)}
            onBlur={() => blurField('company')}
            aria-invalid={Boolean(touched.company && errors.company)}
            aria-describedby={errors.company ? 'error-company' : undefined}
            placeholder="Company name"
            className={inputClass('company')}
          />
          {errorText('company')}
        </div>

        <div>
          <label htmlFor="field-email" className={labelClass}>
            Work Email {requiredMark}
          </label>
          <input
            id="field-email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => setField('email', event.target.value)}
            onBlur={() => blurField('email')}
            aria-invalid={Boolean(touched.email && errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            placeholder="name@company.com"
            className={inputClass('email')}
          />
          {errorText('email')}
        </div>

        <div>
          <label htmlFor="field-phone" className={labelClass}>
            Phone
          </label>
          <input
            id="field-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(event) => setField('phone', event.target.value)}
            onBlur={() => blurField('phone')}
            aria-invalid={Boolean(touched.phone && errors.phone)}
            aria-describedby={errors.phone ? 'error-phone' : undefined}
            placeholder="+91 00000 00000"
            className={inputClass('phone')}
          />
          {errorText('phone')}
        </div>

        <div>
          <label htmlFor="field-quantity" className={labelClass}>
            Quantity (Nos.)
          </label>
          <input
            id="field-quantity"
            name="quantity"
            type="text"
            inputMode="numeric"
            value={form.quantity}
            onChange={(event) => setField('quantity', event.target.value)}
            onBlur={() => blurField('quantity')}
            aria-invalid={Boolean(touched.quantity && errors.quantity)}
            aria-describedby={errors.quantity ? 'error-quantity' : undefined}
            placeholder="e.g. 25"
            className={inputClass('quantity')}
          />
          {errorText('quantity')}
        </div>

        <div>
          <label htmlFor="field-interest" className={labelClass}>
            Product Interest {requiredMark}
          </label>
          <select
            id="field-interest"
            name="interest"
            value={form.interest}
            onChange={(event) => setField('interest', event.target.value)}
            onBlur={() => blurField('interest')}
            aria-invalid={Boolean(touched.interest && errors.interest)}
            aria-describedby={errors.interest ? 'error-interest' : undefined}
            className={inputClass('interest')}
          >
            {interestOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {errorText('interest')}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="field-message" className={labelClass}>
            Requirement {requiredMark}
          </label>
          <textarea
            id="field-message"
            name="message"
            rows={5}
            value={form.message}
            onChange={(event) => setField('message', event.target.value)}
            onBlur={() => blurField('message')}
            aria-invalid={Boolean(touched.message && errors.message)}
            aria-describedby={errors.message ? 'error-message' : undefined}
            placeholder="Application, operating pressure, stroke or flow requirement, duty cycle, quantity, timeline…"
            className={`${inputClass('message')} resize-y`}
          />
          {errorText('message')}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-border-subtle pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md font-body-sm text-body-sm text-text-muted">
          Prefer to talk first? Call{' '}
          <a href={siteConfig.contact.phoneHref} className="text-primary hover:underline">
            {siteConfig.contact.phone}
          </a>{' '}
          or email{' '}
          <a href={siteConfig.contact.emailHref} className="text-primary hover:underline">
            {siteConfig.contact.email}
          </a>
        </p>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex items-center justify-center gap-2 rounded bg-accent-signal px-6 py-3.5 font-label-mono-sm text-label-mono-sm uppercase tracking-wider text-surface-white transition-colors hover:bg-accent-signal-hover disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'submitting' ? (
            <>
              <Icon name="progress_activity" className="animate-spin text-[16px]" />
              <span>Sending…</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <Icon name="arrow_forward" className="text-[16px]" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
