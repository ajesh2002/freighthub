import * as React from 'react';
import { cx } from '../../utils/cx';
import './KeyValueGrid.css';

export interface KeyValue { label: React.ReactNode; value: React.ReactNode }

export interface KeyValueGridProps {
  items: KeyValue[];
  /** `grid` = stacked label/value cells; `rows` = label left, value right with dividers. */
  variant?: 'grid' | 'rows';
  /** Minimum cell width for the grid variant (px). */
  minCell?: number;
  className?: string;
}

export function KeyValueGrid({ items, variant = 'grid', minCell = 210, className }: KeyValueGridProps) {
  if (variant === 'rows') {
    return (
      <div className={cx('fh-kv-rows', className)}>
        {items.map((it, i) => (
          <div className="fh-kv-row" key={i}><span className="fh-kv-label">{it.label}</span><span className="fh-kv-value">{it.value}</span></div>
        ))}
      </div>
    );
  }
  return (
    <dl className={cx('fh-kv-grid', className)} style={{ '--fh-kv-min': `${minCell}px`, margin: 0 } as React.CSSProperties}>
      {items.map((it, i) => (
        <div className="fh-kv-item" key={i}><dt className="fh-kv-label">{it.label}</dt><dd className="fh-kv-value" style={{ margin: 0 }}>{it.value}</dd></div>
      ))}
    </dl>
  );
}
