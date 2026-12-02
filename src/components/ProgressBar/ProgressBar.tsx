import * as React from 'react';
import { cx } from '../../utils/cx';
import { utilisationColor } from '../../tokens/tokens';
import './ProgressBar.css';

export interface ProgressBarProps {
  /** 0 – 100 */
  value: number;
  /** Visible label, e.g. "Weight utilised". */
  label?: string;
  /** Extra text in the label row, e.g. "(5,820 kg)". */
  detail?: string;
  /** Show the % value at the right of the label row. */
  showValue?: boolean;
  /** `auto` uses the Artifact's thresholds: ≥85 teal, ≥65 amber, else red. */
  color?: 'auto' | string;
  className?: string;
}

export function ProgressBar({ value, label, detail, showValue = true, color = 'auto', className }: ProgressBarProps) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const fill = color === 'auto' ? utilisationColor(pct) : color;
  return (
    <div className={cx('fh-progress', className)}>
      {(label || showValue) && (
        <div className="fh-progress__head">
          <span className="fh-progress__label">{label}{detail && <span className="fh-progress__detail"> ({detail})</span>}</span>
          {showValue && <span className="fh-progress__value" style={{ color: fill }}>{pct}%</span>}
        </div>
      )}
      <div className="fh-progress__track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label ?? 'Progress'}>
        <div className="fh-progress__fill" style={{ width: `${pct}%`, background: fill }} />
      </div>
    </div>
  );
}
