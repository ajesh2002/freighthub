import * as React from 'react';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../hooks/useControllableState';
import { Avatar } from '../../components/Avatar';
import { Badge } from '../../components/Badge';
import { Card } from '../../components/Card';
import { Icon } from '../../components/Icon';
import './CounterOfferCard.css';

export interface CounterOfferCardProps {
  carrier: string;
  /** "$4.91 /kg" */
  perUnit: string;
  /** Carrier's counter price, e.g. "$14,950" */
  offer: string;
  /** Previous price, shown struck through. */
  current: string;
  /** "Saves $544" */
  saving?: string;
  /** "You asked $14,410" */
  asked?: string;
  /** Sentence under the header, e.g. "Lufthansa Cargo sent a counter-offer". */
  message?: React.ReactNode;
  /** Label / value rows (ETD → ETA, transit, validity). */
  details?: Array<{ label: string; value: string }>;
  /** Slot for <MarginEditor />. */
  margin?: React.ReactNode;
  /** Slot for the action buttons (accept & update, accept, counter, decline). */
  actions?: React.ReactNode;
  open?: boolean;
  /** Pass `true` when it is the only counter-offer; multiple offers default to collapsed. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

export function CounterOfferCard({
  carrier, perUnit, offer, current, saving, asked, message, details, margin, actions, open, defaultOpen = false, onOpenChange, className,
}: CounterOfferCardProps) {
  const [isOpen, setOpen] = useControllableState(open, defaultOpen, onOpenChange);
  const bodyId = React.useId();
  return (
    <Card variant="accent" padding="none" className={cx('fh-counter', className)}>
      <button type="button" className="fh-counter__head" aria-expanded={isOpen} aria-controls={bodyId} onClick={() => setOpen(!isOpen)}>
        <Avatar name={carrier} shape="rounded" />
        <span className="fh-counter__who">
          <span className="fh-counter__name"><span>{carrier}</span><Badge tone="purple" size="sm">Counter-offer</Badge></span>
          <span className="fh-counter__per">{perUnit}</span>
        </span>
        <span className="fh-counter__price"><b>{offer}</b>{saving && <span className="fh-counter__save">{saving}</span>}</span>
        <Icon name={isOpen ? 'chevron-up' : 'chevron-down'} className="fh-counter__chev" />
      </button>
      {isOpen && (
        <div id={bodyId} className="fh-counter__body">
          {message && <span className="fh-counter__msg">{message}</span>}
          <div className="fh-counter__pair">
            <div className="fh-counter__box fh-counter__box--old"><small>Current</small><strong>{current}</strong></div>
            <div className="fh-counter__box fh-counter__box--offer"><small>Carrier offer</small><strong>{offer}</strong></div>
          </div>
          {asked && <span className="fh-counter__asked">{perUnit} · {asked}{saving ? ` · ${saving}` : ''}</span>}
          {details && details.length > 0 && (
            <div className="fh-counter__rows">{details.map((d) => <div key={d.label}><span>{d.label}</span><span>{d.value}</span></div>)}</div>
          )}
          {margin && <div className="fh-counter__section">{margin}</div>}
          {actions && <div className="fh-counter__actions">{actions}</div>}
        </div>
      )}
    </Card>
  );
}
