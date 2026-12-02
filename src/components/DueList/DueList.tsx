import * as React from 'react';
import { Icon } from '../Icon';
import './DueList.css';

export interface DueItem {
  id: string;
  time: string;
  /** First line: who / what (customer · lane). */
  title: string;
  /** Second line: the type + reference ("Rates due · Q-26-3799"). */
  subtitle: string;
  /** Dot colour: info (blue), expiry (amber), cutoff (red) or any CSS colour. */
  kind?: 'rates' | 'expiry' | 'cutoff' | string;
  onSelect?: () => void;
}

const DOT: Record<string, string> = { rates: 'rgb(0, 95, 200)', expiry: 'rgb(190, 92, 10)', cutoff: 'rgb(200, 45, 35)' };

export interface DueListProps { items: DueItem[]; title?: string; timezone?: string }

export function DueList({ items, title = 'Due today', timezone = 'HKT' }: DueListProps) {
  return (
    <section className="fh-due" aria-label={title}>
      <div className="fh-due__head"><Icon name="alarm-clock" className="fh-due__head-icon" /><h3 className="fh-due__title">{title}</h3><span className="fh-due__tz">{timezone}</span></div>
      {items.map((d) => (
        <button type="button" key={d.id} className="fh-due__row" onClick={d.onSelect}>
          <span className="fh-due__time">{d.time}</span>
          <span className="fh-due__dot" style={{ background: DOT[d.kind ?? ''] ?? d.kind ?? DOT.rates }} aria-hidden="true" />
          <span className="fh-due__body"><span className="fh-due__main">{d.title}</span><span className="fh-due__sub">{d.subtitle}</span></span>
        </button>
      ))}
    </section>
  );
}
