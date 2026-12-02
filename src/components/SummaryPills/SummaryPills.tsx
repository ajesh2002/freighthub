import * as React from 'react';
import { Button } from '../Button';
import { InfoPill } from '../InfoPill';
import './SummaryPills.css';

export interface SummaryPillItem { icon?: string; label: React.ReactNode }

export interface SummaryPillsProps {
  items: SummaryPillItem[];
  onEdit?: () => void;
  editLabel?: string;
}

export function SummaryPills({ items, onEdit, editLabel = 'Edit' }: SummaryPillsProps) {
  return (
    <div className="fh-summary" role="group" aria-label="Summary">
      {items.map((it, i) => <InfoPill key={i} icon={it.icon}>{it.label}</InfoPill>)}
      {onEdit && <Button variant="link" onClick={onEdit}>{editLabel}</Button>}
    </div>
  );
}
