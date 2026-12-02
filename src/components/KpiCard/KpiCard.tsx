import * as React from 'react';
import { cx } from '../../utils/cx';
import { kpiTints } from '../../tokens/tokens';
import { Icon } from '../Icon';
import './KpiCard.css';

export interface KpiCardProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'value'> {
  icon: string;
  /** One-line heading (e.g. "Awaiting rates"). The module name can go in `title` (tooltip). */
  label: string;
  value: React.ReactNode;
  status?: string;
  statusTone?: 'warn' | 'bad' | 'muted';
  /** Index into the six tint pairs (cycled), or an explicit [background, foreground]. */
  tint?: number | readonly [string, string];
}

export function KpiCard({ icon, label, value, status, statusTone = 'muted', tint = 0, className, style, ...rest }: KpiCardProps) {
  const [bg, fg] = typeof tint === 'number' ? kpiTints[tint % kpiTints.length] : tint;
  return (
    <button type="button" className={cx('fh-kpi', className)} style={{ '--fh-kpi-bg': bg, '--fh-kpi-fg': fg, ...style } as React.CSSProperties} {...rest}>
      <span className="fh-kpi__top">
        <span className="fh-kpi__chip"><Icon name={icon} /></span>
        <span className="fh-kpi__label">{label}</span>
        <Icon name="arrow-up-right" className="fh-kpi__arrow" />
      </span>
      <span className="fh-kpi__value">{value}</span>
      {status && <span className={cx('fh-kpi__status', `fh-kpi__status--${statusTone}`)}>{status}</span>}
    </button>
  );
}

export function KpiGrid({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx('fh-kpi-grid', className)}>{children}</div>;
}
