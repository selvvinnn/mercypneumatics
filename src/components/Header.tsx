import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { productCategories } from '../data/productCategories';
import { siteConfig } from '../data/siteConfig';
import BrandMark from './BrandMark';
import Button from './Button';
import Icon from './Icon';
import MobileMenu from './MobileMenu';

function navLinkClass(isActive: boolean) {
  return [
    'font-label-mono-sm text-label-mono-sm uppercase tracking-wider pb-1 border-b-2 transition-colors',
    isActive ? 'border-primary-container font-bold text-primary' : 'border-transparent text-text-primary hover:text-primary',
  ].join(' ');
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Header shadow after scrolling.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on route change or Escape.
  useEffect(() => {
    setProductsOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setProductsOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const submitSearch = (event: React.FormEvent) => {
    event.preventDefault();
    const query = searchQuery.trim();
    navigate(query ? `/products?q=${encodeURIComponent(query)}` : '/products');
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-surface-white/95 backdrop-blur transition-shadow ${
        scrolled ? 'border-border-subtle shadow-surface-md' : 'border-border-subtle'
      }`}
    >
      <div className="mx-auto flex h-header max-w-container items-center justify-between gap-4 px-gutter-mobile md:px-gutter-desktop">
        {/* Brand */}
        <Link to="/" className="flex shrink-0 items-center gap-3" aria-label={`${siteConfig.name} home`}>
          <BrandMark size={40} />
          <span className="hidden flex-col sm:flex">
            <span className="font-headline-sm text-headline-sm font-extrabold uppercase leading-none tracking-tight text-surface-dark">
              {siteConfig.name}
            </span>
            <span className="mt-1 font-label-mono-sm text-label-mono-sm uppercase text-text-muted">
              {siteConfig.tagline}
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {siteConfig.nav
            .filter((item) => item.label !== 'Products' && item.label !== 'Contact')
            .map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => navLinkClass(isActive)} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}

          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <NavLink
              to="/products"
              className={({ isActive }) => `${navLinkClass(isActive)} inline-flex items-center gap-1`}
              aria-expanded={productsOpen}
              aria-haspopup="true"
              onClick={() => setProductsOpen((open) => !open)}
            >
              <span>Products</span>
              <Icon name="arrow_drop_down" className={`text-[18px] transition-transform ${productsOpen ? 'rotate-180' : ''}`} />
            </NavLink>

            <div
              className={`absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-3 transition-all duration-150 ${
                productsOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
              }`}
            >
              <div className="rounded border border-border-subtle bg-surface-white p-3 shadow-surface-lg">
                <div className="mb-2 flex items-center justify-between border-b border-border-subtle px-1 pb-2">
                  <span className="mono-label text-primary">Product Catalog</span>
                  <Link to="/products" className="font-label-mono-sm text-label-mono-sm text-text-muted hover:text-primary">
                    View all
                  </Link>
                </div>
                <ul className="grid grid-cols-2 gap-1">
                  {productCategories.map((category) => (
                    <li key={category.id}>
                      <Link
                        to={`/products?category=${encodeURIComponent(category.id)}`}
                        className="flex items-center justify-between rounded border border-transparent px-2.5 py-2 font-body-sm text-body-sm text-text-primary transition-colors hover:border-border-subtle hover:bg-surface-light hover:text-primary"
                      >
                        <span>{category.navLabel}</span>
                        <Icon name="chevron_right" className="text-[14px] text-text-muted" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <NavLink to="/contact" className={({ isActive }) => navLinkClass(isActive)}>
            Contact
          </NavLink>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-3">
          <a
            href={siteConfig.contact.phoneHref}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-border-subtle text-surface-dark transition-colors hover:border-primary hover:text-primary xl:hidden"
            aria-label={`Call ${siteConfig.contact.phone}`}
          >
            <Icon name="call" className="text-[18px] text-primary" />
          </a>

          <a
            href={siteConfig.contact.phoneHref}
            className="hidden items-center gap-2 rounded border border-border-subtle px-3 py-2 font-label-mono-sm text-label-mono-sm font-bold text-surface-dark transition-colors hover:border-primary hover:text-primary xl:inline-flex"
          >
            <Icon name="call" className="text-[15px] text-primary" />
            {siteConfig.contact.phone}
          </a>

          {/* Search */}
          <form
            onSubmit={submitSearch}
            className="hidden items-center overflow-hidden rounded border border-border-subtle focus-within:border-primary xl:flex"
            role="search"
          >
            <label htmlFor="site-search" className="sr-only">
              Search products
            </label>
            <input
              id="site-search"
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products"
              className="w-44 bg-surface-white px-3 py-2 font-body-sm text-body-sm text-text-primary placeholder:text-text-muted focus:outline-none lg:w-52"
            />
            <button
              type="submit"
              aria-label="Search"
              className="border-l border-border-subtle px-2.5 py-2 text-text-muted transition-colors hover:bg-surface-light hover:text-primary"
            >
              <Icon name="search" className="text-[17px]" />
            </button>
          </form>

          <Button to="/contact" variant="signal" size="sm" icon="arrow_forward" className="hidden lg:inline-flex">
            Request a Quote
          </Button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded border border-border-subtle text-text-primary transition-colors hover:border-primary hover:text-primary lg:hidden"
          >
            <Icon name="menu" className="text-[22px]" />
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
