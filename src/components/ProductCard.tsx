import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import { getCategory } from '../data/productCategories';
import ProductMedia from './ProductMedia';
import { useQuickView } from './QuickViewContext';

type Props = {
  product: Product;
  index?: number;
};

export default function ProductCard({ product, index = 0 }: Props) {
  const { open } = useQuickView();
  const category = getCategory(product.categoryId);
  const signalBadge = product.badgeTone === 'signal';

  return (
    <article
      className="group relative flex flex-col overflow-hidden rounded border border-border-subtle bg-surface-white transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-container hover:shadow-surface-md"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      <span className="absolute left-0 top-0 h-0.5 w-0 bg-primary-container transition-all duration-300 group-hover:w-full" />

      {/* Technical header strip */}
      <div className="flex items-center justify-between gap-2 border-b border-border-subtle bg-surface-light px-3 py-2.5">
        <span className="truncate rounded border border-[#CBD5E1] bg-[#EDF2F7] px-2 py-0.5 font-label-mono-sm text-label-mono-sm uppercase text-surface-dark">
          {product.sku}
        </span>
        {product.badge ? (
          <span
            className={`flex shrink-0 items-center gap-1.5 font-label-mono-sm text-[10px] uppercase font-bold ${
              signalBadge ? 'text-accent-signal' : 'text-primary'
            }`}
          >
            <span className={`inline-block h-1.5 w-1.5 ${signalBadge ? 'bg-accent-signal' : 'bg-primary'}`} />
            {product.badge}
          </span>
        ) : (
          <span className="mono-label shrink-0 text-text-muted">{category?.code ?? ''}</span>
        )}
      </div>

      {/* Product visual */}
      <div className="relative h-44 overflow-hidden border-b border-border-subtle bg-surface-light blueprint-grid-panel">
        <ProductMedia product={product} context="card" />
        <span
          className={`absolute left-2 border border-border-subtle bg-surface-white/90 px-1.5 py-0.5 font-label-mono-sm text-[10px] uppercase text-text-muted ${
            product.video ? 'top-2' : 'bottom-2'
          }`}
        >
          {category?.navLabel ?? 'Product'}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-headline-sm text-headline-sm leading-snug text-surface-dark transition-colors group-hover:text-primary">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 font-body-sm text-body-sm text-text-muted">{product.shortDescription}</p>

        <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-border-subtle pt-3 font-label-mono-sm">
          {product.highlights.slice(0, 3).map((row, rowIndex) => (
            <div
              key={row.label}
              className={`rounded border border-border-subtle bg-surface-light p-1.5 ${
                rowIndex === 2 ? 'col-span-2' : ''
              }`}
            >
              <dt className="block text-[10px] uppercase text-text-muted">{row.label}</dt>
              <dd className="text-xs font-bold text-text-primary">{row.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto pt-4">
          <div className="flex items-stretch gap-2 border-t border-border-subtle pt-3">
            <button
              type="button"
              onClick={() => open(product)}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded border border-border-subtle px-3 py-2 text-center font-label-mono-sm text-xs uppercase font-semibold text-text-primary transition-colors hover:border-primary hover:bg-surface-light lg:min-h-0"
              aria-label={`Quick view: ${product.name}`}
            >
              Quick View
            </button>
            <Link
              to={`/contact?product=${encodeURIComponent(product.id)}`}
              className="inline-flex min-h-11 items-center justify-center rounded bg-accent-signal px-4 py-2 font-label-mono-sm text-xs uppercase font-bold text-surface-white transition-colors hover:bg-accent-signal-hover lg:min-h-0"
              aria-label={`Enquire about ${product.name}`}
            >
              Enquire
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
