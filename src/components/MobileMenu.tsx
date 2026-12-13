import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { productCategories } from '../data/productCategories';
import { siteConfig } from '../data/siteConfig';
import BrandMark from './BrandMark';
import Icon from './Icon';

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({ open, onClose }: Props) {
  const location = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);

  // Close whenever the route changes.
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.search]);

  // Lock scroll + escape to close.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    panelRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Site navigation">
      <div className="absolute inset-0 bg-surface-dark/60" onMouseDown={onClose} aria-hidden="true" />
      <div
        ref={panelRef}
        className="absolute inset-x-0 top-0 max-h-full overflow-y-auto bg-surface-white shadow-surface-lg animate-slide-down"
      >
        {/* Menu header */}
        <div className="flex h-header items-center justify-between border-b border-border-subtle px-gutter-mobile">
          <Link to="/" className="flex items-center gap-3" onClick={onClose}>
            <BrandMark size={36} />
            <span className="flex flex-col">
              <span className="font-headline-sm text-headline-sm font-extrabold uppercase leading-none tracking-tight text-surface-dark">
                {siteConfig.name}
              </span>
              <span className="mt-1 font-label-mono-sm text-label-mono-sm uppercase text-text-muted">
                {siteConfig.tagline}
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-border-subtle text-text-primary transition-colors hover:border-primary hover:text-primary"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </div>

        <nav
          className="px-gutter-mobile pb-[max(2rem,env(safe-area-inset-bottom))] pt-4"
          aria-label="Mobile"
        >
          <ul className="mb-6">
            {siteConfig.nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={onClose}
                  className="flex items-center justify-between border-b border-border-subtle py-4 font-headline-md text-headline-md text-surface-dark transition-colors hover:text-primary"
                >
                  <span>{item.label}</span>
                  <Icon name="arrow_forward" className="text-[18px] text-text-muted" />
                </Link>
              </li>
            ))}
          </ul>

          <p className="mono-label mb-3 text-primary">Product Catalog</p>
          <ul className="mb-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {productCategories.map((category) => (
              <li key={category.id}>
                <Link
                  to={`/products?category=${encodeURIComponent(category.id)}`}
                  onClick={onClose}
                  className="flex min-h-11 items-center justify-between rounded border border-border-subtle bg-surface-light px-3 py-2.5 font-body-sm text-body-sm text-text-primary transition-colors hover:border-primary hover:text-primary"
                >
                  <span>{category.navLabel}</span>
                  <Icon name="chevron_right" className="text-[16px] text-text-muted" />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mb-4 rounded border border-border-subtle bg-surface-light p-4">
            <p className="mono-label mb-2 text-text-muted">Contact</p>
            <a
              href={siteConfig.contact.phoneHref}
              className="flex min-h-11 items-center gap-2 font-label-mono-lg text-label-mono-lg font-bold text-surface-dark"
            >
              <Icon name="call" className="text-[16px] text-primary" />
              {siteConfig.contact.phone}
            </a>
            <a
              href={siteConfig.contact.emailHref}
              className="flex min-h-11 items-center gap-2 font-body-sm text-body-sm text-text-muted hover:text-primary"
            >
              <Icon name="mail" className="text-[16px] text-primary" />
              {siteConfig.contact.email}
            </a>
          </div>

          <Link
            to="/contact"
            onClick={onClose}
            className="flex w-full items-center justify-center gap-2 rounded bg-accent-signal px-5 py-3.5 font-label-mono-sm text-label-mono-sm uppercase tracking-wider text-surface-white transition-colors hover:bg-accent-signal-hover"
          >
            <span>Request a Quote</span>
            <Icon name="arrow_forward" className="text-[16px]" />
          </Link>
        </nav>
      </div>
    </div>,
    document.body,
  );
}
