import * as React from 'react';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../hooks/useControllableState';
import './Switch.css';

export interface SwitchProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange' | 'role' | 'children'> {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** Visible label (also the accessible name). */
  label: React.ReactNode;
  labelPosition?: 'left' | 'right';
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  { checked, defaultChecked = false, onCheckedChange, label, labelPosition = 'left', className, onClick, ...rest },
  ref,
) {
  const [on, setOn] = useControllableState(checked, defaultChecked, onCheckedChange);
  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={on}
      className={cx('fh-switch', labelPosition === 'right' && 'fh-switch--label-right', className)}
      onClick={(e) => { onClick?.(e); if (!e.defaultPrevented) setOn(!on); }}
      {...rest}
    >
      <span>{label}</span>
      <span className="fh-switch__track" aria-hidden="true"><span className="fh-switch__knob" /></span>
    </button>
  );
});
