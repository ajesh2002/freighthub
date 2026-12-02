import * as React from 'react';
import { cx } from '../../utils/cx';
import { useEscape } from '../../hooks/useEscape';
import { Backdrop } from '../_internal/Backdrop';
import { Icon } from '../Icon';
import { IconButton } from '../IconButton';
import './Menu.css';

export interface MenuItem {
  id?: string;
  label: string;
  icon?: string;
  onSelect: () => void;
  tone?: 'default' | 'danger';
  disabled?: boolean;
  /** Draws a divider above this item. */
  separatorBefore?: boolean;
}

export interface MenuButtonProps {
  items: MenuItem[];
  /** Accessible name of the trigger. */
  label?: string;
  icon?: string;
  align?: 'start' | 'end';
  /** Panel width in px (340 on detail pages, ~220 on list rows). */
  width?: number;
  triggerSize?: 'sm' | 'md';
  className?: string;
}

export function MenuButton({ items, label = 'More actions', icon = 'ellipsis-vertical', align = 'end', width = 340, triggerSize = 'md', className }: MenuButtonProps) {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const close = React.useCallback(() => { setOpen(false); setActive(-1); }, []);
  useEscape(open, () => { close(); trigger.current?.focus(); });
  React.useEffect(() => { if (open && active >= 0) refs.current[active]?.focus(); }, [open, active]);

  const step = (dir: 1 | -1) => {
    const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);
    if (!enabled.length) return;
    const pos = enabled.indexOf(active);
    setActive(enabled[(pos + dir + enabled.length) % enabled.length] ?? enabled[0]);
  };

  return (
    <div className={cx('fh-menu', className)}>
      {open && <Backdrop onClose={close} />}
      <IconButton
        ref={trigger}
        icon={icon}
        aria-label={label}
        size={triggerSize}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive(0); } }}
        style={{ position: 'relative', zIndex: open ? 31 : undefined }}
      />
      {open && (
        <div
          role="menu"
          aria-label={label}
          className={cx('fh-menu__panel', `fh-menu__panel--${align}`)}
          style={{ width }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); step(1); }
            if (e.key === 'ArrowUp') { e.preventDefault(); step(-1); }
            if (e.key === 'Tab') close();
          }}
        >
          {items.map((it, i) => (
            <React.Fragment key={it.id ?? it.label}>
              {it.separatorBefore && <div className="fh-menu__sep" role="separator" />}
              <button
                ref={(el) => { refs.current[i] = el; }}
                type="button"
                role="menuitem"
                disabled={it.disabled}
                data-active={i === active}
                tabIndex={i === active ? 0 : -1}
                className={cx('fh-menu__item', it.tone === 'danger' && 'fh-menu__item--danger')}
                onClick={() => { close(); it.onSelect(); }}
              >
                {it.icon && <Icon name={it.icon} className="fh-menu__icon" />}
                <span style={{ flex: 1 }}>{it.label}</span>
              </button>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
