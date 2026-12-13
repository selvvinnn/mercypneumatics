import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Button from '../components/Button';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import ProductCard from '../components/ProductCard';
import { productCategories } from '../data/productCategories';
import { products } from '../data/products';
import { galleryPhotos } from '../data/gallery';
import usePageMeta from '../hooks/usePageMeta';

const quickChips = ['Cylinder', 'Solenoid', 'Press', 'Pump'];

export default function Products() {
  usePageMeta({
    title: 'Products',
    description:
      'Catalogue of pneumatic cylinders, valves, hydro-pneumatic presses, intensifier pumps and custom assemblies.',
    canonicalPath: '/products',
  });

  const [params, setParams] = useSearchParams();
  const activeCategory = params.get('category') ?? 'all';
  const query = params.get('q') ?? '';
  const [searchInput, setSearchInput] = useState(query);

  useEffect(() => {
    setSearchInput(query);
  }, [query]);

  const setParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value === null || value === '' || value === 'all') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return products.filter((product) => {
      const categoryMatch = activeCategory === 'all' || product.categoryId === activeCategory;
      if (!categoryMatch) return false;
      if (!needle) return true;
      const categoryName = productCategories.find((c) => c.id === product.categoryId)?.name ?? '';
      const haystack = [product.name, product.shortDescription, product.sku, categoryName]
        .join(' ')
        .toLowerCase();
      return haystack.includes(needle);
    });
  }, [activeCategory, query]);

  const submitSearch = (event: FormEvent) => {
    event.preventDefault();
    setParam('q', searchInput.trim());
  };

  const resetAll = () => {
    setParams(new URLSearchParams(), { replace: true });
    setSearchInput('');
  };

  const activeCategoryLabel =
    productCategories.find((category) => category.id === activeCategory)?.name ?? 'All categories';

  return (
    <>
      {/* 2. PRODUCT HERO */}
      <section className="relative overflow-hidden bg-surface-dark text-surface-white" aria-labelledby="products-hero-title">
        <div className="blueprint-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-container px-gutter-mobile pb-14 pt-14 md:px-gutter-desktop md:pb-16 md:pt-20">
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2">
              <span className="inline-block h-2 w-2 bg-accent-signal" />
              <span className="mono-label text-primary-fixed">Technical product catalogue</span>
            </div>

            <h1
              id="products-hero-title"
              className="max-w-3xl font-headline-xl text-headline-xl-mobile md:text-headline-xl"
            >
              Industrial Pneumatic Solutions
            </h1>

            <p className="mt-5 max-w-2xl font-body-lg text-body-lg text-text-muted">
              Explore pneumatic and hydro-pneumatic components designed for industrial applications, factory
              automation and heavy-duty machinery.
            </p>

            {/* Quick technical search bar */}
            <form onSubmit={submitSearch} className="mt-8 flex max-w-2xl flex-col gap-2 sm:flex-row" role="search">
              <label htmlFor="catalog-search" className="sr-only">
                Search the product catalogue
              </label>
              <div className="flex flex-1 items-center overflow-hidden rounded border border-border-dark bg-surface-dark-secondary focus-within:border-primary-container">
                <Icon name="search" className="ml-3 text-[18px] text-text-muted" />
                <input
                  id="catalog-search"
                  type="search"
                  value={searchInput}
                  onChange={(event) => setSearchInput(event.target.value)}
                  placeholder="Search by product, function or SKU…"
                  className="w-full bg-transparent px-3 py-3 font-body-md text-base text-surface-white placeholder:text-text-muted focus:outline-none sm:text-body-md"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded bg-accent-signal px-6 py-3 font-label-mono-sm text-label-mono-sm uppercase tracking-wider text-surface-white transition-colors hover:bg-accent-signal-hover"
              >
                <span>Search</span>
                <Icon name="arrow_forward" className="text-[16px]" />
              </button>
            </form>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="mono-label text-text-muted">Popular filters:</span>
              {quickChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setParam('q', chip)}
                  className="inline-flex min-h-11 items-center justify-center rounded border border-border-dark px-2.5 py-1 font-label-mono-sm text-label-mono-sm uppercase text-text-muted transition-colors hover:border-primary-container hover:text-surface-white lg:min-h-0"
                >
                  {chip}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. CATEGORY TABS & CONTROLS */}
      <section className="border-b border-border-subtle bg-surface-light" aria-label="Catalogue filters">
        <div className="mx-auto max-w-container px-gutter-mobile md:px-gutter-desktop">
          <div className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto py-3">
            <button
              type="button"
              onClick={() => setParam('category', null)}
              className={`inline-flex min-h-11 shrink-0 items-center justify-center border-b-2 px-3 py-2 font-label-mono-sm text-label-mono-sm uppercase transition-colors lg:min-h-0 ${
                activeCategory === 'all'
                  ? 'border-primary-container font-bold text-primary'
                  : 'border-transparent text-text-muted hover:text-text-primary'
              }`}
            >
              All Categories
            </button>
            {productCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => setParam('category', category.id)}
                className={`inline-flex min-h-11 shrink-0 items-center justify-center border-b-2 px-3 py-2 font-label-mono-sm text-label-mono-sm uppercase transition-colors lg:min-h-0 ${
                  activeCategory === category.id
                    ? 'border-primary-container font-bold text-primary'
                    : 'border-transparent text-text-muted hover:text-text-primary'
                }`}
              >
                {category.navLabel}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3 border-t border-border-subtle py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="mono-label text-text-muted">
              Showing{' '}
              <span className="text-primary">{String(filtered.length).padStart(2, '0')}</span> units
              {activeCategory !== 'all' ? ` · ${activeCategoryLabel}` : ''}
              {query ? ` · “${query}”` : ''}
            </p>
            <div className="flex items-center gap-3">
              <span className="mono-label text-text-muted">{products.length} products in catalogue</span>
              {activeCategory !== 'all' || query ? (
                <button
                  type="button"
                  onClick={resetAll}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded border border-border-subtle bg-surface-white px-3 py-1.5 font-label-mono-sm text-label-mono-sm uppercase text-text-primary transition-colors hover:border-accent-signal hover:text-accent-signal lg:min-h-0"
                >
                  <Icon name="restart_alt" className="text-[15px]" />
                  Reset all
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT GRID */}
      <section className="bg-surface-white py-10 md:py-14" aria-labelledby="grid-title">
        <div className="mx-auto max-w-container px-gutter-mobile md:px-gutter-desktop">
          <h2 id="grid-title" className="sr-only">
            Product catalogue
          </h2>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <Reveal className="rounded border border-border-subtle bg-surface-light p-8 text-center">
              <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded border border-border-subtle bg-surface-white text-text-muted">
                <Icon name="search_off" className="text-[24px]" />
              </span>
              <h3 className="font-headline-md text-headline-md text-surface-dark">No matching products</h3>
              <p className="mx-auto mt-2 max-w-md font-body-md text-body-md text-text-muted">
                Nothing in the catalogue matches this filter. Reset the filters, or tell us the requirement and we
                will confirm whether it can be supplied.
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <Button to="/contact" variant="signal" icon="arrow_forward">
                  Send Your Requirement
                </Button>
                <button
                  type="button"
                  onClick={resetAll}
                  className="rounded border border-border-subtle bg-surface-white px-5 py-2.5 font-label-mono-sm text-label-mono-sm uppercase tracking-wider text-text-primary transition-colors hover:border-primary hover:text-primary"
                >
                  Reset filters
                </button>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 5. PHOTO GALLERY */}
      <section className="bg-surface-container-low py-14 md:py-16" aria-labelledby="gallery-title">
        <div className="mx-auto max-w-container px-gutter-mobile md:px-gutter-desktop">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mono-label text-primary">From the workshop</span>
              <h2
                id="gallery-title"
                className="mt-2 font-headline-lg text-headline-lg-mobile text-surface-dark md:text-headline-lg"
              >
                Product Gallery
              </h2>
              <p className="mt-3 max-w-2xl font-body-md text-body-md text-text-muted">
                Photographs from our manufacturing, assembly and testing floor — pneumatic components,
                valves, presses and hydro-pneumatic equipment as they are built.
              </p>
            </div>
            <span className="mono-label shrink-0 text-text-muted">{galleryPhotos.length} photographs</span>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {galleryPhotos.map((photo, index) => (
              <Reveal key={photo.src} delay={(index % 4) * 50}>
                <figure className="group h-full overflow-hidden rounded border border-border-subtle bg-surface-white">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TECHNICAL CONSULTATION BANNER */}
      <section className="bg-surface-dark-secondary text-surface-white" aria-labelledby="consult-title">
        <div className="blueprint-grid-dark">
          <div className="mx-auto max-w-container px-gutter-mobile py-14 md:px-gutter-desktop md:py-16">
            <Reveal className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-4">
                <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded border border-border-dark bg-surface-dark text-primary-container sm:inline-flex">
                  <Icon name="precision_manufacturing" className="text-[24px]" />
                </span>
                <div className="max-w-2xl">
                  <span className="mono-label text-accent-signal">Bespoke fluid power engineering</span>
                  <h2
                    id="consult-title"
                    className="mt-2 font-headline-lg text-headline-lg-mobile md:text-headline-lg"
                  >
                    Need custom strokes, seals or manifolds?
                  </h2>
                  <p className="mt-3 font-body-md text-body-md text-text-muted">
                    Our application engineers assist with component selection and custom engineering to meet your
                    plant standards. Share the drawing or duty cycle and we will respond with options.
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Button to="/contact" variant="signal" size="lg" icon="engineering">
                  Consult an Engineer
                </Button>
                <Button to="/contact" variant="outline-dark" size="lg" icon="description" iconPosition="left">
                  Request Specification
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Helper line under grid: catalogue link back */}
      <section className="bg-surface-white">
        <div className="mx-auto max-w-container px-gutter-mobile pb-10 md:px-gutter-desktop">
          <p className="border-t border-border-subtle pt-5 font-body-sm text-body-sm text-text-muted">
            Can&apos;t find a part number?{' '}
            <Link to="/contact" className="text-primary hover:underline">
              Send us the requirement
            </Link>{' '}
            — selection data and drawings are provided on enquiry.
          </p>
        </div>
      </section>
    </>
  );
}
