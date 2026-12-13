import Button from '../components/Button';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import ProductCategoryCard from '../components/ProductCategoryCard';
import ProductCard from '../components/ProductCard';
import CTASection from '../components/CTASection';
import { productCategories } from '../data/productCategories';
import { products } from '../data/products';
import { siteConfig } from '../data/siteConfig';
import usePageMeta from '../hooks/usePageMeta';

const heroStats = [
  { label: 'Product disciplines', value: '05 Categories' },
  { label: 'Configuration', value: 'Made to requirement' },
  { label: 'Selection support', value: 'Engineer-led' },
];

const viewportRows = [
  { label: 'Bore', value: 'On enquiry' },
  { label: 'Seals', value: 'PU / NBR / FKM options' },
  { label: 'Ports', value: 'BSP thread options' },
  { label: 'Flow', value: 'On enquiry' },
];

const heroStrip = [
  { icon: 'precision_manufacturing', label: 'Engineered for industry' },
  { icon: 'tune', label: 'Precision components' },
  { icon: 'build', label: 'Custom solutions' },
  { icon: 'support_agent', label: 'Technical support' },
];

const aboutPoints = [
  { icon: 'check_box', title: 'Precision Components', body: 'Machined bores, plated rods and dynamic seal profiles selected for duty cycle.' },
  { icon: 'check_box', title: 'Industrial Automation', body: 'Compatibility with standard machine control and solenoid driving circuits.' },
  { icon: 'check_box', title: 'Custom Engineering', body: 'Application-tailored bore sizes, stroke lengths and mounting styles.' },
  { icon: 'check_box', title: 'Technical Support', body: 'Force-stroke calculations, flow sizing and selection assistance.' },
];

const featuredIds = [
  'cylinder-tie-rod',
  'valve-solenoid-52',
  'press-c-frame',
  'pump-hydro-pneumatic',
  'oem-control-panel',
  'cylinder-compact',
];

