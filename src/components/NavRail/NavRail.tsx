import * as React from 'react';
import { cx } from '../../utils/cx';
import { useEscape } from '../../hooks/useEscape';
import { Icon } from '../Icon';
import './NavRail.css';

export interface NavItem {
  id: string;
  label: string;
  icon?: string;
  badge?: number | string;
  /** Called when the item (a leaf) is chosen. */
  onSelect?: () => void;
  /** Level 2 (for rail items) or level 3 (for level-2 items). */
  children?: NavItem[];
}

export interface NavRailProps {
  items: NavItem[];
  /** Pinned to the bottom of the rail (Plugins, Settings). Leaves only. */
  bottomItems?: NavItem[];
  /** Id of the current page; its parents are highlighted too. */
  activeId?: string;
  onNavigate?: (id: string) => void;
  'aria-label'?: string;
}

const contains = (n: NavItem, id?: string): boolean => !!id && (n.id === id || !!n.children?.some((c) => contains(c, id)));

export function NavRail({ items, bottomItems = [], activeId, onNavigate, ...rest }: NavRailProps) {
  const [openId, setOpenId] = React.useState<string | null>(null);
  const [expanded, setExpanded] = React.useState<Record<string, boolean>>({});
  const panelRef = React.useRef<HTMLDivElement>(null);
  const railRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const open = items.find((i) => i.id === openId && i.children?.length);
  const close = React.useCallback(() => setOpenId(null), []);
  useEscape(!!open, () => { const id = openId; close(); if (id) railRefs.current[id]?.focus(); });

  const choose = (n: NavItem) => { n.onSelect?.(); onNavigate?.(n.id); close(); };

  const railButton = (n: NavItem, hover: boolean) => {
    const hasKids = !!n.children?.length;
    const active = contains(n, activeId);
    return (
      <li key={n.id}>
        <button
          ref={(el) => { railRefs.current[n.id] = el; }}
          type="button"
          className="fh-rail__item"
          data-active={active}
          data-open={openId === n.id && hasKids}
          aria-haspopup={hasKids ? 'true' : undefined}
          aria-expanded={hasKids ? openId === n.id : undefined}
          aria-current={active && !hasKids ? 'page' : undefined}
          title={n.label}
          onMouseEnter={() => { if (hover) setOpenId(hasKids ? n.id : null); }}
          onClick={() => (hasKids ? setOpenId(n.id) : choose(n))}
          onKeyDown={(e) => {
            if (hasKids && (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault(); setOpenId(n.id);
              setTimeout(() => panelRef.current?.querySelector<HTMLButtonElement>('button')?.focus(), 0);
            }
          }}
        >
          {n.icon && <Icon name={n.icon} className="fh-rail__icon" />}
          <span className="fh-rail__label">{n.label}</span>
        </button>
      </li>
    );
  };

  const row = (n: NavItem, level: 2 | 3) => {
    const kids = n.children?.length ? n.children : null;
    const active = contains(n, activeId);
    const isOpen = expanded[n.id] ?? active;
    return (
      <li key={n.id}>
        <button
          type="button"
          className="fh-navrow"
          data-active={kids ? active && !isOpen : n.id === activeId}
          aria-expanded={kids ? isOpen : undefined}
          aria-current={!kids && n.id === activeId ? 'page' : undefined}
          onClick={() => (kids ? setExpanded((s) => ({ ...s, [n.id]: !isOpen })) : choose(n))}
        >
          <span className="fh-navrow__label">{n.label}</span>
          {n.badge !== undefined && <span className="fh-navrow__badge">{n.badge}</span>}
          {kids && <Icon name={isOpen ? 'chevron-up' : 'chevron-down'} className="fh-navrow__chev" />}
        </button>
        {kids && level === 2 && isOpen && <ul className="fh-navsub">{kids.map((k) => row(k, 3))}</ul>}
      </li>
    );
  };

  return (
    <div className="fh-nav" onMouseLeave={close}>
      <nav className="fh-rail" aria-label={rest['aria-label'] ?? 'Primary'}>
        <ul className="fh-rail__list">{items.map((n) => railButton(n, true))}</ul>
        {bottomItems.length > 0 && <ul className="fh-rail__bottom" style={{ listStyle: 'none', margin: 0 }}>{bottomItems.map((n) => railButton(n, false))}</ul>}
      </nav>
      {open && (
        <div ref={panelRef} className="fh-navpanel" role="region" aria-label={open.label}>
          <h2 className="fh-navpanel__title">{open.label}</h2>
          <ul className="fh-navpanel__list">{open.children!.map((c) => row(c, 2))}</ul>
        </div>
      )}
    </div>
  );
}
