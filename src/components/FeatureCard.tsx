import Icon from './Icon';

type Props = {
  icon: string;
  title: string;
  description: string;
  index?: number;
  signal?: boolean;
};

export default function FeatureCard({ icon, title, description, index = 0, signal = false }: Props) {
  return (
    <article
      className="group relative h-full rounded border border-border-subtle bg-surface-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary-container hover:shadow-surface-md"
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      <span className="absolute left-0 top-0 h-0.5 w-0 bg-primary-container transition-all duration-300 group-hover:w-full" />
      <span
        className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded border ${
          signal
            ? 'border-accent-signal/30 bg-signal-pale text-accent-signal'
            : 'border-border-subtle bg-surface-light text-primary'
        }`}
      >
        <Icon name={icon} className="text-[20px]" />
      </span>
      <h3 className="font-headline-sm text-headline-sm text-surface-dark">{title}</h3>
      <p className="mt-2 font-body-sm text-body-sm text-text-muted">{description}</p>
    </article>
  );
}
