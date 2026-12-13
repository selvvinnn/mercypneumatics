import { Link } from 'react-router-dom';
import { productCategories } from '../data/productCategories';
import { siteConfig } from '../data/siteConfig';
import BrandMark from './BrandMark';
import Icon from './Icon';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-dark bg-surface-dark text-surface-white">
      <div className="blueprint-grid-dark">
        <div className="mx-auto max-w-container px-gutter-mobile py-14 md:px-gutter-desktop">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <BrandMark size={44} variant="dark" />
                <span className="flex flex-col">
                  <span className="font-headline-sm text-headline-sm font-extrabold uppercase leading-none tracking-tight">
                    {siteConfig.name}
                  </span>
                  <span className="mt-1 font-label-mono-sm text-label-mono-sm uppercase text-text-muted">
                    {siteConfig.tagline}
                  </span>
                </span>
              </div>
              <p className="mt-4 max-w-sm font-body-sm text-body-sm text-text-muted">
                {siteConfig.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded border border-border-dark px-4 py-2.5 font-label-mono-sm text-label-mono-sm uppercase tracking-wider transition-colors hover:border-primary-container hover:bg-surface-dark-secondary"
                >
                  <span>Request a Quote</span>
                  <Icon name="arrow_forward" className="text-[15px]" />
                </Link>
              </div>
            </div>

            {/* Quick links */}
            <nav className="lg:col-span-2" aria-label="Footer">
              <h2 className="mono-label mb-4 text-primary-fixed">Quick Links</h2>
              <ul className="space-y-2.5">
                {siteConfig.nav.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex min-h-8 items-center font-body-sm text-body-sm text-text-muted transition-colors hover:text-surface-white md:min-h-0"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Categories */}
            <nav className="lg:col-span-3" aria-label="Product categories">
              <h2 className="mono-label mb-4 text-primary-fixed">Products</h2>
              <ul className="grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2 md:grid-cols-1">
                {productCategories.map((category) => (
                  <li key={category.id}>
                    <Link
                      to={`/products?category=${encodeURIComponent(category.id)}`}
                      className="inline-flex min-h-8 items-center font-body-sm text-body-sm text-text-muted transition-colors hover:text-surface-white md:min-h-0"
                    >
                      {category.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h2 className="mono-label mb-4 text-primary-fixed">Contact</h2>
              <ul className="space-y-3 font-body-sm text-body-sm text-text-muted">
                <li className="flex items-start gap-2">
                  <Icon name="location_on" className="mt-0.5 text-[16px] text-primary-container" />
                  <span>{siteConfig.contact.address}</span>
                </li>
                <li className="flex items-start gap-2">
                  <Icon name="call" className="mt-0.5 text-[16px] text-primary-container" />
                  <ul className="space-y-1.5">
                    {siteConfig.contact.phones.map((phone) => (
                      <li key={phone.id}>
                        <a
                          href={phone.href}
                          className="flex min-h-8 flex-wrap items-center gap-x-2 transition-colors hover:text-surface-white md:min-h-0"
                        >
                          <span>{phone.value}</span>
                          <span
                            className={`mono-label ${
                              phone.id === 'main' ? 'text-primary-fixed' : 'text-text-muted'
                            }`}
                          >
                            {phone.label}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className="flex items-start gap-2">
                  <Icon name="mail" className="mt-0.5 text-[16px] text-primary-container" />
                  <ul className="min-w-0 space-y-1.5">
                    {siteConfig.contact.emails.map((email) => (
                      <li key={email.id}>
                        <a
                          href={email.href}
                          className="flex min-h-8 flex-wrap items-center gap-x-2 transition-colors hover:text-surface-white md:min-h-0"
                        >
                          <span className="break-all">{email.value}</span>
                          <span
                            className={`mono-label ${
                              email.id === 'main' ? 'text-primary-fixed' : 'text-text-muted'
                            }`}
                          >
                            {email.label}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </li>
                <li className="flex items-center gap-2">
                  <Icon name="schedule" className="text-[16px] text-primary-container" />
                  <span>{siteConfig.contact.hours}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border-dark">
          <div className="mx-auto flex max-w-container flex-col gap-3 px-gutter-mobile py-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:flex-row md:items-center md:justify-between md:px-gutter-desktop md:pb-5">
            <p className="font-label-mono-sm text-label-mono-sm text-text-muted">
              © {year} {siteConfig.name}. All rights reserved.
            </p>
            <p className="font-label-mono-sm text-label-mono-sm text-text-muted">
              Industrial Pneumatic, Hydraulic &amp; Automation Systems
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
