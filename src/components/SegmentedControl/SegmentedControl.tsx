import * as React from 'react';
import { cx } from '../../utils/cx';
import { useControllableState } from '../../hooks/useControllableState';
import { Chip } from '../Chip';
import './SegmentedControl.css';

export interface SegmentOption<T extends string = string> {
  value: T;
  label: React.ReactNode;
  icon?: string;
  count?: number | string;
  disabled?: boolean;
}

export interface SegmentedControlProps<T extends string = string> {
  options: SegmentOption<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (v: T) => void;
  size?: 'sm' | 'md';
  'aria-label': string;
  className?: string;
}

/** Radio group with roving tabindex and arrow-key navigation. */
export function SegmentedControl<T extends string = string>({
  options, value, defaultValue, onValueChange, size = 'md', className, ...rest
}: SegmentedControlProps<T>) {
  const [current, setCurrent] = useControllableState<T | undefined>(value, defaultValue ?? options[0]?.value, onValueChange as (v: T | undefined) => void);
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const move = (from: number, dir: 1 | -1) => {
    for (let step = 1; step <= options.length; step++) {
      const i = (from + dir * step + options.length) % options.length;
      if (!options[i].disabled) { setCurrent(options[i].value); refs.current[i]?.focus(); return; }
    }
  };
  return (
    <div role="radiogroup" className={cx('fh-segmented', className)} aria-label={rest['aria-label']}>
      {options.map((o, i) => (
        <Chip
          key={o.value}
          ref={(el) => { refs.current[i] = el; }}
          behavior="radio"
          size={size}
          icon={o.icon}
          count={o.count}
          disabled={o.disabled}
          selected={current === o.value}
          tabIndex={current === o.value ? 0 : -1}
          onClick={() => setCurrent(o.value)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); move(i, 1); }
            if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); move(i, -1); }
          }}
        >
          {o.label}
        </Chip>
      ))}
    </div>
  );
}
