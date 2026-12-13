import type { Product } from '../data/products';
import SchematicArt from './SchematicArt';

type Props = {
  product: Product;
  context?: 'card' | 'detail';
  /** Overrides the product's main image, e.g. to show a selected gallery shot. */
  src?: string;
};

/**
 * Shared product media: video where supplied, then photography, then the
 * blueprint schematic fallback. Videos autoplay muted (browser requirement)
 * and expose play/pause controls.
 */
export default function ProductMedia({ product, context = 'card', src }: Props) {
  if (product.video) {
    return (
      <video
        src={product.video}
        poster={product.videoPoster}
        autoPlay
        muted
        loop
        playsInline
        controls
        preload="metadata"
        aria-label={`${product.name} product video`}
        className={`h-full w-full ${
          context === 'detail' ? 'bg-surface-dark object-contain' : 'bg-surface-light object-cover'
        }`}
      >
        Your browser does not support embedded video.
      </video>
    );
  }

  if (product.image || src) {
    return (
      <img
        src={src ?? product.image ?? undefined}
        alt={product.name}
        loading="lazy"
        className={
          context === 'detail'
            ? 'h-full w-full object-cover'
            : 'h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-105'
        }
      />
    );
  }

  return <SchematicArt kind={product.schematic ?? 'cylinder'} />;
}
