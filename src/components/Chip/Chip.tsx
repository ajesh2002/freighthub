import * as React from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import './Chip.css';

export interface ChipProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'role'> {
  selected?: boolean;
  /** `radio` when used inside a SegmentedControl, `toggle` for independent on/off chips. */
  behavior?: 'radio' | 'toggle';
  size?: 'sm' | 'md';
  icon?: string;
  /** Optional trailing count (segment counts in lists). */
  count?: number | string;
}

export const Chip = React.forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  { selected = false, behavior = 'toggle', size = 'md', icon, count, className, children, type = 'button', ...rest },
  ref,
) {
  const aria = behavior === 'radio' ? { role: 'radio', 'aria-checked': selected } : { 'aria-pressed': selected };
  return (
    <button ref={ref} type={type} className={cx('fh-chip', size === 'sm' && 'fh-chip--sm', className)} {...aria} {...rest}>
      {icon && <Icon name={icon} />}
      {children}
      {count !== undefined && <span className="fh-chip__count">{count}</span>}
    </button>
  );
});
