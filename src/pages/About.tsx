import Button from '../components/Button';
import Icon from '../components/Icon';
import Reveal from '../components/Reveal';
import SectionHeader from '../components/SectionHeader';
import usePageMeta from '../hooks/usePageMeta';

const credentials = [
  {
    code: '01 / Capability',
    icon: 'precision_manufacturing',
    title: 'Quality-Focused Manufacturing',
    body: 'Industrial-grade components built to endure demanding duty cycles on the plant floor.',
  },
  {
    code: '02 / Testing',
    icon: 'speed',
    title: 'Pneumatic Pressure Testing',
    body: 'Assemblies are checked for pressure integrity and leakage before dispatch.',
  },
  {
    code: '03 / Fabrication',
    icon: 'tune',
    title: 'Precision CNC Machining',
    body: 'Controlled bore finishing and plated piston rod surfaces for smooth, low-friction travel.',
  },
];

const storyChips = [
  { label: 'Application engineering', value: 'Force & flow sizing' },
  { label: 'Testing', value: 'Pressure & leak checks' },
  { label: 'Configuration', value: 'Stroke built to order' },
];

const capabilities = [
  {
    code: 'SYS-01',
    icon: 'linear_scale',
    title: 'Pneumatic Systems',
    body: 'Tie-rod cylinders, compact short-stroke actuators and guided twin-rod assemblies.',
    applications: 'Presses, clamping, heavy ejection',
  },
  {
    code: 'AUT-02',
    icon: 'memory',
    title: 'Industrial Automation',
    body: 'Directional control solenoid valves, pilot manifolds, valve terminals and sensor integration.',
    applications: 'Assembly rigs, robotic pick-and-place',
  },
  {
    code: 'CMP-03',
    icon: 'air',
    title: 'Component Supply',
    body: 'Pneumatic valves, hydro-pneumatic presses, air-driven intensifier pumps and built-to-order control panels.',
    applications: 'Production lines, machine retrofit work',
  },
  {
    code: 'ENG-04',
    icon: 'settings_suggest',
    title: 'Custom Engineering',
    body: 'Bespoke stroke lengths, high-temperature seal packages, custom manifold blocks and integrated actuator assemblies.',
    applications: 'Foundries, high-heat furnace gates',
  },
];

const methodology = [
  { no: '01', title: 'Understand Requirement', body: 'Review duty cycle, external load, operating temperature and incoming supply pressure.' },
  { no: '02', title: 'Select Solution', body: 'Sizing calculations for bore, flow and seal compatibility with the application media.' },
  { no: '03', title: 'Engineer / Configure', body: 'Manifold design, drawing review with the customer and mounting geometry verification.' },
  { no: '04', title: 'Deliver', body: 'Assembly, pressure and leak testing, protective packaging and dispatch.' },
  { no: '05', title: 'Support', body: 'Commissioning assistance, troubleshooting, spare seal kits and warranty handling.' },
];

const qualityPillars = [
  {
    icon: 'architecture',
    title: 'Precision Machining',
    body: 'Controlled boring of cylinder barrel tubes keeps friction low, reduces seal wear and maintains smooth velocity profiles.',
    chip: 'Controlled bore finish',
  },
  {
    icon: 'verified',
    title: 'Pressure Integrity',
    body: 'Assemblies are leak-checked under pressure before dispatch, so sealing is confirmed batch by batch.',
    chip: 'Proof & leak testing',
  },
  {
    icon: 'shield',
    title: 'Industrial Endurance',
    body: 'NBR, polyurethane and viton elastomer seal options are matched to working temperature and lubrication conditions.',
    chip: 'Seal options per duty',
  },
  {
    icon: 'qr_code_2',
    title: 'Traceability',
    body: 'Batch records and inspection logs support fast tracking of field units and re-ordering of wear parts.',
    chip: 'Serialized inspection logs',
  },
];

