import * as React from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import './Checkbox.css';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  indeterminate?: boolean;
  'aria-label': string;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ indeterminate, className, checked, ...rest }, ref) {
  const inner = React.useRef<HTMLInputElement>(null);
  React.useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  React.useEffect(() => { if (inner.current) inner.current.indeterminate = Boolean(indeterminate); }, [indeterminate]);
  return (
    <span className={cx('fh-checkbox', className)}>
      <input ref={inner} type="checkbox" className="fh-checkbox__input" checked={checked} {...rest} />
      <span className="fh-checkbox__box" aria-hidden="true">{indeterminate ? <Icon name="minus" /> : checked ? <Icon name="check" /> : null}</span>
    </span>
  );
});
