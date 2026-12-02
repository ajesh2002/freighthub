import * as React from 'react';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../hooks/useControllableState';
import { clampMargin, marginFromSell, sellFromMargin } from '../../utils/margin';
import { money } from '../../utils/format';
import { Icon } from '../../components/Icon';
import './MarginEditor.css';

export interface MarginEditorProps {
  /** What the carrier charges (the counter-offer / buy price). */
  cost: number;
  margin?: number;
  defaultMargin?: number;
  onMarginChange?: (margin: number, sell: number) => void;
  /** Margins under this value turn red and show the warning (the Artifact's "floor"). */
  floor?: number;
  step?: number;
  min?: number;
  max?: number;
  title?: React.ReactNode;
  className?: string;
}

/**
 * Behaviour preserved from the Artifact:
 *  - − / + move the margin by 0.5 and clamp to 0 – 40
 *  - price = cost / (1 − margin) rounded UP to the next $5
 *  - typing a price recalculates the margin only when the price is above cost
 *  - under the floor the margin and a message turn red (it does not block)
 */
export function MarginEditor({ cost, margin, defaultMargin = 15, onMarginChange, floor = 8, step = 0.5, min = 0, max = 40, title = 'Your margin on top of the counter-offer', className }: MarginEditorProps) {
  const uid = React.useId();
  const [m, setM] = useControllableState(margin, defaultMargin, undefined);
  const sell = sellFromMargin(cost, m);
  const [draft, setDraft] = React.useState<string | null>(null);
  const commit = (next: number) => { const c = clampMargin(next, min, max); setM(c); onMarginChange?.(c, sellFromMargin(cost, c)); };
  const low = m < floor;
  return (
    <div className={cx('fh-margin', className)}>
      {title && <span className="fh-margin__title">{title}</span>}
      <div className="fh-margin__row">
        <span className="fh-margin__label" id={`${uid}-l`}>Margin</span>
        <div className="fh-margin__stepper" role="group" aria-labelledby={`${uid}-l`}>
          <button type="button" className="fh-margin__step" aria-label="Lower margin" title="Lower margin" disabled={m <= min} onClick={() => commit(m - step)}><Icon name="minus" /></button>
          <span className={cx('fh-margin__value', low && 'fh-margin__value--low')} aria-live="polite">{Math.round(m * 10) / 10}%</span>
          <button type="button" className="fh-margin__step" aria-label="Raise margin" title="Raise margin" disabled={m >= max} onClick={() => commit(m + step)}><Icon name="plus" /></button>
        </div>
      </div>
      <div className="fh-margin__row">
        <label className="fh-margin__label" htmlFor={`${uid}-price`}>Price to customer</label>
        <div className="fh-margin__price">
          <span className="fh-margin__cur">$</span>
          <input
            id={`${uid}-price`}
            inputMode="decimal"
            value={draft ?? String(sell)}
            onChange={(e) => {
              const raw = e.target.value.replace(/[^0-9.]/g, '');
              setDraft(raw);
              const next = marginFromSell(cost, Number(raw) || 0);
              if (next !== null) commit(next);
            }}
            onBlur={() => setDraft(null)}
          />
        </div>
      </div>
      <div className="fh-margin__profit"><span>Profit</span><span>{money(sell - cost)}</span></div>
      {low && <span className="fh-margin__warn" role="alert">Below the {floor}% floor margin</span>}
    </div>
  );
}
