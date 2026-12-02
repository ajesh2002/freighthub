import * as React from 'react';
import { Avatar } from '../../components/Avatar';
import { StatusBadge } from '../../components/Badge';
import { Icon } from '../../components/Icon';
import { MenuButton, MenuItem } from '../../components/Menu';
import { ProgressBar } from '../../components/ProgressBar';
import './ConsolidationCard.css';

export interface ConsolidationCardProps {
  /** Main line (MAWB / AWB). */
  awb: string;
  /** Small line under it: the HKGFRA-0481-ST style reference. */
  reference: string;
  types?: string[];
  from: { code: string; city: string };
  to: { code: string; city: string };
  carrier: { name: string; flight: string };
  etd: string;
  cutoff: string;
  status: string;
  capacity: { value: string; allocated: boolean };
  /** Two lines: "12 shipments" then "2,600 kg · 15.6 cbm · 24 pcs". */
  shipments: { title: string; detail: string };
  weight: { pct: number; text: string };
  volume: { pct: number; text: string };
  owner: string;
  actions?: MenuItem[];
  onOpen?: () => void;
}

export function ConsolidationCard(p: ConsolidationCardProps) {
  return (
    <article className="fh-ccard" aria-label={`Consolidation ${p.awb}`}>
      <div className="fh-ccard__top">
        <div className="fh-ccard__id">{p.onOpen
            ? <button type="button" className="fh-ccard__awb fh-ccard__awb--button" onClick={p.onOpen} aria-label={`Open consolidation ${p.awb}`}>{p.awb}</button>
            : <span className="fh-ccard__awb">{p.awb}</span>}<span className="fh-ccard__ref">{p.reference}</span></div>
        {p.types && <div className="fh-ccard__types">{p.types.map((t) => <span key={t} className="fh-ccard__type">{t}</span>)}</div>}
        <div className="fh-ccard__route" aria-label={`${p.from.city} to ${p.to.city}`}>
          <span className="fh-ccard__port"><b>{p.from.code}</b><span>{p.from.city}</span></span>
          <span className="fh-ccard__line"><Icon name="plane" /></span>
          <span className="fh-ccard__port"><b>{p.to.code}</b><span>{p.to.city}</span></span>
        </div>
        <div className="fh-ccard__carrier"><Avatar name={p.carrier.name} shape="rounded" /><span><b>{p.carrier.name}</b><small>{p.carrier.flight}</small></span></div>
        <div className="fh-ccard__time"><small>ETD</small><b>{p.etd}</b></div>
        <div className="fh-ccard__time"><small>Cut-off</small><b>{p.cutoff}</b></div>
        <div className="fh-ccard__right"><StatusBadge status={p.status} />{p.actions && <MenuButton items={p.actions} triggerSize="sm" width={220} />}</div>
      </div>
      <div className="fh-ccard__band">
        <div className="fh-ccard__cap"><small>{p.capacity.allocated ? 'Capacity allocated' : 'Capacity requested'}</small><b style={{ color: p.capacity.allocated ? 'var(--fh-warning)' : 'var(--fh-text)' }}>{p.capacity.value}</b></div>
        <span className="fh-ccard__sep" />
        <div className="fh-ccard__ship"><b>{p.shipments.title}</b><span>{p.shipments.detail}</span></div>
        <span className="fh-ccard__sep" />
        <div className="fh-ccard__bars">
          <ProgressBar value={p.weight.pct} label="Weight utilised" detail={p.weight.text} />
          <ProgressBar value={p.volume.pct} label="Volume utilised" detail={p.volume.text} />
        </div>
        <span className="fh-ccard__sep" />
        <div className="fh-ccard__owner"><Avatar name={p.owner} size="sm" />{p.owner}</div>
      </div>
    </article>
  );
}
