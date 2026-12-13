import Reveal from './Reveal';
import Button from './Button';
import Icon from './Icon';
import { siteConfig } from '../data/siteConfig';

export default function CTASection() {
  return (
    <section className="bg-surface-dark-secondary text-surface-white" aria-labelledby="cta-title">
      <div className="blueprint-grid-dark">
        <div className="mx-auto max-w-container px-gutter-mobile py-16 md:px-gutter-desktop md:py-20">
          <Reveal className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="mb-3 inline-flex items-center gap-2">
                <span className="inline-block h-2 w-2 bg-accent-signal" />
                <span className="mono-label text-text-muted">Direct engineering intake</span>
              </div>
              <h2 id="cta-title" className="font-headline-lg text-headline-lg-mobile md:text-headline-lg">
                Have a Pneumatic Requirement?
              </h2>
              <p className="mt-4 max-w-xl font-body-md text-body-md text-text-muted">
                Share your application or component requirement with our engineering team. We assist with force
                calculations, system retrofits and volume supply enquiries.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
                <div>
                  <p className="mono-label mb-2 flex items-center gap-2 text-text-muted">
                    <Icon name="call" className="text-[16px] text-accent-signal" />
                    Mobile numbers
                  </p>
                  <ul className="space-y-2">
                    {siteConfig.contact.phones.map((phone) => (
                      <li key={phone.id}>
                        <a
                          href={phone.href}
                          className="group flex min-h-11 items-center justify-between gap-3 border border-border-dark bg-surface-dark/50 px-3 py-2.5 transition-colors hover:border-primary-container hover:bg-surface-dark sm:min-h-0"
                        >
                          <span className="min-w-0 font-label-mono-lg text-label-mono-lg font-bold text-surface-white transition-colors group-hover:text-primary-fixed">
                            {phone.value}
                          </span>
                          <span
                            className={`mono-label shrink-0 ${
                              phone.id === 'main' ? 'text-accent-signal' : 'text-text-muted'
                            }`}
                          >
                            {phone.label}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="mono-label mb-2 flex items-center gap-2 text-text-muted">
                    <Icon name="mail" className="text-[16px] text-accent-signal" />
                    Email addresses
                  </p>
                  <ul className="space-y-2">
                    {siteConfig.contact.emails.map((email) => (
                      <li key={email.id}>
                        <a
                          href={email.href}
                          className="group flex min-h-11 items-center justify-between gap-3 border border-border-dark bg-surface-dark/50 px-3 py-2.5 transition-colors hover:border-primary-container hover:bg-surface-dark sm:min-h-0"
                        >
                          <span className="min-w-0 break-all font-label-mono-sm text-label-mono-sm font-bold text-surface-white transition-colors group-hover:text-primary-fixed">
                            {email.value}
                          </span>
                          <span
                            className={`mono-label shrink-0 ${
                              email.id === 'main' ? 'text-accent-signal' : 'text-text-muted'
                            }`}
                          >
                            {email.label}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button to="/contact" variant="signal" size="lg" icon="send">
                  Request a Quote
                </Button>
                <Button to="/contact" variant="outline-dark" size="lg" icon="engineering" iconPosition="left">
                  Contact Engineering Team
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <ul className="divide-y divide-border-dark border border-border-dark bg-surface-dark/50">
                {[
                  { icon: 'calculate', label: 'Force, stroke and flow calculations for your application' },
                  { icon: 'autorenew', label: 'Retrofit and replacement sizing for installed equipment' },
                  { icon: 'workspace_premium', label: 'Volume and OEM supply quotations on requirement' },
                ].map((point) => (
                  <li key={point.label} className="flex items-start gap-3 p-4">
                    <Icon name={point.icon} className="mt-0.5 shrink-0 text-[18px] text-accent-signal" />
                    <span className="font-body-sm text-body-sm text-surface-white/90">{point.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
