import * as React from 'react';
import { cx } from '../../utils/cx';
import { useFieldContext } from '../FormField';
import { Icon } from '../Icon';
import './TextField.css';

export interface TextFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  size?: 'md' | 'lg' | 'xl';
  /** Text shown before the input, e.g. "$". */
  prefix?: React.ReactNode;
  /** Text shown after the input, e.g. "kg" or "/kg". */
  suffix?: React.ReactNode;
  /** Lucide icon shown at the start (search, paperclip …). */
  leadingIcon?: string;
  invalid?: boolean;
}

export const TextField = React.forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { size = 'md', prefix, suffix, leadingIcon, invalid, className, id, disabled, ...rest },
  ref,
) {
  const ctx = useFieldContext();
  const isInvalid = invalid ?? ctx?.invalid ?? false;
  return (
    <div className={cx('fh-textfield', `fh-textfield--${size}`, isInvalid && 'fh-textfield--invalid', disabled && 'fh-textfield--disabled', className)}>
      {leadingIcon && <Icon name={leadingIcon} className="fh-textfield__icon" />}
      {prefix && <span className="fh-textfield__adorn">{prefix}</span>}
      <input
        ref={ref}
        id={id ?? ctx?.id}
        className="fh-textfield__input"
        aria-invalid={isInvalid || undefined}
        aria-describedby={ctx?.describedBy}
        aria-required={ctx?.required || undefined}
        disabled={disabled}
        {...rest}
      />
      {suffix && <span className="fh-textfield__adorn">{suffix}</span>}
    </div>
  );
});

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> { invalid?: boolean }

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { invalid, className, id, rows = 3, ...rest },
  ref,
) {
  const ctx = useFieldContext();
  const isInvalid = invalid ?? ctx?.invalid ?? false;
  return (
    <textarea
      ref={ref}
      id={id ?? ctx?.id}
      rows={rows}
      aria-invalid={isInvalid || undefined}
      aria-describedby={ctx?.describedBy}
      className={cx('fh-textarea', isInvalid && 'fh-textarea--invalid', className)}
      {...rest}
    />
  );
});
