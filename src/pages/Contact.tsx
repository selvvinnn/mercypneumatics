import { useSearchParams } from 'react-router-dom';
import ContactForm from '../components/ContactForm';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import { siteConfig } from '../data/siteConfig';
import usePageMeta from '../hooks/usePageMeta';

const operationsStrip = [
  { icon: 'engineering', label: 'Technical review of your requirement' },
  { icon: 'schedule', label: 'Response with configuration and quotation' },
  { icon: 'factory', label: 'Mumbai engineering hub' },
];

export default function Contact() {
  usePageMeta({
    title: 'Contact',
    description:
      'Send a pneumatic or hydro-pneumatic requirement to the Mercy Pneumatics engineering team — sizing, configuration and quotations.',
    canonicalPath: '/contact',
  });

  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product');

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-surface-dark text-surface-white" aria-labelledby="contact-hero-title">
        <div className="blueprint-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-container px-gutter-mobile pb-12 pt-14 md:px-gutter-desktop md:pb-14 md:pt-20">
          <Reveal>
            <div className="mb-4 inline-flex items-center gap-2">
              <span className="inline-block h-2 w-2 bg-accent-signal" />
              <span className="mono-label text-primary-fixed">Direct engineering intake</span>
            </div>

            <h1
              id="contact-hero-title"
              className="max-w-3xl font-headline-xl text-headline-xl-mobile md:text-headline-xl"
            >
              Let&apos;s Discuss Your Requirement.
            </h1>

            <p className="mt-5 max-w-2xl font-body-lg text-body-lg text-text-muted">
              Tell us what you need and our technical team will help you configure the right pneumatic solution or
              respond with a price quotation.
            </p>

            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {operationsStrip.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center gap-2.5 border border-border-dark bg-surface-dark-secondary/70 px-4 py-3"
                >
                  <Icon name={item.icon} className="text-[18px] text-primary-container" />
                  <span className="font-body-sm text-body-sm text-surface-white/90">{item.label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* TWO-COLUMN WORKSPACE */}
      <section className="bg-surface-light py-12 md:py-16" aria-labelledby="workspace-title">
        <div className="mx-auto max-w-container px-gutter-mobile md:px-gutter-desktop">
          <h2 id="workspace-title" className="sr-only">
            Contact details and enquiry form
          </h2>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* LEFT: contact info */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <Reveal>
                <div className="rounded border border-border-subtle bg-surface-white">
                  <div className="flex items-center justify-between border-b border-border-subtle bg-surface-light px-5 py-3">
                    <span className="mono-label text-text-muted">Facility comm-desk</span>
                    <span className="mono-label flex items-center gap-1.5 text-primary">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
                      Online
                    </span>
                  </div>

                  <ul className="divide-y divide-border-subtle">
                    <li className="flex items-start gap-3 px-5 py-4">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-border-subtle bg-surface-light text-primary">
                        <Icon name="call" className="text-[18px]" />
                      </span>
                      <div>
                        <p className="mono-label text-text-muted">Direct phone</p>
                        <a
                          href={siteConfig.contact.phoneHref}
                          className="font-label-mono-lg text-label-mono-lg font-bold text-surface-dark hover:text-primary"
                        >
                          {siteConfig.contact.phone}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3 px-5 py-4">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-border-subtle bg-surface-light text-primary">
                        <Icon name="point_of_sale" className="text-[18px]" />
                      </span>
                      <div>
                        <p className="mono-label text-text-muted">Sales &amp; quotations</p>
                        <a
                          href={siteConfig.contact.emailHref}
                          className="font-label-mono-lg text-label-mono-lg font-bold text-surface-dark hover:text-primary"
                        >
                          {siteConfig.contact.email}
                        </a>
                      </div>
                    </li>

                    <li className="flex items-start gap-3 px-5 py-4">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-border-subtle bg-surface-light text-primary">
                        <Icon name="schedule" className="text-[18px]" />
                      </span>
                      <div>
                        <p className="mono-label text-text-muted">Working hours</p>
                        <p className="font-label-mono-lg text-label-mono-lg font-bold text-surface-dark">
                          {siteConfig.contact.hours}
                        </p>
                      </div>
                    </li>

                    <li className="flex items-start gap-3 px-5 py-4">
                      <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-border-subtle bg-surface-light text-primary">
                        <Icon name="location_on" className="text-[18px]" />
                      </span>
                      <div>
                        <p className="mono-label text-text-muted">Plant &amp; engineering works</p>
                        <p className="font-label-mono-lg text-label-mono-lg font-bold text-surface-dark">
                          {siteConfig.contact.address}
                        </p>
                      </div>
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>

            {/* RIGHT: enquiry form */}
            <div className="lg:col-span-7">
              <Reveal delay={80}>
                <div className="rounded border border-border-subtle bg-surface-white">
                  <div className="flex flex-col gap-2 border-b border-border-subtle bg-surface-dark px-5 py-4 text-surface-white sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div>
                      <span className="mono-label text-accent-signal">Doc ID: ENQ-B2B</span>
                      <h3 className="mt-1 font-headline-md text-headline-md">
                        Submit Application or Quote Request
                      </h3>
                    </div>
                    <span className="mono-label text-text-muted">Form 01 / Intake</span>
                  </div>

                  <div className="border-b border-border-subtle bg-surface-light px-5 py-4 sm:px-6">
                    <p className="font-body-sm text-body-sm text-text-muted">
                      Complete the technical fields below. Our engineers review stroke, bore and pressure
                      requirements before preparing a proposal.
                    </p>
                  </div>

                  <div className="p-5 sm:p-6">
                    <ContactForm initialProduct={productParam} />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
