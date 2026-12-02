import { useCallback, useRef, useState } from 'react';

/** Controlled/uncontrolled state helper: uses `value` when defined, otherwise internal state. */
export function useControllableState<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (v: T) => void,
): [T, (v: T) => void] {
  const [inner, setInner] = useState<T>(defaultValue);
  const controlled = value !== undefined;
  const current = controlled ? (value as T) : inner;
  const ref = useRef({ controlled, onChange });
  ref.current = { controlled, onChange };
  const set = useCallback((v: T) => {
    if (!ref.current.controlled) setInner(v);
    ref.current.onChange?.(v);
  }, []);
  return [current, set];
}
