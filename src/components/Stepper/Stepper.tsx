import * as React from 'react';
import { cx } from '../../utils/cx';
import { Icon } from '../Icon';
import './Stepper.css';

export interface StepperProps {
  steps: string[];
  /** 1-based index of the current step. Use steps.length + 1 to mark everything done. */
  current: number;
  /** `fill` stretches the line (dialogs); `short` is the compact 24px connector. */
  connector?: 'fill' | 'short';
  className?: string;
  'aria-label'?: string;
}

export function Stepper({ steps, current, connector = 'fill', className, ...rest }: StepperProps) {
  return (
    <ol className={cx('fh-stepper', connector === 'short' && 'fh-stepper--short', className)} aria-label={rest['aria-label'] ?? 'Progress'}>
      {steps.map((label, i) => {
        const n = i + 1;
        const state = n < current ? 'done' : n === current ? 'current' : 'todo';
        return (
          <li key={label} className="fh-stepper__step" data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="fh-stepper__dot">{state === 'done' ? <Icon name="check" size={13} label="Completed" /> : n}</span>
            <span className="fh-stepper__label">{label}</span>
            {i < steps.length - 1 && <span className="fh-stepper__line" aria-hidden="true" />}
          </li>
        );
      })}
    </ol>
  );
}
