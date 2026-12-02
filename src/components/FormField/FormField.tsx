import * as React from 'react';
import { cx } from '../../utils/cx';
import './FormField.css';

interface FieldCtx { id: string; invalid: boolean; describedBy?: string; required?: boolean }
const Ctx = React.createContext<FieldCtx | null>(null);
/** Controls read id / invalid / aria-describedby from the surrounding FormField. */
export const useFieldContext = () => React.useContext(Ctx);

export interface FormFieldProps {
  label: React.ReactNode;
  required?: boolean;
  /** Renders "(optional)" after the label. */
  optional?: boolean;
  helper?: React.ReactNode;
  /** Error text. Sets aria-invalid on the control and shows the message in red. */
  error?: React.ReactNode;
  labelSize?: 'md' | 'lg';
  className?: string;
  children: React.ReactNode;
}

export function FormField({ label, required, optional, helper, error, labelSize = 'md', className, children }: FormFieldProps) {
  const id = React.useId();
  const msgId = `${id}-msg`;
  const has = Boolean(error || helper);
  return (
    <Ctx.Provider value={{ id, invalid: Boolean(error), describedBy: has ? msgId : undefined, required }}>
      <div className={cx('fh-formfield', className)}>
        <label htmlFor={id} className={cx('fh-formfield__label', labelSize === 'lg' && 'fh-formfield__label--lg')}>
          {label}
          {required && <span className="fh-formfield__req" aria-hidden="true">*</span>}
          {optional && <span className="fh-formfield__opt">(optional)</span>}
        </label>
        {children}
        {error ? <span id={msgId} role="alert" className="fh-formfield__error">{error}</span>
          : helper ? <span id={msgId} className="fh-formfield__help">{helper}</span> : null}
      </div>
    </Ctx.Provider>
  );
}
