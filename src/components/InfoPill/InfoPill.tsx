import * as React from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import './InfoPill.css';

export interface InfoPillProps extends React.HTMLAttributes<HTMLSpanElement> {
  icon?: string;
}

export function InfoPill({ icon, className, children, ...rest }: InfoPillProps) {
  return (
    <span className={cx('fh-infopill', className)} {...rest}>
      {icon && <Icon name={icon} className="fh-infopill__icon" />}
      {children}
    </span>
  );
}
