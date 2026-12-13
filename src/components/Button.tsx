import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon';

type Variant = 'signal' | 'blue' | 'outline' | 'outline-dark' | 'dark';
type Size = 'sm' | 'md' | 'lg';

type CommonProps = {
  variant?: Variant;
  size?: Size;
  icon?: string;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  children: ReactNode;
  className?: string;
};

type LinkProps = CommonProps & { to: string; href?: never };
type AnchorProps = CommonProps & { href: string; to?: never };
type NativeProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { to?: never; href?: never };

export type ButtonProps = LinkProps | AnchorProps | NativeProps;

const VARIANTS: Record<Variant, string> = {
  signal:
    'bg-accent-signal text-surface-white border border-transparent hover:bg-accent-signal-hover active:bg-accent-signal-hover',
  blue: 'bg-primary-container text-surface-white border border-primary-container hover:bg-primary hover:border-primary',
  outline:
    'bg-surface-white text-text-primary border border-border-subtle hover:border-primary hover:text-primary',
  'outline-dark':
    'bg-transparent text-surface-white border border-border-dark hover:bg-surface-dark-secondary hover:border-primary-container',
  dark: 'bg-surface-dark-secondary text-surface-white border border-border-dark hover:bg-border-dark',
};

const SIZES: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-label-mono-sm',
  md: 'px-5 py-2.5 text-label-mono-sm',
  lg: 'px-6 py-3.5 text-label-mono-sm',
};

function classesFor(props: CommonProps) {
  const { variant = 'signal', size = 'md', fullWidth, className = '' } = props;
  return [
    'inline-flex items-center justify-center gap-2 rounded font-label-mono-sm uppercase tracking-wider leading-none',
    'transition-all duration-200 ease-out active:scale-[0.98]',
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2',
    VARIANTS[variant],
    SIZES[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');
}

function Content({ icon, children }: CommonProps) {
  return (
    <>
      <span>{children}</span>
      {icon ? <Icon name={icon} className="text-[16px]" /> : null}
    </>
  );
}

const OWN_PROPS = ['variant', 'size', 'icon', 'iconPosition', 'fullWidth', 'to', 'href', 'className', 'children'];

function nativeProps(props: NativeProps) {
  const copy: Record<string, unknown> = { ...props };
  OWN_PROPS.forEach((key) => delete copy[key]);
  return copy;
}

export default function Button(props: ButtonProps) {
  const classes = classesFor(props);
  const content = <Content {...props} />;

  if ('to' in props && props.to) {
    return (
      <Link to={props.to} className={classes}>
        {content}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    return (
      <a href={props.href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" {...nativeProps(props as NativeProps)} className={classes}>
      {content}
    </button>
  );
}