export default function About() {
  usePageMeta({
    title: 'About',
    description:
      'Mercy Pneumatics engineers pneumatic components and custom fluid power systems for high-cycle industrial manufacturing.',
    canonicalPath: '/about',
  });

  return (
    <>
      {/* 2. ABOUT HERO */}
      <section className="relative overflow-hidden bg-surface-dark text-surface-white" aria-labelledby="about-hero-title">
        <div className="blueprint-grid-dark absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto max-w-container px-gutter-mobile pb-14 pt-14 md:px-gutter-desktop md:pb-16 md:pt-20">
          <Reveal>
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="inline-block h-2 w-2 bg-accent-signal" />
              <span className="mono-label text-primary-fixed">About Mercy Pneumatics</span>
              <span className="mono-label text-text-muted">|</span>
              <span className="mono-label text-text-muted">Precision fluid systems</span>
            </div>

            <h1
              id="about-hero-title"
              className="max-w-3xl font-headline-xl text-headline-xl-mobile md:text-headline-xl"
            >
              Engineering Pneumatic Solutions That Work.
            </h1>

            <p className="mt-5 max-w-2xl font-body-lg text-body-lg text-text-muted">
              Mercy Pneumatics is dedicated to engineering dependable pneumatic components and custom fluid power
              automation systems for high-cycle industrial manufacturing.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
            {credentials.map((item, index) => (
              <Reveal key={item.code} delay={index * 70}>
                <article className="h-full rounded border border-border-dark bg-surface-dark-secondary/70 p-5 transition-colors duration-200 hover:border-primary-container">
                  <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded border border-border-dark bg-surface-dark text-primary-container">
                    <Icon name={item.icon} className="text-[20px]" />
                  </span>
                  <p className="mono-label mb-2 text-accent-signal">{item.code}</p>
                  <h2 className="font-headline-sm text-headline-sm text-surface-white">{item.title}</h2>
                  <p className="mt-2 font-body-sm text-body-sm text-text-muted">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. COMPANY STORY */}
      <section className="bg-surface-white py-16 md:py-20" aria-labelledby="story-title">
        <div className="mx-auto max-w-container px-gutter-mobile md:px-gutter-desktop">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal className="lg:col-span-6">
              <div className="relative overflow-hidden rounded border border-border-subtle">
                <img
                  src="/assets/general/about-control-panel.jpg"
                  alt="Control panel and pneumatic instrumentation at the Mercy Pneumatics works"
                  loading="lazy"
                  className="h-[340px] w-full object-cover sm:h-[420px]"
                />
                <div className="absolute left-3 top-3 border border-border-dark bg-surface-dark/90 px-2.5 py-1.5">
                  <span className="mono-label block text-primary-fixed">Facility spec: component assembly cell</span>
                  <span className="mono-label mt-1 block text-text-muted">Scope: cylinders · valves · hydro-pneumatic</span>
                </div>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={100}>
              <div className="mb-3 inline-flex items-center gap-2">
                <Icon name="handyman" className="text-[16px] text-primary" />
                <span className="mono-label text-primary">Manufacturing philosophy</span>
              </div>
              <h2 id="story-title" className="font-headline-lg text-headline-lg-mobile text-surface-dark md:text-headline-lg">
                Focused on Practical Engineering.
              </h2>

              <div className="mt-4 space-y-4 font-body-md text-body-md text-text-muted">
                <p>
                  Mercy Pneumatics concentrates on robust, industrial-grade pneumatic hardware that keeps
                  production lines active without unplanned downtime. We specialise in pneumatic cylinders,
                  directional control valves, pilot manifolds and complete hydro-pneumatic automation assemblies.
                </p>
                <p>
                  Industrial installations rarely suit off-the-shelf compromises. When a machine demands custom
                  stroke lengths, specific seal packages for high heat or harsh environments, or rapid technical
                  consultation, our engineering team works directly from your schematics.
                </p>
                <p>
                  Every assembly is delivered with the selection data, tolerances and documentation recorded
                  transparently — so what is quoted is what is built.
                </p>
              </div>

              <dl className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {storyChips.map((chip) => (
                  <div key={chip.label} className="rounded border border-border-subtle bg-surface-light p-3">
                    <dt className="mono-label text-text-muted">{chip.label}</dt>
                    <dd className="mt-1 font-label-mono-lg text-label-mono-lg font-bold text-surface-dark">
                      {chip.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. WHAT WE DO */}
      <section className="bg-surface-light py-16 md:py-20" aria-labelledby="what-we-do-title">
        <div className="mx-auto max-w-container px-gutter-mobile md:px-gutter-desktop">
          <SectionHeader
            eyebrow="Capabilities & product lines"
            title="What We Do"
            description="Core fluid power technology engineered for automotive, packaging, machine tool and general machinery."
          />

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item, index) => (
              <Reveal key={item.code} delay={index * 60}>
                <article className="group relative flex h-full flex-col rounded border border-border-subtle bg-surface-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-container hover:shadow-surface-md">
                  <span className="absolute left-0 top-0 h-0.5 w-0 bg-primary-container transition-all duration-300 group-hover:w-full" />
                  <div className="mb-4 flex items-center justify-between">
                    <span className="mono-label text-primary">{item.code}</span>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded border border-border-subtle bg-surface-light text-primary">
                      <Icon name={item.icon} className="text-[20px]" />
                    </span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-surface-dark">{item.title}</h3>
                  <p className="mt-2 font-body-sm text-body-sm text-text-muted">{item.body}</p>
                  <div className="mt-auto border-t border-border-subtle pt-3">
                    <p className="mono-label mb-1 text-text-muted">Applications</p>
                    <p className="font-body-sm text-body-sm text-text-primary">{item.applications}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ENGINEERING METHODOLOGY */}
      <section className="bg-surface-container-low py-16 md:py-20" aria-labelledby="method-title">
        <div className="mx-auto max-w-container px-gutter-mobile md:px-gutter-desktop">
          <SectionHeader
            eyebrow="Rigorous execution path"
            title="Our Engineering Methodology"
            description="A methodical five-stage discipline ensuring pneumatic systems perform reliably at volume."
          />

          <Reveal className="relative mt-10">
            {/* Desktop horizontal connector */}
            <span
              className="absolute left-0 right-0 top-[26px] hidden h-px bg-border-subtle lg:block"
              aria-hidden="true"
            />
            <ol className="relative grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              {methodology.map((step, index) => (
                <li key={step.no} className="relative">
                  <article className="h-full">
                    <span className="relative z-10 mb-4 inline-flex h-12 w-12 items-center justify-center rounded border border-primary-container bg-surface-white font-label-mono-lg text-label-mono-lg font-bold text-primary ring-4 ring-surface-container-low">
                      {step.no}
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-surface-dark">{step.title}</h3>
                    <p className="mt-2 font-body-sm text-body-sm text-text-muted">{step.body}</p>
                    {index === methodology.length - 1 ? null : (
                      <Icon
                        name="arrow_forward"
                        className="mt-3 hidden text-[16px] text-border-subtle lg:inline-block"
                      />
                    )}
                  </article>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* 6. QUALITY & RELIABILITY */}
      <section className="bg-surface-dark-secondary py-16 text-surface-white md:py-20" aria-labelledby="quality-title">
        <div className="blueprint-grid-dark">
          <div className="mx-auto max-w-container px-gutter-mobile md:px-gutter-desktop">
            <Reveal>
              <span className="mono-label text-accent-signal">Internal zero-tolerance policy</span>
              <h2
                id="quality-title"
                className="mt-2 font-headline-lg text-headline-lg-mobile md:text-headline-lg"
              >
                Quality-Focused Manufacturing
              </h2>
              <p className="mt-3 max-w-2xl font-body-md text-body-md text-text-muted">
                Every component is pressure-tested before leaving our facility.
              </p>
            </Reveal>

            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {qualityPillars.map((pillar, index) => (
                <Reveal key={pillar.title} delay={index * 60}>
                  <article className="h-full rounded border border-border-dark bg-surface-dark/60 p-5 transition-colors duration-200 hover:border-primary-container">
                    <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded border border-border-dark bg-surface-dark text-primary-container">
                      <Icon name={pillar.icon} className="text-[20px]" />
                    </span>
                    <h3 className="font-headline-sm text-headline-sm text-surface-white">{pillar.title}</h3>
                    <p className="mt-2 font-body-sm text-body-sm text-text-muted">{pillar.body}</p>
                    <p className="mono-label mt-4 inline-block border border-border-dark px-2 py-1 text-primary-fixed">
                      {pillar.chip}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. ABOUT CTA */}
      <section className="bg-surface-white py-16 md:py-20" aria-labelledby="about-cta-title">
        <div className="mx-auto max-w-container px-gutter-mobile md:px-gutter-desktop">
          <Reveal className="rounded border border-border-subtle bg-surface-light p-6 md:p-10">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <span className="mono-label text-primary">Get in touch with engineers</span>
                <h2
                  id="about-cta-title"
                  className="mt-2 font-headline-lg text-headline-lg-mobile text-surface-dark md:text-headline-lg"
                >
                  Let&apos;s Build the Right Pneumatic Solution.
                </h2>
                <p className="mt-3 font-body-md text-body-md text-text-muted">
                  Speak directly with our technical application specialists. We review drawings, compute bore and
                  stroke requirements and respond with a considered quotation.
                </p>
              </div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Button to="/contact" variant="signal" size="lg" icon="arrow_forward">
                  Request a Quote
                </Button>
                <Button to="/contact" variant="outline" size="lg" icon="alternate_email" iconPosition="left">
                  Contact Us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