export default function Home() {
  usePageMeta({
    title: 'Pneumatic Cylinders, Valves & Hydro-Pneumatic Systems',
    description:
      'Pneumatic cylinders, valves and hydro-pneumatic equipment for industrial automation — with application engineering support.',
    canonicalPath: '/',
  });

  const featured = featuredIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));

  return (
    <>
      {/* 2. HERO */}
      <section className="relative overflow-hidden bg-surface-dark text-surface-white" aria-labelledby="hero-title">
        <div className="blueprint-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-container px-gutter-mobile pb-14 pt-14 md:px-gutter-desktop md:pb-16 md:pt-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left column */}
            <Reveal className="lg:col-span-6">
              <div className="mb-4 inline-flex flex-wrap items-center gap-2 border border-border-dark bg-surface-dark-secondary px-3 py-1.5">
                <span className="inline-block h-1.5 w-1.5 bg-accent-signal" />
                <span className="mono-label text-primary-fixed">{siteConfig.subTagline}</span>
                <span className="mono-label text-text-muted">|</span>
                <span className="mono-label text-text-muted">B2B enquiries</span>
              </div>

              <h1
                id="hero-title"
                className="font-headline-xl text-headline-xl-mobile md:text-headline-xl leading-tight tracking-tight"
              >
               Pneumatic Solutions Built for Industry.
              </h1>

              <p className="mt-5 max-w-xl font-body-lg text-body-lg text-text-muted">
                Precision pneumatic and hydro-pneumatic solutions for industrial automation, machinery and
                demanding production environments — specified with our engineering team.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button to="/products" variant="signal" size="lg" icon="arrow_forward">
                  Explore Products
                </Button>
                <Button to="/contact" variant="outline-dark" size="lg" icon="mail" iconPosition="left">
                  Request a Quote
                </Button>
              </div>

              <div className="mt-6 inline-flex items-center gap-2 font-label-mono-sm text-label-mono-sm uppercase text-text-muted">
                <Icon name="verified" className="text-[16px] text-primary-container" />
                Application engineering support
              </div>

              <dl className="mt-9 grid grid-cols-3 gap-3 border-t border-border-dark pt-6">
                {heroStats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="mono-label text-text-muted">{stat.label}</dt>
                    <dd className="mt-1 font-headline-sm text-headline-sm text-surface-white">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {/* Right column: technical viewport */}
            <Reveal className="lg:col-span-6" delay={120}>
              <div className="relative rounded border border-border-dark bg-surface-dark-secondary/80 p-4 shadow-surface-lg sm:p-5">
                <div className="mb-3 flex items-center justify-between border-b border-border-dark pb-3">
                  <span className="mono-label text-primary-fixed">Schematic ID: AP-CYL-SERIES</span>
                  <span className="mono-label flex items-center gap-1.5 text-text-muted">
                    <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-accent-signal" />
                    CAD Viewport: Live
                  </span>
                </div>

                <div className="blueprint-grid-dark flex h-56 items-center justify-center rounded border border-border-dark bg-surface-dark sm:h-64">
                  <svg viewBox="0 0 260 150" className="h-[86%] w-[86%]" aria-hidden="true">
                    <g stroke="#1D4ED8" strokeWidth="1.6" fill="none">
                      <rect x="40" y="52" width="120" height="46" />
                      <rect x="32" y="45" width="14" height="60" />
                      <rect x="158" y="45" width="16" height="60" />
                      <line x1="174" y1="75" x2="236" y2="75" />
                      <line x1="236" y1="66" x2="236" y2="84" />
                      <line x1="80" y1="52" x2="80" y2="98" />
                    </g>
                    <g stroke="#1E3A5F" strokeWidth="1" fill="none">
                      <line x1="40" y1="34" x2="160" y2="34" />
                      <line x1="40" y1="30" x2="40" y2="38" />
                      <line x1="160" y1="30" x2="160" y2="38" />
                      <circle cx="100" cy="75" r="9" />
                      <circle cx="44" cy="75" r="3" />
                      <circle cx="166" cy="75" r="3" />
                    </g>
                    <text x="78" y="24" fill="#64748B" fontSize="8" fontFamily="JetBrains Mono, monospace">
                      STROKE
                    </text>
                  </svg>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-2">
                  {viewportRows.map((row) => (
                    <div key={row.label} className="border border-border-dark bg-surface-dark px-3 py-2">
                      <dt className="mono-label text-text-muted">{row.label}</dt>
                      <dd className="mt-0.5 font-label-mono-sm text-label-mono-sm text-surface-white">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>

          {/* Hero feature strip */}
          <Reveal className="mt-12 border-t border-border-dark pt-6" delay={200}>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-4">
              {heroStrip.map((item) => (
                <li key={item.label} className="flex items-center gap-2.5">
                  <Icon name={item.icon} className="text-[18px] text-primary-container" />
                  <span className="mono-label text-text-muted">{item.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 3. PRODUCT CATEGORIES */}
      <section className="bg-surface-light py-16 md:py-20" aria-labelledby="categories-title">
        <div className="mx-auto max-w-container px-gutter-mobile md:px-gutter-desktop">
          <SectionHeader
            eyebrow="Standard & custom catalogs"
            title="Engineered Components. Reliable Performance."
            description="Explore our range of pneumatic and industrial automation solutions built for severe duty cycle environments."
            meta={<span className="mono-label text-text-muted">Showing 05 specialized disciplines</span>}
          />

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {productCategories.map((category, index) => (
              <ProductCategoryCard key={category.id} category={category} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. ABOUT PREVIEW */}
      <section className="bg-surface-white py-16 md:py-20" aria-labelledby="about-preview-title">
        <div className="mx-auto max-w-container px-gutter-mobile md:px-gutter-desktop">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="relative overflow-hidden rounded border border-border-subtle">
                <img
                  src="/assets/general/about-production-bench.jpg"
                  alt="Pneumatic component production bench at the Mercy Pneumatics works"
                  loading="lazy"
                  className="h-[340px] w-full object-cover sm:h-[420px]"
                />
                <div className="absolute bottom-3 left-3 right-3 flex flex-wrap gap-2">
                  <span className="mono-label border border-border-dark bg-surface-dark/90 px-2.5 py-1.5 text-text-muted">
                    Facility: Nalasopara (W),Mumbai, Maharashtra, India
                  </span>
                  <span className="mono-label border border-border-dark bg-surface-dark/90 px-2.5 py-1.5 text-primary-fixed">
                    05 product disciplines
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={100}>
              <span className="mono-label text-primary">About Mercy Pneumatics</span>
              <h2
                id="about-preview-title"
                className="mt-2 font-headline-lg text-headline-lg-mobile text-surface-dark md:text-headline-lg"
              >
                Engineering Solutions for Modern Industry.
              </h2>
              <p className="mt-4 font-body-md text-body-md text-text-muted">
                Mercy Pneumatics supplies pneumatic systems, directional control components and hydro-pneumatic
                equipment for industrial automation. Components are selected and configured to withstand the duty
                cycles of packaging, assembly and general machine building lines.
              </p>

              <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {aboutPoints.map((point) => (
                  <li key={point.title} className="flex gap-3">
                    <Icon name={point.icon} className="mt-0.5 shrink-0 text-[18px] text-primary" />
                    <div>
                      <p className="font-headline-sm text-headline-sm text-surface-dark">{point.title}</p>
                      <p className="mt-1 font-body-sm text-body-sm text-text-muted">{point.body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <Button to="/about" variant="blue" size="md" icon="arrow_forward">
                  About Mercy Pneumatics
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. FEATURED PRODUCTS */}
      <section className="bg-surface-white py-16 md:py-20" aria-labelledby="featured-title">
        <div className="mx-auto max-w-container px-gutter-mobile md:px-gutter-desktop">
          <SectionHeader
            eyebrow="High demand specifications"
            title="Featured Products"
            description="B2B industrial catalogue — enquire for custom specifications and volume pricing."
            meta={<span className="mono-label text-accent-signal">Lead time: confirmed on order</span>}
          />

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          <Reveal className="mt-8 flex justify-center">
            <Button to="/products" variant="blue" size="lg" icon="arrow_forward">
              View Full Catalogue
            </Button>
          </Reveal>
        </div>
      </section>

      {/* 7. ENQUIRY CTA */}
      <CTASection />
    </>
  );
}
