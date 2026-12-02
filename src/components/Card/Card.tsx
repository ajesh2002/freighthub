import * as React from 'react';
import { cx } from '../../utils/cx';
import './Card.css';

export interface CardProps extends React.HTMLAttributes<HTMLElement> {
  /** default | muted (grey fill) | accent (purple ring, counter-offers) | selected (teal ring, chosen carrier) */
  variant?: 'default' | 'muted' | 'accent' | 'selected';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  /** Lays children out as a 12px-gap column. */
  stack?: boolean;
  /** Teal border + soft shadow on hover (KPI cards). */
  hoverable?: boolean;
  /** Renders a <button> so the whole card is keyboard-activatable. */
  interactive?: boolean;
}

export const Card = React.forwardRef<HTMLElement, CardProps>(function Card(
  { variant = 'default', padding = 'md', stack, hoverable, interactive, className, children, ...rest },
  ref,
) {
  const cls = cx('fh-card', `fh-card--pad-${padding}`, variant !== 'default' && `fh-card--${variant}`, stack && 'fh-card--stack', hoverable && 'fh-card--hoverable', className);
  return interactive
    ? <button ref={ref as React.Ref<HTMLButtonElement>} type="button" className={cls} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>{children}</button>
    : <div ref={ref as React.Ref<HTMLDivElement>} className={cls} {...(rest as React.HTMLAttributes<HTMLDivElement>)}>{children}</div>;
});

export interface CardHeaderProps { title: React.ReactNode; subtitle?: React.ReactNode; actions?: React.ReactNode; icon?: React.ReactNode }
export function CardHeader({ title, subtitle, actions, icon }: CardHeaderProps) {
  return (
    <div className="fh-card__head">
      {icon}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
        <h3 className="fh-card__title">{title}</h3>
        {subtitle && <span className="fh-card__sub">{subtitle}</span>}
      </div>
      {actions}
    </div>
  );
}
