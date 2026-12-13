import type { ReactNode } from 'react';
import Reveal from './Reveal';

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: 'blue' | 'signal';
  align?: 'left' | 'center';
  meta?: ReactNode;
  className?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
  tone = 'blue',
  align = 'left',
  meta,
  className = '',
}: Props) {
  const isCenter = align === 'center';
  const dotColor = tone === 'signal' ? 'bg-accent-signal' : 'bg-primary';
  const textColor = tone === 'signal' ? 'text-accent-signal' : 'text-primary';

  return (
    <Reveal
      className={`flex flex-col gap-6 md:flex-row md:items-end md:justify-between ${className}`}
    >
      <div className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
        <div
          className={`mb-2 inline-flex items-center gap-2 ${isCenter ? 'justify-center' : ''}`}
        >
          <span className={`inline-block h-2 w-2 ${dotColor}`} />
          <span className={`mono-label ${textColor}`}>{eyebrow}</span>
        </div>
        <h2 className="font-headline-lg text-headline-lg-mobile text-surface-dark md:text-headline-lg">{title}</h2>
        {description ? (
          <p className={`mt-2 font-body-md text-body-md text-text-muted ${isCenter ? 'mx-auto' : ''}`}>{description}</p>
        ) : null}
      </div>
      {meta ? <div className="shrink-0 md:pb-1">{meta}</div> : null}
    </Reveal>
  );
}
