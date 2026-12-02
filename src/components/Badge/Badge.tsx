import * as React from 'react';
import { cx } from '../../utils/cx';
import { toneForStatus, ToneName } from '../../tokens/statusTones';
import { Icon } from '../Icon';
import './Badge.css';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Colour family. Maps to the Artifact's TONE palette. */
  tone?: ToneName;
  /** sm 11px, md 11.5px, dot = 22px-high pill with a leading dot (KPI footers). */
  size?: 'sm' | 'md' | 'dot';
  icon?: string;
}

export function Badge({ tone = 'neutral', size = 'md', icon, className, children, ...rest }: BadgeProps) {
  return (
    <span className={cx('fh-badge', `fh-badge--${tone}`, `fh-badge--${size}`, className)} {...rest}>
      {size === 'dot' && <span className="fh-badge__dot" aria-hidden="true" />}
      {icon && <Icon name={icon} />}
      <span className="fh-badge__text">{children}</span>
    </span>
  );
}

export interface StatusBadgeProps extends Omit<BadgeProps, 'tone' | 'children'> {
  /** Any status label used by the app, e.g. "Awaiting rates". Unknown labels render neutral. */
  status: string;
  /** Override the label that is shown (the tone still comes from `status`). */
  label?: string;
}

export function StatusBadge({ status, label, ...rest }: StatusBadgeProps) {
  return <Badge tone={toneForStatus(status)} {...rest}>{label ?? status}</Badge>;
}
