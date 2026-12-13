import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { useNavigate } from 'react-router-dom';
import type { Product } from '../data/products';
import { getCategory } from '../data/productCategories';
import Icon from './Icon';
import ProductMedia from './ProductMedia';

type Props = {
  product: Product | null;
  onClose: () => void;
};

const EXIT_MS = 220;

export default function ProductQuickView({ product, onClose }: Props) {
  const [mounted, setMounted] = useState(false);
  const [shown, setShown] = useState(false);
  const [lastProduct, setLastProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const navigate = useNavigate();

  // Mount / unmount with a short open & close animation.
  useEffect(() => {
    if (product) {
      setLastProduct(product);
      setMounted(true);
      const frame = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(frame);
    }
    setShown(false);
    const timer = window.setTimeout(() => {
      setMounted(false);
      setLastProduct(null);
    }, EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [product]);

  // Reset the selected gallery image whenever a different product is shown.
  useEffect(() => {
    setActiveImage(null);
  }, [product]);

  // Scroll lock + focus management + escape handling while open.
  useEffect(() => {
    if (!product) return;

    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      restoreFocusRef.current?.focus?.();
    };
  }, [product, onClose]);

  const visible = mounted ? lastProduct : null;
  if (!visible) return null;

  const category = getCategory(visible.categoryId);
  const isShown = shown && Boolean(product);
  const galleryImages = visible.image
    ? [visible.image, ...(visible.gallery ?? [])]
    : (visible.gallery ?? []);
  const shownImage =
    activeImage && galleryImages.includes(activeImage) ? activeImage : galleryImages[0];

  const handleBackdrop = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) onClose();
  };

  const enquire = () => {
    onClose();
    navigate(`/contact?product=${encodeURIComponent(visible.id)}`);
  };

  return (
    <div
      className={`fixed inset-0 z-[70] flex items-end justify-center bg-surface-dark/70 p-0 backdrop-blur-[2px] transition-opacity duration-200 sm:items-center sm:p-4 ${
        isShown ? 'opacity-100' : 'opacity-0'
      }`}
      onMouseDown={handleBackdrop}
      role="presentation"
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-view-title"
        className={`flex max-h-[94vh] w-full flex-col overflow-hidden border border-border-subtle bg-surface-white shadow-surface-lg transition-all duration-200 sm:max-h-[90vh] sm:max-w-2xl sm:rounded ${
          isShown ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-4 scale-[0.98] opacity-0'
        }`}
      >
        {/* Dark technical header */}
        <div className="flex shrink-0 items-center justify-between border-b border-border-dark bg-surface-dark px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-block h-2 w-2 shrink-0 bg-accent-signal" />
            <span className="mono-label truncate text-primary-fixed">{visible.sku}</span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close quick view"
            className="inline-flex h-11 w-11 items-center justify-center rounded text-text-muted transition-colors hover:bg-surface-dark-secondary hover:text-surface-white lg:h-auto lg:w-auto lg:p-1.5"
          >
            <Icon name="close" className="text-[20px]" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="flex h-52 flex-col border-b border-border-subtle bg-surface-light sm:h-auto sm:min-h-[240px] sm:border-b-0 sm:border-r">
              <div className="flex min-h-0 flex-1 items-center justify-center">
                <ProductMedia product={visible} context="detail" src={shownImage} />
              </div>
              {galleryImages.length > 1 ? (
                <div className="flex shrink-0 gap-2 border-t border-border-subtle bg-surface-white p-2">
                  {galleryImages.map((src, index) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setActiveImage(src)}
                      aria-label={`Show ${visible.name} image ${index + 1}`}
                      aria-pressed={shownImage === src}
                      className={`h-14 w-14 overflow-hidden rounded border transition-colors ${
                        shownImage === src
                          ? 'border-primary ring-1 ring-primary'
                          : 'border-border-subtle hover:border-primary-container'
                      }`}
                    >
                      <img src={src} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="p-5 sm:p-6">
              <span className="mono-label text-primary">{category?.name ?? 'Product'}</span>
              <h3
                id="quick-view-title"
                className="mt-2 font-headline-md text-headline-md text-surface-dark"
              >
                {visible.name}
              </h3>
              <p className="mt-2 font-body-md text-body-md text-text-muted">{visible.description}</p>

              {visible.highlights.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 gap-2 border border-border-subtle bg-surface-light p-3 sm:grid-cols-1">
                  {visible.highlights.map((row) => (
                    <div
                      key={row.label}
                      className="flex items-baseline justify-between gap-3 font-label-mono-sm text-label-mono-sm"
                    >
                      <span className="text-text-muted uppercase">{row.label}</span>
                      <span className="text-right text-surface-dark">{row.value}</span>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {/* Specifications */}
          <div className="border-t border-border-subtle p-5 sm:p-6">
            <h4 className="mono-label mb-3 text-text-muted">Technical Specifications</h4>
            <dl className="divide-y divide-border-subtle border border-border-subtle">
              {visible.specs.map((spec, index) => (
                <div
                  key={spec.label}
                  className={`flex flex-col gap-1 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 ${
                    index % 2 === 1 ? 'bg-surface-light' : 'bg-surface-white'
                  }`}
                >
                  <dt className="mono-label text-text-muted">{spec.label}</dt>
                  <dd className="font-label-mono-sm text-label-mono-sm text-surface-dark sm:text-right">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Features + applications */}
          <div className="grid grid-cols-1 gap-6 border-t border-border-subtle p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <h4 className="mono-label mb-3 text-text-muted">Features</h4>
              <ul className="space-y-2">
                {visible.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 font-body-sm text-body-sm text-text-primary">
                    <Icon name="check_small" className="mt-0.5 text-[16px] text-primary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="mono-label mb-3 text-text-muted">Applications</h4>
              <ul className="flex flex-wrap gap-2">
                {visible.applications.map((application) => (
                  <li
                    key={application}
                    className="border border-border-subtle bg-surface-light px-2.5 py-1 font-label-mono-sm text-label-mono-sm text-surface-dark"
                  >
                    {application}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky footer actions */}
        <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-border-subtle bg-surface-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:pb-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-11 rounded border border-border-subtle px-4 py-2.5 font-label-mono-sm text-label-mono-sm uppercase tracking-wider text-text-primary transition-colors hover:bg-surface-light lg:min-h-0"
          >
            Close
          </button>
          <button
            type="button"
            onClick={enquire}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded bg-accent-signal px-5 py-2.5 font-label-mono-sm text-label-mono-sm uppercase tracking-wider text-surface-white transition-colors hover:bg-accent-signal-hover lg:min-h-0"
          >
            <span>Request Quote</span>
            <Icon name="arrow_forward" className="text-[16px]" />
          </button>
        </div>
      </div>
    </div>
  );
}
