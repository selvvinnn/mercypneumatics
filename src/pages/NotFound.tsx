import Button from '../components/Button';
import Icon from '../components/Icon';
import usePageMeta from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta({ title: 'Page not found', description: 'The page you requested could not be found.' });

  return (
    <section className="bg-surface-dark text-surface-white" aria-labelledby="notfound-title">
      <div className="blueprint-grid-dark">
        <div className="mx-auto flex min-h-[60vh] max-w-container flex-col items-start justify-center px-gutter-mobile py-20 md:px-gutter-desktop">
          <span className="mono-label text-accent-signal">Error 404</span>
          <h1
            id="notfound-title"
            className="mt-3 font-headline-xl text-headline-xl-mobile md:text-headline-xl"
          >
            Page not found
          </h1>
          <p className="mt-4 max-w-lg font-body-md text-body-md text-text-muted">
            The page you are looking for does not exist or has moved. Browse the product catalogue or send us your
            requirement directly.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button to="/" variant="signal" size="lg" icon="arrow_forward">
              Back to Home
            </Button>
            <Button to="/products" variant="outline-dark" size="lg" icon="inventory_2" iconPosition="left">
              Browse Products
            </Button>
          </div>
          <p className="mt-8 flex items-center gap-2 font-label-mono-sm text-label-mono-sm uppercase text-text-muted">
            <Icon name="engineering" className="text-[16px] text-primary-container" />
            Mercy Pneumatics · Industrial automation &amp; fluid power
          </p>
        </div>
      </div>
    </section>
  );
}
