import * as React from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'tonal' | 'danger' | 'link' | 'link-muted';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. `primary` is the navy call-to-action. */
  variant?: ButtonVariant;
  /** sm = 28px, md = 32px (default), lg = 40px. Ignored by the link variants. */
  size?: ButtonSize;
  /** `pill` is the Artifact default; `square` is the 8px-radius variant (data-sq). */
  shape?: 'pill' | 'square';
  /** Lucide icon name rendered before the label. */
  leadingIcon?: string;
  /** Lucide icon name rendered after the label. */
  trailingIcon?: string;
  /** Shows a spinner and sets aria-busy. The button stays in place (no layout shift). */
  loading?: boolean;
  fullWidth?: boolean;
  /** Underline for the link variants. */
  underline?: boolean;
  /**
   * Escape hatch for the one-off heights found in the Artifact (30 / 34 / 36 / 38 px).
   * Prefer `size`; use this only where pixel parity with an existing screen matters.
   */
  height?: number;
  /**
   * Looks disabled (grey) but stays clickable so the handler can explain what is missing.
   * Mirrors the Artifact's "Create consolidation" / "Request space" behaviour.
   */
  softDisabled?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', shape = 'pill', leadingIcon, trailingIcon, loading, fullWidth, underline, softDisabled, height, className, style, children, type = 'button', disabled, ...rest },
  ref,
) {
  const isLink = variant === 'link' || variant === 'link-muted';
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled}
      aria-busy={loading || undefined}
      aria-disabled={softDisabled || undefined}
      style={height ? { height, ...style } : style}
      className={cx(
        'fh-btn',
        `fh-btn--${variant}`,
        !isLink && `fh-btn--${size}`,
        shape === 'square' && !isLink && 'fh-btn--square',
        fullWidth && 'fh-btn--full',
        underline && 'fh-btn--underline',
        softDisabled && 'fh-btn--soft-disabled',
        className,
      )}
      {...rest}
    >
      {loading ? <Icon name="loader-circle" className="fh-btn__spinner" /> : leadingIcon && <Icon name={leadingIcon} />}
      {children}
      {trailingIcon && !loading && <Icon name={trailingIcon} />}
    </button>
  );
});
