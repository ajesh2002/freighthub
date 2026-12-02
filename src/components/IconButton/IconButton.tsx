import * as React from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import './IconButton.css';

export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> {
  /** Lucide icon name. */
  icon: string;
  /** Required: icon-only buttons need an accessible name. */
  'aria-label': string;
  variant?: 'outline' | 'plain' | 'teal';
  size?: 'sm' | 'md' | 'lg';
  shape?: 'circle' | 'rounded';
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, variant = 'outline', size = 'md', shape = 'circle', className, type = 'button', title, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      title={title ?? rest['aria-label']}
      className={cx('fh-iconbtn', `fh-iconbtn--${variant}`, `fh-iconbtn--${size}`, shape === 'rounded' && 'fh-iconbtn--rounded', className)}
      {...rest}
    >
      <Icon name={icon} />
    </button>
  );
});
