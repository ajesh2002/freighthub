import * as React from 'react';
import { cx } from '../../utils/cx';
import { useScrolled } from '../../hooks/useScrolled';
import { IconButton } from '../IconButton';
import './PageHeader.css';

export interface PageHeaderProps {
  title: React.ReactNode;
  /** Status badge or tag shown next to the title. */
  status?: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Shows the circular back button when provided. */
  onBack?: () => void;
  backLabel?: string;
  /** Right-aligned buttons / menus. */
  actions?: React.ReactNode;
  /** Content under the title row (e.g. SummaryPills). */
  children?: React.ReactNode;
  className?: string;
}

export function PageHeader({ title, status, subtitle, onBack, backLabel = 'Back', actions, children, className }: PageHeaderProps) {
  return (
    <header className={cx('fh-pageheader', className)}>
      {onBack && <IconButton icon="arrow-left" aria-label={backLabel} onClick={onBack} />}
      <div className="fh-pageheader__titles">
        <div className="fh-pageheader__row">
          <h1 className="fh-pageheader__title">{title}</h1>
          {status}
        </div>
        {subtitle && <span className="fh-pageheader__sub">{subtitle}</span>}
        {children}
      </div>
      {actions && <div className="fh-pageheader__actions">{actions}</div>}
    </header>
  );
}

export interface StickyHeaderProps {
  children: React.ReactNode;
  /** Scroll distance (px) after which the white band + shadow appear. */
  threshold?: number;
  /** Force the state (Storybook / tests). */
  scrolled?: boolean;
  className?: string;
}

/** Full-width band that stays under the app header and turns white with a shadow once the page scrolls. */
export function StickyHeader({ children, threshold = 8, scrolled, className }: StickyHeaderProps) {
  const auto = useScrolled(threshold);
  const on = scrolled ?? auto;
  return (
    <div className={cx('fh-sticky', on && 'fh-sticky--scrolled', className)}>
      <div className="fh-sticky__inner">{children}</div>
    </div>
  );
}
