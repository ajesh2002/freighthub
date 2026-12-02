import * as React from 'react';
import { cx } from '../../utils/cx';
import { useEscape } from '../../hooks/useEscape';
import { useControllableState } from '../../hooks/useControllableState';
import { Backdrop } from '../_internal/Backdrop';
import { useFieldContext } from '../FormField';
import { Icon } from '../Icon';
import '../_internal/Popover.css';
import './Select.css';

export interface SelectOption { value: string; label: string; description?: string; disabled?: boolean }

export interface SelectProps {
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (v: string) => void;
  placeholder?: string;
  size?: 'md' | 'lg';
  'aria-label'?: string;
  className?: string;
}

export function Select({ options, value, defaultValue, onValueChange, placeholder = 'Select…', size = 'md', className, ...rest }: SelectProps) {
  const ctx = useFieldContext();
  const listId = React.useId();
  const [current, setCurrent] = useControllableState<string | undefined>(value, defaultValue, onValueChange as (v: string | undefined) => void);
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(-1);
  const btn = React.useRef<HTMLButtonElement>(null);
  const close = React.useCallback(() => { setOpen(false); setActive(-1); }, []);
  useEscape(open, () => { close(); btn.current?.focus(); });
  const sel = options.find((o) => o.value === current);
  const pick = (o: SelectOption) => { if (o.disabled) return; setCurrent(o.value); close(); btn.current?.focus(); };

  return (
    <div className={cx('fh-select', open && 'fh-select--open', className)}>
      {open && <Backdrop onClose={close} />}
      <div style={{ position: 'relative', zIndex: open ? 31 : undefined }}>
        <button
          ref={btn}
          type="button"
          id={ctx?.id}
          className={cx('fh-select__trigger', `fh-select__trigger--${size}`)}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-label={rest['aria-label']}
          onClick={() => setOpen((o) => !o)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true); setActive((a) => Math.min(options.length - 1, a + 1)); }
            if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
            if (e.key === 'Enter' && open && active >= 0) { e.preventDefault(); pick(options[active]); }
          }}
        >
          <span className={cx('fh-select__value', !sel && 'fh-select__placeholder')}>{sel ? sel.label : placeholder}</span>
          <Icon name={open ? 'chevron-up' : 'chevron-down'} className="fh-select__chev" />
        </button>
        {open && (
          <div className="fh-popover fh-popover--below">
            <div className="fh-popover__scroll" id={listId} role="listbox">
              {options.map((o, i) => (
                <button
                  type="button"
                  key={o.value}
                  role="option"
                  aria-selected={o.value === current}
                  aria-disabled={o.disabled || undefined}
                  data-active={i === active}
                  className="fh-option"
                  onMouseEnter={() => setActive(i)}
                  onClick={() => pick(o)}
                >
                  <span className="fh-option__body">
                    <span className="fh-option__label">{o.label}</span>
                    {o.description && <span className="fh-option__desc">{o.description}</span>}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
