import * as React from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import './Banner.css';

export type BannerTone = 'success' | 'warning' | 'info' | 'purple' | 'danger' | 'neutral';

export interface HighlightBannerProps extends Omit<React.HTMLAttributes<HTMLElement>, 'title'> {
  tone?: BannerTone;
  icon?: string;
  /** Small uppercase line above the title, e.g. "PROCUREMENT · CAPACITY REQUEST". */
  kicker?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Buttons rendered at the right (wraps below on narrow screens). */
  actions?: React.ReactNode;
}

export function HighlightBanner({ tone = 'info', icon = 'info', kicker, title, description, actions, className, ...rest }: HighlightBannerProps) {
  return (
    <section className={cx('fh-banner', `fh-banner--${tone}`, className)} {...rest}>
      <span className="fh-banner__icon"><Icon name={icon} /></span>
      <div className="fh-banner__text">
        {kicker && <span className="fh-banner__kicker">{kicker}</span>}
        <h3 className="fh-banner__title">{title}</h3>
        {description && <span className="fh-banner__desc">{description}</span>}
      </div>
      {actions && <div className="fh-banner__actions">{actions}</div>}
    </section>
  );
}

export interface InfoBarProps {
  tone?: BannerTone;
  icon?: string;
  /** One line of text. */
  children: React.ReactNode;
  /** When provided a close button is shown. */
  onClose?: () => void;
  className?: string;
}

export function InfoBar({ tone = 'success', icon = 'circle-check', children, onClose, className }: InfoBarProps) {
  return (
    <div role="status" className={cx('fh-infobar', `fh-infobar--${tone}`, className)}>
      <Icon name={icon} className="fh-infobar__icon" />
      <span className="fh-infobar__text">{children}</span>
      {onClose && <button type="button" className="fh-infobar__close" aria-label="Close" title="Close" onClick={onClose}><Icon name="x" size={16} /></button>}
    </div>
  );
}
