import type { CSSProperties } from 'react';

type IconProps = {
  name: string;
  className?: string;
  style?: CSSProperties;
};

/** Material Symbols glyph, matching the Stitch design icon language. */
export default function Icon({ name, className = '', style }: IconProps) {
  return (
    <span className={`material-symbols-outlined ${className}`} style={style} aria-hidden="true">
      {name}
    </span>
  );
}
