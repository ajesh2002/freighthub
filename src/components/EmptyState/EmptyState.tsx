import * as React from 'react';
import { Icon } from '../Icon';
import './EmptyState.css';

export interface EmptyStateProps { icon?: string; title: React.ReactNode; description?: React.ReactNode; action?: React.ReactNode }

export function EmptyState({ icon = 'inbox', title, description, action }: EmptyStateProps) {
  return (
    <div className="fh-empty" role="status">
      <span className="fh-empty__icon"><Icon name={icon} /></span>
      <h3 className="fh-empty__title">{title}</h3>
      {description && <span className="fh-empty__desc">{description}</span>}
      {action}
    </div>
  );
}
