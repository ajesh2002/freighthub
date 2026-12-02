import * as React from 'react';
import { cx } from '../../utils/cx';
import { Avatar } from '../Avatar';
import { StatusBadge } from '../Badge';
import { Checkbox } from '../Checkbox';
import { Icon } from '../Icon';
import { MenuButton, MenuItem } from '../Menu';
import { ProgressBar } from '../ProgressBar';
import './DataTable.css';

export type CellType = 'text' | 'link' | 'party' | 'person' | 'status' | 'bar' | 'muted' | 'num';

export interface Column<T> {
  key: string;
  header: string;
  /** CSS grid track, e.g. "132px" or "minmax(190px,1.4fr)". */
  width?: string;
  type?: CellType;
  /** Reads the cell value (defaults to row[key]). */
  value?: (row: T) => unknown;
  /** Second line under the main value (AWB / consol ID, team under a person …). */
  sub?: (row: T) => React.ReactNode;
  /** Custom renderer; overrides `type`. */
  render?: (row: T) => React.ReactNode;
  align?: 'left' | 'right';
  sortable?: boolean;
}

export interface SortState { key: string; dir: 'asc' | 'desc' }

export interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  /** Opens the record. The first column is rendered as a blue 600-weight link and also opens the record. */
  onRowOpen?: (row: T) => void;
  /** Row actions: the kebab is the only row control (no separate "open" icon). */
  rowActions?: (row: T) => MenuItem[];
  selectable?: boolean;
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  /** Highlights the row the user came back from (the Artifact's "pin"). */
  pinnedKey?: string;
  sort?: SortState;
  onSortChange?: (s: SortState) => void;
  empty?: React.ReactNode;
  'aria-label': string;
}

const px = (w?: string) => { const m = String(w ?? '').match(/(\d+)\s*px/); return m ? parseInt(m[1], 10) : 120; };

export function DataTable<T>({
  columns, rows, rowKey, onRowOpen, rowActions, selectable, selectedKeys = [], onSelectionChange, pinnedKey, sort, onSortChange, empty, ...rest
}: DataTableProps<T>) {
  const cols = [selectable && '44px', ...columns.map((c) => c.width ?? 'minmax(120px,1fr)'), rowActions && '52px'].filter(Boolean).join(' ');
  const minW = (selectable ? 44 : 0) + columns.reduce((a, c) => a + px(c.width), 0) + (rowActions ? 52 : 0) + (columns.length + 2) * 14 + 32;
  const allOn = rows.length > 0 && rows.every((r) => selectedKeys.includes(rowKey(r)));
  const someOn = !allOn && rows.some((r) => selectedKeys.includes(rowKey(r)));
  const toggle = (k: string) => onSelectionChange?.(selectedKeys.includes(k) ? selectedKeys.filter((x) => x !== k) : [...selectedKeys, k]);

  const renderCell = (c: Column<T>, row: T, first: boolean) => {
    if (c.render) return c.render(row);
    const raw = c.value ? c.value(row) : (row as Record<string, unknown>)[c.key];
    const text = raw == null || raw === '' ? '—' : String(raw);
    const sub = c.sub?.(row);
    const type: CellType = c.type ?? 'text';
    if (type === 'status') return <StatusBadge status={text} />;
    if (type === 'bar') return <ProgressBar value={Number(raw) || 0} showValue />;
    if (type === 'party' || type === 'person') {
      return (
        <span className="fh-table__cell fh-table__cell--row" style={{ flexDirection: 'row' }}>
          <Avatar name={text} size="sm" shape={type === 'party' ? 'rounded' : 'circle'} />
          <span style={{ minWidth: 0, display: 'flex', flexDirection: 'column' }}>
            <span className="fh-table__main">{text}</span>
            {sub && <span className="fh-table__sub">{sub}</span>}
          </span>
        </span>
      );
    }
    const open = first || type === 'link';
    return (
      <>
        {open && onRowOpen
          ? <button type="button" className="fh-table__main fh-table__main--link fh-link-strong" onClick={(e) => { e.stopPropagation(); onRowOpen(row); }}>{text}</button>
          : <span className={cx('fh-table__main', type === 'muted' && 'fh-table__main--muted', type === 'num' && 'fh-table__main--num')}>{text}</span>}
        {sub && <span className="fh-table__sub">{sub}</span>}
      </>
    );
  };

  return (
    <div className="fh-table-wrap">
      <div className="fh-table" role="table" aria-label={rest['aria-label']} style={{ '--fh-table-cols': cols, '--fh-table-min': `${minW}px` } as React.CSSProperties}>
        <div role="rowgroup">
          <div role="row" className="fh-table__row fh-table__head">
            {selectable && (
              <span role="columnheader"><Checkbox aria-label="Select all rows" checked={allOn} indeterminate={someOn} onChange={() => onSelectionChange?.(allOn ? [] : rows.map(rowKey))} /></span>
            )}
            {columns.map((c) => {
              const active = sort?.key === c.key;
              return (
                <span key={c.key} role="columnheader" aria-sort={active ? (sort!.dir === 'asc' ? 'ascending' : 'descending') : undefined} style={{ textAlign: c.align }}>
                  {c.sortable && onSortChange
                    ? <button type="button" className="fh-table__sort" onClick={() => onSortChange({ key: c.key, dir: active && sort!.dir === 'asc' ? 'desc' : 'asc' })}>{c.header}{active && <Icon name={sort!.dir === 'asc' ? 'arrow-up' : 'arrow-down'} size={12} />}</button>
                    : c.header}
                </span>
              );
            })}
            {rowActions && <span role="columnheader"><span className="fh-visually-hidden">Actions</span></span>}
          </div>
        </div>
        <div role="rowgroup" className="fh-table__body">
          {rows.length === 0 && <div className="fh-table__empty">{empty}</div>}
          {rows.map((row) => {
            const k = rowKey(row);
            return (
              <div
                key={k}
                role="row"
                className="fh-table__row"
                data-clickable={Boolean(onRowOpen)}
                data-selected={selectedKeys.includes(k)}
                data-pinned={pinnedKey === k}
                tabIndex={onRowOpen ? 0 : undefined}
                onClick={() => onRowOpen?.(row)}
                onKeyDown={(e) => { if (onRowOpen && e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); onRowOpen(row); } }}
              >
                {selectable && <span role="cell" onClick={(e) => e.stopPropagation()}><Checkbox aria-label={`Select ${k}`} checked={selectedKeys.includes(k)} onChange={() => toggle(k)} /></span>}
                {columns.map((c, i) => (
                  <span key={c.key} role="cell" className={cx('fh-table__cell', c.align === 'right' && 'fh-table__cell--right')}>{renderCell(c, row, i === 0)}</span>
                ))}
                {rowActions && <span role="cell" className="fh-table__actions" onClick={(e) => e.stopPropagation()}><MenuButton items={rowActions(row)} triggerSize="sm" width={220} label={`Actions for ${k}`} /></span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
