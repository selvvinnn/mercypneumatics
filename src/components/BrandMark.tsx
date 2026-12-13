type BrandMarkProps = {
  size?: number;
  className?: string;
  variant?: 'light' | 'dark';
};

/**
 * Placeholder monogram for Mercy Pneumatics.
 * Swap for the official logo file in /public/assets/logo when available.
 */
export default function BrandMark({ size = 40, className = '', variant = 'light' }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={className}
      role="img"
      aria-label="Mercy Pneumatics logo"
    >
      <rect width="40" height="40" rx="4" fill={variant === 'dark' ? '#10243F' : '#0B1628'} />
      <rect x="0" y="0" width="40" height="3" fill="#1D4ED8" />
      <path
        d="M7.5 31 V10 L14 20 L20.5 10 V31"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinejoin="miter"
        strokeLinecap="square"
      />
      <path d="M24.5 31 V10 H29.5 A5.2 5.2 0 0 1 29.5 20.4 H24.5" fill="none" stroke="#FFFFFF" strokeWidth="2.6" />
      <rect x="32" y="32" width="5" height="5" fill="#E53935" />
    </svg>
  );
}
