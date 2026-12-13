import { Link } from 'react-router-dom';
import type { ProductCategory } from '../data/productCategories';
import Icon from './Icon';
import SchematicArt from './SchematicArt';

type Props = {
  category: ProductCategory;
  index?: number;
};

export default function ProductCategoryCard({ category, index = 0 }: Props) {
  const signalBadge = category.badgeTone === 'signal';

  return (
    <article
      className="group relative flex h-full flex-col justify-between rounded border border-border-subtle bg-surface-white p-5 transition-all duration-200 hover:border-primary-container hover:shadow-surface-md"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      <span className="absolute left-0 top-0 h-0.5 w-0 bg-primary-container transition-all duration-300 group-hover:w-full" />

      <div>
        <div className="mb-3 flex items-start justify-between gap-2">
          <span className="font-label-mono-sm text-label-mono-sm font-bold text-primary">{category.code}</span>
          <span
            className={`shrink-0 rounded border px-2 py-0.5 font-label-mono-sm text-label-mono-sm ${
              signalBadge
                ? 'border-accent-signal/40 bg-signal-pale text-accent-signal-hover'
                : 'border-border-subtle bg-surface-light text-text-muted'
            }`}
          >
            {category.badge}
          </span>
        </div>

        <div className="mb-4 flex h-36 items-center justify-center overflow-hidden rounded border border-border-subtle bg-surface-light blueprint-grid-panel">
          {category.image ? (
            <img
              src={category.image}
              alt={category.name}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            />
          ) : (
            <SchematicArt kind={category.schematic ?? 'cylinder'} />
          )}
        </div>

        <h3 className="font-headline-sm text-headline-sm text-surface-dark transition-colors group-hover:text-primary">
          {category.name}
        </h3>
        <p className="mt-2 font-body-sm text-body-sm text-text-muted">{category.description}</p>
      </div>

      <Link
        to={`/products?category=${encodeURIComponent(category.id)}`}
        className="mt-4 inline-flex min-h-11 items-center gap-1 border-t border-border-subtle pt-3 font-label-mono-sm text-label-mono-sm text-primary transition-colors group-hover:text-primary-container lg:min-h-0"
        aria-label={`Explore ${category.name}`}
      >
        <span>Explore Products</span>
        <Icon name="arrow_forward" className="text-[14px]" />
      </Link>
    </article>
  );
}
