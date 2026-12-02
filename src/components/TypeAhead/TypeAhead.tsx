import * as React from 'react';
import { cx } from '../../utils/cx';
import { useEscape } from '../../hooks/useEscape';
import { Backdrop } from '../_internal/Backdrop';
import { useFieldContext } from '../FormField';
import { Icon } from '../Icon';
import '../_internal/Popover.css';
import '../TextField/TextField.css';
import './TypeAhead.css';

export interface TypeAheadItem {
  id: string;
  label: React.ReactNode;
  /** Secondary line; also searched when it is a string. */
  description?: React.ReactNode;
  /** Plain-text version of the label used for filtering and for the selected display value. */
  text?: string;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}

export interface TypeAheadProps {
  items: TypeAheadItem[];
  /** Id of the selected item (shows the check state in the list). */
  selectedId?: string | null;
  /** Text shown while not editing and something is selected, e.g. "BK-1134: Kowloon Toys Co." */
  displayValue?: string;
  onSelect: (item: TypeAheadItem) => void;
  /** Shows the clear (x) button when something is selected. */
  onClear?: () => void;
  /** Called on every keystroke with the raw query (use it to validate free-typed values such as AWB numbers). */
  onQueryChange?: (q: string) => void;
  /** Extra item offered when the typed text is valid but not in the list ("Use this AWB number"). */
  customOption?: (q: string) => TypeAheadItem | null;
  /** Green check at the end of the field (valid free-typed value). */
  valid?: boolean;
  placeholder?: string;
  emptyText?: string;
  leadingIcon?: string;
  size?: 'md' | 'lg' | 'xl';
  maxHeight?: number;
  /** Pass false when `items` is already filtered by the consumer. */
  filter?: boolean;
  'aria-label'?: string;
  className?: string;
}

const textOf = (i: TypeAheadItem): string =>
  (i.text ?? (typeof i.label === 'string' ? i.label : '') + ' ' + (typeof i.description === 'string' ? i.description : '')).toLowerCase();

export function TypeAhead({
  items, selectedId, displayValue = '', onSelect, onClear, onQueryChange, customOption, valid, placeholder, emptyText = 'No match. Try a different search.',
  leadingIcon = 'search', size = 'lg', maxHeight = 280, filter = true, className, ...rest
}: TypeAheadProps) {
  const ctx = useFieldContext();
  const listId = React.useId();
  const [query, setQuery] = React.useState<string | null>(null);   // null = not editing
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);

  const q = (query ?? '').toLowerCase().trim();
  const visible = React.useMemo(() => {
    const base = filter && q ? items.filter((i) => textOf(i).includes(q)) : items;
    const extra = query != null && customOption ? customOption(query) : null;
    return extra && !base.some((b) => b.id === extra.id) ? [extra, ...base] : base;
  }, [items, filter, q, query, customOption]);

  const close = React.useCallback(() => { setOpen(false); setQuery(null); setActive(-1); }, []);
  useEscape(open, close);

  const choose = (item: TypeAheadItem) => { onSelect(item); close(); };
  const inputValue = query != null ? query : displayValue;

  return (
    <div className={cx('fh-typeahead', open && 'fh-typeahead--open', className)}>
      {open && <Backdrop onClose={close} />}
      <div className="fh-typeahead__box">
        <div className={cx('fh-textfield', `fh-textfield--${size}`, open && 'fh-textfield--open', ctx?.invalid && 'fh-textfield--invalid')}>
          {leadingIcon && <Icon name={leadingIcon} className="fh-textfield__icon" />}
          <input
            id={ctx?.id}
            className="fh-textfield__input"
            role="combobox"
            aria-expanded={open}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
            aria-label={rest['aria-label']}
            aria-describedby={ctx?.describedBy}
            autoComplete="off"
            placeholder={placeholder}
            value={inputValue}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setActive(-1); onQueryChange?.(e.target.value); }}
            onFocus={() => setOpen(true)}
            onClick={() => setOpen(true)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((a) => Math.min(visible.length - 1, a + 1)); }
              else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
              else if (e.key === 'Enter' && open) {
                // Same as the Artifact: Enter picks the first match unless the user arrowed to another one.
                const pick = visible[active >= 0 ? active : 0];
                if (pick) { e.preventDefault(); choose(pick); }
              }
            }}
          />
          {selectedId && onClear && (
            <button type="button" className="fh-typeahead__clear" aria-label="Clear selection" tabIndex={-1} onClick={() => { onClear(); close(); }}>
              <Icon name="x" size={14} />
            </button>
          )}
          {valid && <Icon name="circle-check" className="fh-typeahead__valid" label="Valid" />}
        </div>
        {open && (
          <div className="fh-popover fh-popover--below">
            <div className="fh-popover__scroll" id={listId} role="listbox" style={{ maxHeight }}>
              {visible.map((it, i) => (
                <button
                  type="button"
                  key={it.id}
                  id={`${listId}-${i}`}
                  role="option"
                  aria-selected={selectedId === it.id}
                  data-active={i === active}
                  className="fh-option"
                  onMouseEnter={() => setActive(i)}
                  onClick={() => choose(it)}
                >
                  {it.leading}
                  <span className="fh-option__body">
                    <span className="fh-option__label">{it.label}</span>
                    {it.description && <span className="fh-option__desc">{it.description}</span>}
                  </span>
                  {it.trailing}
                </button>
              ))}
            </div>
            {visible.length === 0 && <div className="fh-popover__empty">{emptyText}</div>}
          </div>
        )}
      </div>
    </div>
  );
}
