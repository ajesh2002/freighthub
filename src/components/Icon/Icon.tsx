import * as React from 'react';
import { cx } from '../../utils/cx';

export interface IconProps extends Omit<React.HTMLAttributes<HTMLElement>, 'children'> {
  /** Lucide icon name, with or without the `icon-` prefix (e.g. "plane" or "icon-plane"). */
  name: string;
  /** Font size in px (or any CSS length). Inherits from the parent when omitted. */
  size?: number | string;
  /** Accessible label. When omitted the icon is decorative and hidden from assistive tech. */
  label?: string;
}

/** Lucide icon-font glyph. Requires `src/assets/lucide/lucide.css` (included in styles/index.css). */
export const Icon = React.forwardRef<HTMLElement, IconProps>(function Icon(
  { name, size, label, className, style, ...rest },
  ref,
) {
  const cls = name.startsWith('icon-') ? name : `icon-${name}`;
  return (
    <i
      ref={ref}
      className={cx(cls, className)}
      style={size !== undefined ? { fontSize: size, ...style } : style}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...rest}
    />
  );
});
