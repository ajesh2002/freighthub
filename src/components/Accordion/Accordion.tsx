import * as React from 'react';
import { Icon } from '../Icon';
import './Accordion.css';

export interface AccordionLine { label: React.ReactNode; value: React.ReactNode }
export interface AccordionItem {
  id: string;
  label: React.ReactNode;
  /** e.g. "3 items" */
  meta?: React.ReactNode;
  /** Right-hand total. */
  end?: React.ReactNode;
  lines?: AccordionLine[];
  children?: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Ids that start open. Each group toggles independently (as in the Artifact). */
  defaultOpen?: string[];
  endWidth?: number;
}

export function Accordion({ items, defaultOpen = [], endWidth = 140 }: AccordionProps) {
  const [open, setOpen] = React.useState<string[]>(defaultOpen);
  const flip = (id: string) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]));
  return (
    <div style={{ '--fh-acc-end': `${endWidth}px` } as React.CSSProperties}>
      {items.map((it) => {
        const isOpen = open.includes(it.id);
        const panel = `${it.id}-panel`;
        return (
          <div className="fh-accordion__item" key={it.id} data-open={isOpen}>
            <button type="button" className="fh-accordion__head" aria-expanded={isOpen} aria-controls={panel} onClick={() => flip(it.id)}>
              <span className="fh-accordion__title">
                <Icon name="chevron-down" className="fh-accordion__chev" />
                <span className="fh-accordion__label">{it.label}</span>
                {it.meta && <span className="fh-accordion__meta">{it.meta}</span>}
              </span>
              <span className="fh-accordion__end">{it.end}</span>
            </button>
            {isOpen && (
              <div id={panel} role="region">
                {it.lines?.map((l, i) => <div className="fh-accordion__line" key={i}><span>{l.label}</span><span>{l.value}</span></div>)}
                {it.children}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
